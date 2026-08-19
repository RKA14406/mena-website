import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../content/events';
import type { Event } from '../content/types';
import ScrollReveal from './ScrollReveal';

interface EventsSpotlightProps {
  isArabic: boolean;
}

const assetPath = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

function localized(value: { en: string; ar?: string } | undefined, isArabic: boolean) {
  if (!value) return '';
  return isArabic && value.ar ? value.ar : value.en;
}

function EventMeta({ event, isArabic }: { event: Event; isArabic: boolean }) {
  const location = localized(event.location, isArabic);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-brand-teal">
      {event.year && <span>{event.year}</span>}
      {location && (
        <span className="inline-flex items-center gap-1.5 text-current">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {location}
        </span>
      )}
    </div>
  );
}

export default function EventsSpotlight({ isArabic }: EventsSpotlightProps) {
  const [lead, ...supporting] = EVENTS;
  if (!lead) return null;

  const leadTitle = localized(lead.title, isArabic);
  const leadSummary = localized(lead.summary, isArabic);
  const leadAlt = localized(lead.hero?.alt, isArabic) || leadTitle;

  return (
    <section id="events" className="section-block section-rule events-spotlight">
      <div className="site-container">
        <ScrollReveal variant="clip" className="mission-gallery-header mb-10">
          <div>
            <span className="section-index">{isArabic ? '03 · الفعاليات' : '03 · Events'}</span>
            <h2 className="section-title mt-5">{isArabic ? 'حيث تتحول الأفكار إلى عمل' : 'Where ideas become fieldwork'}</h2>
          </div>
          <div>
            <p className="section-copy">
              {isArabic
                ? 'بعثات وتحديات وهاكاثونات موثّقة تجمع بين التجربة العلمية والعمل الجماعي.'
                : 'Documented missions, challenges, and hackathons where science becomes a shared, hands-on experience.'}
            </p>
            <Link to="/events" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-teal hover:text-brand-teal-bright">
              {isArabic ? 'استكشف جميع الفعاليات' : 'Explore all events'}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="home-events-grid">
          <ScrollReveal className="home-event-lead-wrap" variant="fade-up">
            <Link to={`/events/${lead.slug}`} className="home-event-lead group">
              {lead.hero && (
                <img
                  src={assetPath(lead.hero.src)}
                  alt={leadAlt}
                  width={lead.hero.width}
                  height={lead.hero.height}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              )}
              <span className="home-event-lead__shade" aria-hidden="true" />
              <div className="relative z-10 mt-auto max-w-2xl p-6 sm:p-9 lg:p-12">
                <EventMeta event={lead} isArabic={isArabic} />
                <h3 className="mt-4 font-display text-4xl font-semibold uppercase leading-[0.92] text-white sm:text-6xl">{leadTitle}</h3>
                {leadSummary && <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-200 sm:text-base">{leadSummary}</p>}
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-brand-teal">
                  {isArabic ? 'افتح سجل الفعالية' : 'Open event record'}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </ScrollReveal>

          <div className="home-event-supporting">
            {supporting.slice(0, 2).map((event, index) => {
              const title = localized(event.title, isArabic);
              const summary = localized(event.summary, isArabic);
              const alt = localized(event.hero?.alt, isArabic) || title;
              return (
                <ScrollReveal key={event.id} variant="fade-up" delay={(index + 1) * 0.06}>
                  <Link to={`/events/${event.slug}`} className="home-event-card group">
                    {event.hero && (
                      <div className="home-event-card__image">
                        <img src={assetPath(event.hero.src)} alt={alt} width={event.hero.width} height={event.hero.height} loading="lazy" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <EventMeta event={event} isArabic={isArabic} />
                      <h3 className="mt-3 font-display text-2xl font-semibold uppercase leading-none text-[var(--page-ink)] sm:text-3xl">{title}</h3>
                      {summary && <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--page-muted)]">{summary}</p>}
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold text-brand-teal">
                        {isArabic ? 'عرض الفعالية' : 'View event'}
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
