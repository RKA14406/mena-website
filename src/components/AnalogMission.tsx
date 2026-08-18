import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { ANALOG_MISSION_2025 } from '../content/events';

interface AnalogMissionProps {
  isArabic: boolean;
}

export default function AnalogMission({ isArabic }: AnalogMissionProps) {
  const event = ANALOG_MISSION_2025;
  const imagery = event.hero ? [event.hero, ...(event.gallery ?? []).slice(0, 2)] : (event.gallery ?? []).slice(0, 3);

  return (
    <section id="mission" className="section-block section-rule">
      <div className="site-container mission-feature">
        <ScrollReveal className="mission-feature__intro">
          <span className="section-index">{isArabic ? '01 · البعثة الميدانية' : '01 · Field mission'}</span>
          <h2 className="section-title mt-5">
            {isArabic ? 'المريخ يبدأ من وادي رم' : 'Mars begins in Wadi Rum'}
          </h2>
          <p className="section-copy mt-6">
            {isArabic
              ? 'نفّذت مِنا بعثة محاكاة للمريخ في صحراء وادي رم، شملت مهام خروج ببدلات الفضاء وعمليات داخل الموئل وأنشطة ميدانية في تضاريس شبيهة بالمريخ.'
              : 'MENA carried out a Mars analog mission in the Wadi Rum desert, combining spacesuit EVAs, habitat operations, and field activities in Mars-like terrain.'}
          </p>
          <p className="mt-5 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--page-subtle)]">
            <MapPin className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
            {isArabic ? 'وادي رم، الأردن' : 'Wadi Rum, Jordan'} · {event.year}
          </p>
          <Link to={`/events/${event.slug}`} className="mission-button-secondary mt-8">
            {isArabic ? 'افتح سجل البعثة' : 'Open the mission record'}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <ScrollReveal className="mission-feature__mosaic" variant="fade">
          {imagery.map((media, index) => (
            <figure key={media.id} className="mission-feature__photo">
              <img
                src={media.src}
                alt={isArabic && media.alt.ar ? media.alt.ar : media.alt.en}
                width={media.width}
                height={media.height}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <figcaption>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-brand-teal">
                  {String(index + 1).padStart(2, '0')}
                </span>{' '}
                {isArabic && media.alt.ar ? media.alt.ar : media.alt.en}
              </figcaption>
            </figure>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
