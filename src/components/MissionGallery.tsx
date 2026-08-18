import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface GalleryItem {
  id: string;
  image: string;
  titleEN: string;
  titleAR: string;
  descEN: string;
  descAR: string;
  category: 'crew' | 'habitat' | 'equipment';
  locationEN: string;
  locationAR: string;
  mission: string;
  date: string;
}

const GALLERY_DATA: GalleryItem[] = [
  { id: 'gal-1', image: 'images/events/analog-mission-2025/analog-eva-flag.jpg', titleEN: 'Analog Astronaut EVA', titleAR: 'مهمة خروج ببدلة الفضاء', descEN: 'An analog astronaut with a Jordanian flag during a field EVA in the Wadi Rum desert.', descAR: 'رائد فضاء أنالوج يحمل العلم الأردني خلال مهمة خروج ميدانية في صحراء وادي رم.', category: 'crew', locationEN: 'Wadi Rum, Jordan', locationAR: 'وادي رم، الأردن', mission: 'MENA-00-WR', date: '2025' },
  { id: 'gal-2', image: 'images/events/analog-mission-2025/analog-crew.jpg', titleEN: 'Mission Crew', titleAR: 'طاقم البعثة', descEN: 'The analog mission crew in the Wadi Rum desert.', descAR: 'طاقم البعثة الأنالوج في صحراء وادي رم.', category: 'crew', locationEN: 'Wadi Rum, Jordan', locationAR: 'وادي رم، الأردن', mission: 'MENA-00-WR', date: '2025' },
  { id: 'gal-3', image: 'images/events/analog-mission-2025/analog-habitat-group.jpg', titleEN: 'Desert Habitat', titleAR: 'الموئل الصحراوي', descEN: 'Participants in front of the analog dome habitat in Wadi Rum.', descAR: 'المشاركون أمام موئل القبة الأنالوج في وادي رم.', category: 'habitat', locationEN: 'Wadi Rum, Jordan', locationAR: 'وادي رم، الأردن', mission: 'MENA-00-WR', date: '2025' },
  { id: 'gal-4', image: 'images/events/analog-mission-2025/analog-habitat-interior.jpg', titleEN: 'Habitat Interior', titleAR: 'داخل الموئل', descEN: 'Interior of the analog mission habitat.', descAR: 'المساحة الداخلية لموئل البعثة الأنالوج.', category: 'habitat', locationEN: 'Wadi Rum, Jordan', locationAR: 'وادي رم، الأردن', mission: 'MENA-00-WR', date: '2025' },
  { id: 'gal-5', image: 'images/events/analog-mission-2025/analog-eva-dusk.jpg', titleEN: 'EVA at Dusk', titleAR: 'مهمة خروج عند الغروب', descEN: 'Analog astronauts in spacesuits at dusk in the Wadi Rum desert.', descAR: 'رواد فضاء أنالوج ببدلات الفضاء عند الغروب في صحراء وادي رم.', category: 'crew', locationEN: 'Wadi Rum, Jordan', locationAR: 'وادي رم، الأردن', mission: 'MENA-00-WR', date: '2025' },
  { id: 'gal-6', image: 'images/events/analog-mission-2025/analog-mission-control.jpg', titleEN: 'Mission Operations', titleAR: 'عمليات البعثة', descEN: 'Participants working during the analog mission.', descAR: 'المشاركون أثناء العمل خلال البعثة الأنالوج.', category: 'equipment', locationEN: 'Wadi Rum, Jordan', locationAR: 'وادي رم، الأردن', mission: 'MENA-00-WR', date: '2025' },
];

interface MissionGalleryProps {
  isArabic: boolean;
}

export default function MissionGallery({ isArabic }: MissionGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const categories = [
    { id: 'all', en: 'All photographs', ar: 'كل الصور' },
    { id: 'crew', en: 'Crew & EVA', ar: 'الطاقم والطلعات' },
    { id: 'habitat', en: 'Habitat', ar: 'الموئل' },
    { id: 'equipment', en: 'Operations', ar: 'العمليات' },
  ];

  const filteredItems = useMemo(
    () => selectedCategory === 'all' ? GALLERY_DATA : GALLERY_DATA.filter((item) => item.category === selectedCategory),
    [selectedCategory],
  );
  const activeIndex = activeId ? filteredItems.findIndex((item) => item.id === activeId) : -1;
  const activeItem = activeIndex >= 0 ? filteredItems[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    const trigger = activeId ? triggerRefs.current[activeId] : null;
    setActiveId(null);
    window.requestAnimationFrame(() => trigger?.focus());
  }, [activeId]);

  const handlePrevious = useCallback(() => {
    if (activeIndex < 0) return;
    setActiveId(filteredItems[(activeIndex - 1 + filteredItems.length) % filteredItems.length].id);
  }, [activeIndex, filteredItems]);

  const handleNext = useCallback(() => {
    if (activeIndex < 0) return;
    setActiveId(filteredItems[(activeIndex + 1) % filteredItems.length].id);
  }, [activeIndex, filteredItems]);

  useEffect(() => {
    if (!activeItem) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') handlePrevious();
      if (event.key === 'ArrowRight') handleNext();
      if (event.key === 'Tab') {
        const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
        const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, closeLightbox, handleNext, handlePrevious]);

  const changeCategory = (category: string) => {
    setSelectedCategory(category);
    setActiveId(null);
  };

  return (
    <section id="gallery" className="section-block section-rule">
      <div className="site-container">
        <ScrollReveal className="mission-gallery-header">
          <div>
            <span className="section-index">{isArabic ? '02 · السجل المرئي' : '02 · Visual record'}</span>
            <h2 className="section-title mt-5">{isArabic ? 'العمل كما حدث' : 'The work, as it happened'}</h2>
          </div>
          <p className="section-copy">
            {isArabic
              ? 'صور حقيقية من بعثة محاكاة المريخ في وادي رم: الطاقم والطلعات الميدانية والموئل وعمليات البعثة.'
              : 'Real photography from the Mars analog mission in Wadi Rum: crew, field EVAs, the habitat, and mission operations.'}
          </p>
        </ScrollReveal>

        <div className="archive-filters my-8" aria-label={isArabic ? 'تصفية معرض الصور' : 'Filter mission photographs'}>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="archive-filter"
              aria-pressed={selectedCategory === category.id}
              onClick={() => changeCategory(category.id)}
            >
              {isArabic ? category.ar : category.en}
            </button>
          ))}
        </div>

        <motion.div layout className="mission-photo-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                type="button"
                layout
                key={item.id}
                ref={(element) => { triggerRefs.current[item.id] = element; }}
                className="mission-photo group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveId(item.id)}
                aria-label={`${isArabic ? item.titleAR : item.titleEN} — ${isArabic ? 'افتح الصورة' : 'open photograph'}`}
              >
                <img src={item.image} alt="" width={1080} height={1350} loading="lazy" />
                <span className="mission-photo__caption">
                  <span>
                    <strong className="block text-sm">{isArabic ? item.titleAR : item.titleEN}</strong>
                    <small>{isArabic ? item.locationAR : item.locationEN} · {item.date}</small>
                  </span>
                  <Maximize2 className="h-4 w-4 text-brand-teal" aria-hidden="true" />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#0b0807]/95 p-2 backdrop-blur-md sm:items-center sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={isArabic ? 'عارض صور البعثة' : 'Mission photograph viewer'}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <div className="my-auto grid max-h-[calc(100dvh-1rem)] w-full max-w-6xl grid-cols-1 overflow-y-auto rounded-xl border border-white/10 bg-[#17110e] sm:max-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,.6fr)] lg:overflow-hidden">
              <div className="relative flex min-h-[42svh] items-center justify-center bg-black sm:min-h-[48vh] lg:min-h-[76vh]">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={isArabic ? activeItem.titleAR : activeItem.titleEN}
                  width={1080}
                  height={1350}
                  className="max-h-[76vh] h-full w-full object-contain"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28 }}
                />
                <button type="button" onClick={handlePrevious} className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:border-brand-teal" aria-label={isArabic ? 'الصورة السابقة' : 'Previous photograph'}>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={handleNext} className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:border-brand-teal" aria-label={isArabic ? 'الصورة التالية' : 'Next photograph'}>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex flex-col justify-end p-5 pt-16 sm:p-8">
                <button autoFocus type="button" onClick={closeLightbox} className="fixed end-4 top-4 z-[110] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-brand-teal sm:absolute sm:bg-transparent" aria-label={isArabic ? 'إغلاق' : 'Close'}>
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-brand-teal">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')} · {activeItem.mission}
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold uppercase leading-none text-white sm:text-4xl">{isArabic ? activeItem.titleAR : activeItem.titleEN}</h3>
                <p className="mt-5 text-sm leading-7 text-neutral-300">{isArabic ? activeItem.descAR : activeItem.descEN}</p>
                <dl className="mt-7 space-y-3 border-t border-white/10 pt-5 text-xs text-neutral-400">
                  <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" /><dd>{isArabic ? activeItem.locationAR : activeItem.locationEN}</dd></div>
                  <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" /><dd>{activeItem.date}</dd></div>
                </dl>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
