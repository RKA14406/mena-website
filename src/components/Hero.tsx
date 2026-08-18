import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { ANALOG_MISSION_2025 } from '../content/events';
import { IMAGES } from '../data';
import { scrollToSection } from '../lib/scrollToSection';
import Starfield from './Starfield';

interface HeroProps {
  isArabic: boolean;
  isLightMode: boolean;
}

export default function Hero({ isArabic, isLightMode }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const mission = ANALOG_MISSION_2025;
  const hero = {
    src: isLightMode ? IMAGES.heroLight : IMAGES.heroDark,
    alt: {
      en: 'Astronaut overlooking a Mars-like landscape beneath the Milky Way',
      ar: 'رائد فضاء يتأمل مشهداً شبيهاً بالمريخ تحت درب التبانة',
    },
    width: 1672,
    height: 941,
  };

  return (
    <section className="hero-mission relative" aria-labelledby="home-hero-title">
      <AnimatePresence initial={false}>
        <motion.img
          key={isLightMode ? 'hero-light' : 'hero-dark'}
          src={hero.src}
          alt={isArabic && hero.alt.ar ? hero.alt.ar : hero.alt.en}
          width={hero.width}
          height={hero.height}
          fetchPriority="high"
          className="hero-mission__image"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
        />
      </AnimatePresence>
      <Starfield embedded className="hero-mission__stars" />
      <div className="hero-mission__grain" aria-hidden="true" />

      <div className="site-container hero-mission__layout">
        <motion.div
          className="hero-mission__copy"
          dir={isArabic ? 'rtl' : 'ltr'}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-index">
            {isArabic ? 'بعثة محاكاة ميدانية · الأردن' : 'Field analog mission · Jordan'}
          </span>
          <h1 id="home-hero-title" className="hero-mission__title">
            {isArabic ? (
              <>
                نحاكي المريخ
                <strong>من الأردن</strong>
              </>
            ) : (
              <>
                Simulating Mars
                <strong>from Jordan</strong>
              </>
            )}
          </h1>
          <p className="hero-mission__summary">
            {isArabic
              ? 'من وادي رم، تبني مِنا بعثات محاكاة وأبحاثاً لبدلات الفضاء وتجارب تطبيقية في العلوم والتكنولوجيا والهندسة والرياضيات للشباب.'
              : 'From Wadi Rum, MENA builds analog missions, spacesuit research, and hands-on STEM experiences for young people.'}
          </p>
          <div className="hero-mission__actions mt-7 flex flex-col gap-3 sm:flex-row">
            <button className="mission-button" onClick={() => scrollToSection('mission')}>
              {isArabic ? 'استكشف البعثة' : 'Explore the mission'}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
            <button className="mission-button-secondary" onClick={() => scrollToSection('contact')}>
              {isArabic ? 'سجّل اهتمامك' : 'Register your interest'}
            </button>
          </div>

          <dl className="hero-mission__meta" dir={isArabic ? 'rtl' : 'ltr'}>
            <div>
              <dt>{isArabic ? 'الموقع' : 'Location'}</dt>
              <dd className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
                {isArabic ? 'وادي رم، الأردن' : 'Wadi Rum, Jordan'}
              </dd>
            </div>
            <div>
              <dt>{isArabic ? 'السجل' : 'Mission record'}</dt>
              <dd>MENA-00-WR · {mission.year}</dd>
            </div>
            <div>
              <dt>{isArabic ? 'العمل الميداني' : 'Field work'}</dt>
              <dd>{isArabic ? 'طلعات ببدلات الفضاء · عمليات الموئل' : 'Spacesuit EVAs · habitat operations'}</dd>
            </div>
          </dl>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('mission')}
        className="absolute bottom-5 left-1/2 z-10 flex min-h-11 min-w-11 -translate-x-1/2 items-center justify-center text-[#d8cdc4] transition-colors hover:text-brand-teal"
        animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
        aria-label={isArabic ? 'انتقل إلى قسم البعثة' : 'Continue to the mission'}
      >
        <ArrowDown className="h-5 w-5" aria-hidden="true" />
      </motion.button>
    </section>
  );
}
