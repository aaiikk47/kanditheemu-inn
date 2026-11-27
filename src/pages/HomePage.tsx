import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  EXCURSIONS,
  EXPERIENCE_TABS,
  HERO_SLIDES,
  ROOMS,
} from '../data/siteData';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [roomOffset, setRoomOffset] = useState(0);
  const [mobileRoomIdx, setMobileRoomIdx] = useState(0);
  const [activeTabId, setActiveTabId] = useState<'food' | 'drink' | 'fun'>('food');
  const [excursionOffset, setExcursionOffset] = useState(0);
  const [mobileExcursionIdx, setMobileExcursionIdx] = useState(0);
  const mobileRoomRef = useRef<HTMLDivElement | null>(null);
  const mobileExcursionRef = useRef<HTMLDivElement | null>(null);

  // Auto-cycle hero slideshow (matches Outbuildings' cycling photo showcase)
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const activeTab =
    EXPERIENCE_TABS.find((t) => t.id === activeTabId) || EXPERIENCE_TABS[0];

  const visibleExcursions = [
    ...EXCURSIONS.slice(excursionOffset),
    ...EXCURSIONS.slice(0, excursionOffset),
  ].slice(0, 4);

  const visibleRooms = [
    ...ROOMS.slice(roomOffset),
    ...ROOMS.slice(0, roomOffset),
  ];

  const stepMobileCarousel = (
    ref: React.RefObject<HTMLDivElement | null>,
    currentIdx: number,
    setIdx: (idx: number) => void,
    total: number,
    direction: 'prev' | 'next'
  ) => {
    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % total
        : (currentIdx - 1 + total) % total;
    setIdx(nextIdx);
    const card = ref.current?.children[nextIdx] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  return (
    <main className="w-full overflow-x-hidden">
      {/* 1. HERO SLIDESHOW (778px desktop height, full-bleed) */}
      <section className="relative w-full h-[76vh] min-h-[540px] md:h-[778px] bg-[#423D2B] overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[heroIndex].image}
            src={HERO_SLIDES[heroIndex].image}
            alt={HERO_SLIDES[heroIndex].alt}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.37, 0, 0.63, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Subtle dark photo scrim for crisp cream text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-black/55" />

        <div className="relative z-10 h-full max-w-[1160px] mx-auto px-6 flex flex-col items-center justify-end pb-14 md:pb-20 text-center text-[#F7F6EF]">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-2xl sm:text-3xl md:text-[40px] font-normal tracking-[0.02em] uppercase leading-[1.3]"
          >
            BOUTIQUE GUESTHOUSE IN SH. KANDITHEEMU.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-serif-editorial text-lg md:text-[19px] font-normal leading-relaxed max-w-2xl text-[#F7F6EF]/95"
          >
            Thoughtfully quiet rooms, <em className="italic">exquisite</em> daily food,
            and island hosting that feels like you&rsquo;re exactly where you&rsquo;re meant to be.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              to="/book-online"
              className="w-56 bg-[#C2944F] hover:bg-[#b2843f] text-[#423D2B] font-display text-xs md:text-[14px] font-normal tracking-[0.06em] uppercase py-3.5 px-6 transition-colors sharp-edge"
            >
              BOOK YOUR STAY
            </Link>
            <Link
              to="/getting-here"
              className="w-56 bg-[#C2944F] hover:bg-[#b2843f] text-[#423D2B] font-display text-xs md:text-[14px] font-normal tracking-[0.06em] uppercase py-3.5 px-6 transition-colors sharp-edge"
            >
              GETTING HERE
            </Link>
          </motion.div>

          <p className="mt-8 font-serif-editorial text-base md:text-[20px] font-normal tracking-wide text-[#F7F6EF]/95">
            4.9★ on Google &bull; Free Breakfast &amp; Wi-Fi &bull; English &amp; Japanese Spoken
          </p>
        </div>
      </section>

      {/* 2. SEASONAL PROMO STRIP (Olive #6A695C) */}
      <section className="bg-[#6A695C] text-[#F7F6EF] py-16 md:py-24 px-6 text-center">
        <Reveal className="max-w-2xl mx-auto">
          <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-[53px] font-normal leading-[1.18]">
            <em className="italic block">Sun &amp; Reef</em>
            <span className="not-italic block">with us this Holiday</span>
          </h2>
          <p className="mt-5 font-display text-base md:text-[20px] font-normal tracking-[0.04em] uppercase">
            DECEMBER SCHOOL HOLIDAYS IN SHAVIYANI
          </p>
          <p className="mt-4 font-serif-editorial text-lg md:text-[19px] font-normal leading-relaxed text-[#F7F6EF]/90">
            Quiet soundproofed rooms, complimentary breakfast, and special island rates on
            snorkeling, night fishing, dolphin cruises, and watersports.
          </p>
          <div className="mt-7">
            <Link
              to="/packages"
              className="inline-block bg-[#F7F6EF] hover:bg-[#e8e6dc] text-[#423D2B] font-display text-xs md:text-sm font-normal tracking-[0.08em] uppercase px-8 py-3 transition-colors sharp-edge"
            >
              DISCOVER MORE
            </Link>
          </div>
        </Reveal>
      </section>

      {/* 3. EDITORIAL SPLIT — A PLACE TO BE (50/50 split on #CAC8BE) */}
      <section className="bg-[#CAC8BE] text-[#423D2B]">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <Reveal className="px-6 sm:px-12 md:px-20 py-14 md:py-20 flex flex-col justify-center">
            <h2 className="font-display text-3xl md:text-[40px] font-normal tracking-[0.01em] uppercase">
              A PLACE TO BE
            </h2>
            <div className="mt-6 space-y-5 font-serif-editorial text-[18px] font-normal leading-[1.65] max-w-xl">
              <p>
                Leave crowded resort schedules behind. Kanditheemu Inn welcomes you whoever
                you are—built on genuine Maldivian family hospitality, our 4-room guesthouse
                is a place to slow down and feel at home.
              </p>
              <p>
                Nestled in the peaceful heart of Sh. Kanditheemu, just 200 metres from the
                island centre, we blend warm timber interiors with modern quietness. Every
                room is air-conditioned and fully soundproofed, paired with an airy indoor-outdoor
                living lounge and palm-shaded courtyard.
              </p>
              <p>
                From varied daily dishes and complimentary fresh coffee to uncrowded reef
                snorkeling and Bolikattafulhi&rsquo;s rare beach-break surf, every detail is
                arranged with personal care—in both English and Japanese.
              </p>
              {/* Final paragraph intentionally italic, matching Outbuildings' .font_9 */}
              <p className="italic text-[18px] text-[#423D2B]/90">
                Please note: as an inhabited local island, Kanditheemu is alcohol-free and
                offers a dedicated Bikini Beach zone for swimming and sunbathing.
              </p>
            </div>
          </Reveal>

          <div
            className="relative h-[360px] lg:h-auto lg:min-h-[680px] overflow-hidden sharp-edge"
            style={{ clipPath: 'inset(0)' }}
          >
            <img
              src="/images/place-to-be.jpg"
              alt="Palm-shaded sand courtyard walkway at Kanditheemu Inn"
              className="fixed inset-0 w-full h-full object-cover lg:static lg:w-full lg:h-full pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* 4. ROOM SLIDER — A PLACE TO RESET...
          Mobile: Horizontal swipeable carousel with peeking next card & arrow buttons.
          Desktop: 4-column grid with slide-in reveal & arrow controls.
      */}
      <section className="bg-[#CAC8BE] text-[#423D2B] py-16 md:py-24 border-t border-[#423D2B]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Reveal>
            <h2 className="font-display text-3xl md:text-[40px] font-normal tracking-[0.01em] uppercase text-center">
              A PLACE TO RESET...
            </h2>
          </Reveal>

          {/* Mobile Horizontal Scroll Carousel */}
          <div className="relative mt-10 lg:hidden">
            <div
              ref={mobileRoomRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar"
            >
              {ROOMS.map((room) => (
                <Link
                  key={room.slug}
                  to={`/rooms/${room.slug}`}
                  className="group relative flex-none w-[80vw] max-w-[330px] snap-center aspect-[3/4] overflow-hidden bg-[#9D9A8D] sharp-edge"
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover photo-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#F7F6EF]">
                    <h3 className="font-display text-2xl font-normal leading-tight">
                      {room.name}
                    </h3>
                    <p className="mt-2 font-serif-editorial text-[15px] leading-snug text-[#F7F6EF]/90">
                      {room.specs}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                stepMobileCarousel(
                  mobileRoomRef,
                  mobileRoomIdx,
                  setMobileRoomIdx,
                  ROOMS.length,
                  'prev'
                )
              }
              aria-label="Previous Room"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-[#423D2B]/45 hover:bg-[#423D2B]/70 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[1.4]" />
            </button>
            <button
              type="button"
              onClick={() =>
                stepMobileCarousel(
                  mobileRoomRef,
                  mobileRoomIdx,
                  setMobileRoomIdx,
                  ROOMS.length,
                  'next'
                )
              }
              aria-label="Next Room"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-[#423D2B]/45 hover:bg-[#423D2B]/70 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
            >
              <ArrowRight className="w-5 h-5 stroke-[1.4]" />
            </button>
          </div>

          {/* Desktop 4-Column Slider with horizontal slide-in reveal */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.13, 0.78, 0.53, 0.92] }}
            className="relative mt-10 hidden lg:block"
          >
            <div className="grid grid-cols-4 gap-5">
              {visibleRooms.map((room) => (
                <Link
                  key={room.slug}
                  to={`/rooms/${room.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden bg-[#9D9A8D] sharp-edge"
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover photo-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#F7F6EF]">
                    <h3 className="font-display text-[30px] font-normal leading-tight">
                      {room.name}
                    </h3>
                    <p className="mt-2 font-serif-editorial text-[15px] leading-snug text-[#F7F6EF]/90">
                      {room.specs}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setRoomOffset((prev) => (prev - 1 + ROOMS.length) % ROOMS.length)
              }
              aria-label="Previous Room"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#423D2B]/45 hover:bg-[#423D2B]/75 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[1.4]" />
            </button>
            <button
              type="button"
              onClick={() => setRoomOffset((prev) => (prev + 1) % ROOMS.length)}
              aria-label="Next Room"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#423D2B]/45 hover:bg-[#423D2B]/75 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
            >
              <ArrowRight className="w-5 h-5 stroke-[1.4]" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* 5. TABBED SHOWCASE — A PLACE TO EXPERIENCE */}
      <section className="bg-[#CAC8BE] text-[#423D2B] pb-16 md:pb-24">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10 pt-4">
          <Reveal>
            <h2 className="font-display text-3xl md:text-[40px] font-normal tracking-[0.01em] uppercase mb-8">
              A PLACE TO EXPERIENCE
            </h2>
          </Reveal>

          {/* 3-Tab Header Row (stays horizontal on both mobile & desktop) */}
          <div className="grid grid-cols-3" role="tablist" aria-label="Experience categories">
            {EXPERIENCE_TABS.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`py-4 px-4 font-display text-base md:text-lg font-normal tracking-[0.04em] transition-colors sharp-edge cursor-pointer ${
                    isSelected
                      ? 'bg-[#CAC8BE] text-[#423D2B]'
                      : 'bg-[#9D9A8D] text-[#423D2B]/85 hover:bg-[#aba89c]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center"
            >
              <div className="md:col-span-6 space-y-6">
                <p className="editorial-drop-cap font-serif-editorial text-xl md:text-[20px] font-normal leading-[1.7] text-[#423D2B]">
                  {activeTab.copyBefore}
                  <Link
                    to={activeTab.linkTo}
                    className="italic underline underline-offset-4 hover:opacity-75"
                  >
                    {activeTab.linkText}
                  </Link>
                  {activeTab.copyAfter}
                </p>
                <div>
                  <Link
                    to={activeTab.linkTo}
                    className="inline-block font-serif-editorial text-lg underline underline-offset-4 text-[#423D2B] hover:opacity-75"
                  >
                    Explore {activeTab.linkText}
                  </Link>
                </div>
              </div>
              <div className="md:col-span-6 flex justify-center md:justify-end">
                <div className="w-full max-w-[430px] aspect-[4/5] overflow-hidden sharp-edge">
                  <img
                    src={activeTab.image}
                    alt={activeTab.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. STATIC / FIXED-WINDOW LIFESTYLE BREAK (Desktop 549px reveal window, hidden on mobile matching source) */}
      <section
        aria-label="Kanditheemu beach reveal"
        className="hidden md:block relative w-full h-[549px] overflow-hidden"
        style={{ clipPath: 'inset(0)' }}
      >
        <img
          src="/images/hero-beach-sign.jpg"
          alt="Sunlit beach and turquoise waters of Sh. Kanditheemu"
          className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      </section>

      {/* 7. 3-COLUMN PILLAR CARDS — A PLACE TO... (GATHER / CELEBRATE / EXPLORE) */}
      <section className="bg-[#9D9A8D] text-[#423D2B] py-16 md:py-20 px-0 md:px-6">
        <div className="max-w-[1260px] mx-auto">
          <Reveal className="px-6 md:px-0">
            <h2 className="font-display text-3xl md:text-[40px] font-normal tracking-[0.01em] uppercase text-center mb-10">
              A PLACE TO...
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'GATHER',
                cta: 'Learn More',
                to: '/group-bookings',
                image: '/images/room-living.jpg',
                alt: 'Woven chairs and timber living lounge at Kanditheemu Inn',
              },
              {
                title: 'CELEBRATE',
                cta: 'Read More',
                to: '/packages',
                image: '/images/hero-bicycle.jpg',
                alt: 'Island bicycle and courtyard celebration setting',
              },
              {
                title: 'EXPLORE',
                cta: 'Read More',
                to: '/things-to-do',
                image: '/images/exp-mangrove.jpg',
                alt: 'Mangrove boardwalk at Thela Park, Sh. Kanditheemu',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group grid grid-cols-1 md:grid-cols-2 bg-[#CAC8BE] sharp-edge overflow-hidden md:min-h-[245px]"
              >
                <div className="aspect-[16/10] md:aspect-auto overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-full object-cover photo-zoom"
                  />
                </div>
                <div className="flex flex-col items-center justify-center py-7 px-5 md:p-5 text-center">
                  <h3 className="font-display text-2xl font-normal tracking-[0.04em] uppercase">
                    {card.title}
                  </h3>
                  <Link
                    to={card.to}
                    className="mt-4 inline-block w-48 md:w-auto bg-[#6A695C] hover:bg-[#555449] text-[#F7F6EF] font-serif-editorial text-base px-6 py-2.5 md:px-5 md:py-2 transition-colors sharp-edge"
                  >
                    {card.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. EXCURSIONS & EXPERIENCES CAROUSEL
          Mobile: Horizontal swipeable carousel with < / > arrows & VIEW ALL EXPERIENCES below.
          Desktop: 4-column square grid with arrow controls.
      */}
      <section className="bg-[#CAC8BE] text-[#423D2B] py-16 md:py-24 px-6">
        <div className="max-w-[1320px] mx-auto">
          <Reveal>
            <h2 className="font-display text-3xl md:text-[40px] font-normal tracking-[0.01em] uppercase text-center mb-12">
              EXCURSIONS &amp; EXPERIENCES
            </h2>
          </Reveal>

          {/* Mobile Horizontal Carousel */}
          <div className="lg:hidden">
            <div className="relative">
              <div
                ref={mobileExcursionRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
              >
                {EXCURSIONS.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="group flex-none w-[80vw] max-w-[330px] snap-center block sharp-edge"
                  >
                    <div className="aspect-square overflow-hidden bg-[#9D9A8D] sharp-edge">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover photo-zoom"
                      />
                    </div>
                    <div className="pt-3.5">
                      <p className="font-display text-xs tracking-[0.1em] uppercase text-[#423D2B]/70">
                        {item.tag}
                      </p>
                      <h3 className="mt-1 font-serif-editorial text-xl text-[#423D2B] group-hover:underline underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="font-serif-editorial text-base text-[#423D2B]/80">
                        {item.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  stepMobileCarousel(
                    mobileExcursionRef,
                    mobileExcursionIdx,
                    setMobileExcursionIdx,
                    EXCURSIONS.length,
                    'prev'
                  )
                }
                aria-label="Previous Excursion"
                className="absolute left-0 top-[40vw] max-top-[165px] -translate-y-1/2 z-10 w-11 h-11 bg-[#423D2B]/45 hover:bg-[#423D2B]/70 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 stroke-[1.4]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  stepMobileCarousel(
                    mobileExcursionRef,
                    mobileExcursionIdx,
                    setMobileExcursionIdx,
                    EXCURSIONS.length,
                    'next'
                  )
                }
                aria-label="Next Excursion"
                className="absolute right-0 top-[40vw] max-top-[165px] -translate-y-1/2 z-10 w-11 h-11 bg-[#423D2B]/45 hover:bg-[#423D2B]/70 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowRight className="w-5 h-5 stroke-[1.4]" />
              </button>
            </div>

            <div className="mt-6 flex justify-center">
              <Link
                to="/experiences"
                className="bg-[#6A695C] hover:bg-[#555449] text-[#F7F6EF] font-display text-xs tracking-[0.1em] uppercase px-8 py-3.5 transition-colors sharp-edge"
              >
                VIEW ALL EXPERIENCES
              </Link>
            </div>
          </div>

          {/* Desktop 4-Column Carousel */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="grid grid-cols-4 gap-6">
                {visibleExcursions.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="group block sharp-edge"
                  >
                    <div className="aspect-square overflow-hidden bg-[#9D9A8D] sharp-edge">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover photo-zoom"
                      />
                    </div>
                    <div className="pt-3.5">
                      <p className="font-display text-xs tracking-[0.1em] uppercase text-[#423D2B]/70">
                        {item.tag}
                      </p>
                      <h3 className="mt-1 font-serif-editorial text-xl md:text-2xl text-[#423D2B] group-hover:underline underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="font-serif-editorial text-base text-[#423D2B]/80">
                        {item.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setExcursionOffset(
                    (prev) => (prev - 1 + EXCURSIONS.length) % EXCURSIONS.length
                  )
                }
                aria-label="Previous Excursion"
                className="absolute left-0 top-[150px] -translate-y-1/2 z-10 w-12 h-12 bg-[#423D2B]/45 hover:bg-[#423D2B]/75 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 stroke-[1.4]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setExcursionOffset((prev) => (prev + 1) % EXCURSIONS.length)
                }
                aria-label="Next Excursion"
                className="absolute right-0 top-[150px] -translate-y-1/2 z-10 w-12 h-12 bg-[#423D2B]/45 hover:bg-[#423D2B]/75 text-[#F7F6EF] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowRight className="w-5 h-5 stroke-[1.4]" />
              </button>
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                to="/experiences"
                className="bg-[#6A695C] hover:bg-[#555449] text-[#F7F6EF] font-display text-sm font-normal tracking-[0.1em] uppercase px-10 py-3.5 transition-colors sharp-edge"
              >
                VIEW ALL EXPERIENCES
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
