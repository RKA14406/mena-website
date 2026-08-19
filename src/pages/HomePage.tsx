import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteContext } from '../components/SiteLayout';
import { scrollToSection } from '../lib/scrollToSection';
import { useDocumentTitle } from '../lib/useDocumentTitle';

import Hero from '../components/Hero';
import AnalogMission from '../components/AnalogMission';
import MissionGallery from '../components/MissionGallery';
import EventsSpotlight from '../components/EventsSpotlight';
import Programs from '../components/Programs';
import Teams from '../components/Teams';
import Advisory from '../components/Advisory';
import Partners from '../components/Partners';
import Donation from '../components/Donation';
import Contact from '../components/Contact';

/**
 * The `/` route. Renders the original homepage sections in the exact same order and
 * markup as the previous App.tsx (Hero → About → Analog Mission →
 * Mission Gallery → Programs → Teams → Advisory → Partners → Support Tiers → Contact).
 *
 * These sections are rendered inside SiteLayout's single <main> landmark, so this
 * component intentionally does NOT render its own <main>.
 */
export default function HomePage() {
  const { isArabic, isLightMode, setActiveSection } = useSiteContext();
  const location = useLocation();
  useDocumentTitle(
    isArabic ? 'مِنا | محاكاة المريخ في وادي رم' : 'MENA | Simulating Mars in Wadi Rum',
    isArabic
      ? 'بعثات محاكاة وأبحاث فضائية وبرامج تطبيقية للشباب من قلب وادي رم.'
      : 'Analog missions, space research, and hands-on youth programs from Wadi Rum, Jordan.',
  );

  useEffect(() => {
    const sectionId = location.hash.replace(/^#/, '');
    if (!sectionId) return;

    const frame = requestAnimationFrame(() => scrollToSection(sectionId));
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  // Monitor active scrolled section using an IntersectionObserver (moved verbatim from
  // App.tsx). Lives here so it (re)attaches whenever the homepage is actually mounted.
  useEffect(() => {
    // 'about' dropped — the section it tracked was deleted.
    const sections = ['mission', 'gallery', 'events', 'programs', 'teams', 'advisors', 'partners', 'donate', 'contact'];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger activation near vertical center height
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [setActiveSection]);

  return (
    <>
      {/* 2. Hero cinematic block */}
      <Hero isArabic={isArabic} isLightMode={isLightMode} />

      {/* 5. Analog Mars Missions Timeline */}
      <AnalogMission isArabic={isArabic} />

      {/* 5.5. Dynamic Mission Photos Gallery */}
      <MissionGallery isArabic={isArabic} />

      {/* 6. Events lead the public work hierarchy */}
      <EventsSpotlight isArabic={isArabic} />

      {/* 7. Recurring programs and activities */}
      <Programs isArabic={isArabic} />

      {/* 8. Teams and organizational structural groups */}
      <Teams isArabic={isArabic} />

      {/* 9. Advisory board experts roster */}
      <Advisory isArabic={isArabic} />

      {/* 10. Partners reproduced from the approved MENA homepage */}
      <Partners isArabic={isArabic} />

      {/* 11. Nonprofit support invitation */}
      <Donation isArabic={isArabic} />

      {/* 12. Contact application and partnerships register */}
      <Contact isArabic={isArabic} />

    </>
  );
}
