import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import TeamMemberCard from './team/TeamMemberCard';
import { getTeamHeads } from '../lib/team';

interface TeamsProps {
  isArabic: boolean;
}

export default function Teams({ isArabic }: TeamsProps) {
  const heads = getTeamHeads();
  const preview = heads.slice(0, 8);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const focusCard = (index: number) => {
    const nextIndex = Math.max(0, Math.min(preview.length - 1, index));
    const card = carouselRef.current?.querySelector<HTMLElement>(`[data-card-index="${nextIndex}"]`);
    card?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let frame = 0;
    const updateActiveCard = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const center = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
        const cards = carousel.querySelectorAll<HTMLElement>('[data-card-index]');
        let closest = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - center);
          if (distance < closestDistance) {
            closest = index;
            closestDistance = distance;
          }
        });
        setActiveIndex(closest);
      });
    };

    carousel.addEventListener('scroll', updateActiveCard, { passive: true });
    updateActiveCard();
    return () => {
      cancelAnimationFrame(frame);
      carousel.removeEventListener('scroll', updateActiveCard);
    };
  }, []);

  return (
    <section id="teams" className="section-block section-rule">
      <div className="site-container">
        <ScrollReveal variant="clip" className="mission-gallery-header mb-8">
          <div>
            <span className="section-index">{isArabic ? '05 · الفريق' : '05 · Team'}</span>
            <h2 className="section-title mt-5">{isArabic ? 'من يقود العمل' : 'The people leading the work'}</h2>
          </div>
          <p className="section-copy">
            {isArabic ? 'مرّر أفقياً للتعرّف على رؤساء الفرق والأقسام لعام 2026.' : 'Scroll horizontally to meet the 2026 team and department heads.'}
          </p>
        </ScrollReveal>

        <div className="relative mx-auto max-w-7xl">
          <div
            ref={carouselRef}
            role="region"
            aria-label={isArabic ? 'عارض رؤساء الفرق' : 'Team heads carousel'}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') focusCard(activeIndex + 1);
              if (event.key === 'ArrowLeft') focusCard(activeIndex - 1);
            }}
            className="team-carousel flex snap-x snap-mandatory gap-4 overflow-x-auto px-[8vw] py-8 outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/60 sm:gap-6 sm:px-[calc(50%-165px)] lg:px-[calc(50%-180px)]"
          >
            {preview.map((member, index) => {
              const distance = Math.abs(index - activeIndex);
              return (
                <div
                  key={member.id}
                  data-card-index={index}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  className="min-w-[76vw] snap-center transition-[transform,opacity,filter] duration-500 ease-out sm:min-w-[330px] lg:min-w-[360px]"
                  style={{
                    transform: `perspective(1000px) rotateY(${index === activeIndex ? 0 : index < activeIndex ? 8 : -8}deg) scale(${index === activeIndex ? 1 : Math.max(0.86, 0.94 - distance * 0.02)})`,
                    opacity: index === activeIndex ? 1 : Math.max(0.52, 0.78 - distance * 0.06),
                    filter: index === activeIndex ? 'none' : 'saturate(0.72)',
                  }}
                >
                  <TeamMemberCard member={member} isArabic={isArabic} />
                </div>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-center gap-4">
            <button type="button" onClick={() => focusCard(activeIndex - 1)} disabled={activeIndex === 0} aria-label={isArabic ? 'البطاقة السابقة' : 'Previous team member'} className="grid h-11 w-11 place-items-center rounded-full border border-brand-teal/40 text-brand-teal transition-colors hover:bg-brand-teal/10 disabled:cursor-not-allowed disabled:opacity-30">
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <p dir="ltr" className="min-w-16 text-center font-mono text-[11px] tracking-widest text-[var(--page-muted)]" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(preview.length).padStart(2, '0')}
            </p>
            <button type="button" onClick={() => focusCard(activeIndex + 1)} disabled={activeIndex === preview.length - 1} aria-label={isArabic ? 'البطاقة التالية' : 'Next team member'} className="grid h-11 w-11 place-items-center rounded-full border border-brand-teal/40 text-brand-teal transition-colors hover:bg-brand-teal/10 disabled:cursor-not-allowed disabled:opacity-30">
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link to="/team" className="mission-button-secondary">
            {isArabic ? 'عرض الفريق كامل' : 'View Full Team'}
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
