import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  EXCURSIONS,
  EXPERIENCE_TABS,
  HERO_SLIDES,
  REVIEWS,
  ROOMS,
} from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { KanditheemuEmblem } from '../components/KanditheemuEmblem';

export function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [mobileRoomIdx, setMobileRoomIdx] = useState(0);
  const [activeTabId, setActiveTabId] = useState<'food' | 'drink' | 'fun'>('food');
  const [excursionOffset, setExcursionOffset] = useState(0);
  const [mobileExcursionIdx, setMobileExcursionIdx] = useState(0);
  const mobileRoomRef = useRef<HTMLDivElement | null>(null);
  const mobileExcursionRef = useRef<HTMLDivElement | null>(null);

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
    <main className="w-full overflow-x-clip bg-[#F6F3EC] text-[#252320]">
      {/* 1. CLEAN EDITORIAL HERO (Generous negative space, no left gradient, full svh viewport fit) */}
      <section className="relative w-full h-[calc(100svh-78px)] md:h-[calc(100svh-96px)] min-h-[480px] bg-[#2C4C4E] overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.picture
            key={HERO_SLIDES[heroIndex].image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: [0.37, 0, 0.63, 1] }}
            className="absolute inset-0 w-full h-full block"
          >
            <source
              media="(max-width: 767px)"
              srcSet={HERO_SLIDES[heroIndex].mobileImage}
            />
            <img
              src={HERO_SLIDES[heroIndex].image}
              alt={HERO_SLIDES[heroIndex].alt}
              className="w-full h-full object-cover object-center"
            />
          </motion.picture>
        </AnimatePresence>

        {/* Subtle bottom-only vignette for legibility (no left-side gradient) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

        <div className="relative z-10 h-full max-w-[1380px] mx-auto px-6 md:px-14 flex flex-col justify-end pb-10 md:pb-14 text-[#F6F3EC]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            {/* Left: Minimalist Title & 1-Line Subtitle */}
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="font-ui text-[11px] tracking-[0.22em] uppercase text-[#F6F3EC]/85"
              >
                Sh. Kanditheemu &middot; Maldives
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2.5 font-display text-3xl sm:text-4xl md:text-[46px] font-normal leading-[1.15] tracking-[0.02em]"
              >
                Quiet Island Hospitality.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 font-serif-editorial text-lg sm:text-xl md:text-[22px] leading-snug text-[#F6F3EC]/90"
              >
                Four soundproofed rooms in Northern Maldives, with complimentary breakfast.
              </motion.p>
            </div>

            {/* Right: Clean CTA Pair & Minimal Slide Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start md:items-end gap-5"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/book-online"
                  className="bg-[#B8864B] hover:bg-[#a6763d] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.14em] uppercase py-3.5 px-7 transition-colors sharp-edge"
                >
                  Book Your Stay
                </Link>
                <Link
                  to="/our-rooms"
                  className="border border-[#F6F3EC]/75 hover:bg-[#F6F3EC] hover:text-[#252320] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.14em] uppercase py-3.5 px-7 transition-colors sharp-edge"
                >
                  Explore Rooms
                </Link>
              </div>

              <div className="flex items-center gap-2" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-[2px] transition-all duration-300 cursor-pointer ${
                      idx === heroIndex
                        ? 'w-8 bg-[#F6F3EC]'
                        : 'w-4 bg-[#F6F3EC]/40 hover:bg-[#F6F3EC]/70'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ISLAND SANCTUARY SPLIT (Coral Sand #F6F3EC + Fixed-Window Courtyard Reveal on Mobile) */}
      <section className="bg-[#F6F3EC] text-[#252320]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <Reveal className="lg:col-span-6 px-6 sm:px-12 md:px-16 py-14 md:py-24 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <KanditheemuEmblem className="w-7 h-7 text-[#6E2B2B]" />
              <span className="font-ui text-xs tracking-[0.18em] uppercase text-[#6E2B2B] font-semibold">
                Est. 2024 &middot; Crow Investment (SP)
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-[40px] leading-[1.2] text-[#252320]">
              An Unhurried Local Island Sanctuary
            </h2>
            <div className="mt-6 space-y-5 font-serif-editorial text-[19px] leading-[1.7] text-[#252320]/90 max-w-xl">
              <p>
                Far from crowded resort transfers, Kanditheemu Inn offers an intimate
                4-room guesthouse built around a palm-shaded sand courtyard and airy
                timber living lounge.
              </p>
              <p>
                Every room is air-conditioned and fully soundproofed for deep rest,
                paired with complimentary fresh coffee and tea, varied daily dining, and
                easy access to Shaviyani Atoll&rsquo;s reefs and Bolikattafulhi&rsquo;s
                rare beach-break surf.
              </p>
              <p className="italic text-[#2C4C4E]">
                As an inhabited Maldivian island, Kanditheemu is alcohol-free and
                features a dedicated beach zone for swimming and sunbathing.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-6 font-ui text-xs tracking-[0.14em] uppercase">
              <Link
                to="/about-us"
                className="text-[#6E2B2B] border-b border-[#6E2B2B] pb-1 hover:opacity-75"
              >
                Our Story &rarr;
              </Link>
              <Link
                to="/packages"
                className="text-[#2C4C4E] border-b border-[#2C4C4E] pb-1 hover:opacity-75"
              >
                Holiday Packages &rarr;
              </Link>
            </div>
          </Reveal>

          <div
            className="lg:col-span-6 relative h-[360px] lg:h-auto lg:min-h-[620px] overflow-hidden sharp-edge"
            style={{ clipPath: 'inset(0)' }}
          >
            <img
              src="/images/place-to-be.jpg"
              alt="Palm-shaded sand courtyard walkway at Kanditheemu Inn"
              className="fixed top-0 left-0 w-full h-[100lvh] object-cover lg:static lg:w-full lg:h-full pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* 3. FOUR ROOMS & SPACES (#E5DFD3 Warm Limestone) */}
      <section className="bg-[#E5DFD3] text-[#252320] py-16 md:py-24">
        <div className="max-w-[1380px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#6E2B2B] font-semibold">
                4 Rooms &bull; 8 Beds &bull; Soundproofed
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-[40px] leading-tight">
                Rooms &amp; Living Spaces
              </h2>
            </div>
            <Link
              to="/our-rooms"
              className="font-ui text-xs tracking-[0.14em] uppercase text-[#2C4C4E] border-b border-[#2C4C4E] pb-1 self-start md:self-auto hover:opacity-75"
            >
              View All Rooms &rarr;
            </Link>
          </div>

          {/* Mobile Horizontal Carousel with Centered-Card Arrows */}
          <div className="relative lg:hidden">
            <div
              ref={mobileRoomRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar"
            >
              {ROOMS.map((room) => (
                <Link
                  key={room.slug}
                  to="/our-rooms"
                  className="group flex-none w-[82vw] max-w-[340px] snap-center bg-[#F6F3EC] sharp-edge overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover photo-zoom"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl">{room.name}</h3>
                      <span className="font-ui text-xs font-semibold text-[#6E2B2B]">
                        {room.rateMvr}
                      </span>
                    </div>
                    <p className="mt-2 font-serif-editorial text-base text-[#252320]/80">
                      {room.tagline}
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
              className="absolute left-0 top-[30vw] -translate-y-1/2 z-10 w-11 h-11 bg-[#2C4C4E]/65 hover:bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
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
              className="absolute right-0 top-[30vw] -translate-y-1/2 z-10 w-11 h-11 bg-[#2C4C4E]/65 hover:bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
            >
              <ArrowRight className="w-5 h-5 stroke-[1.4]" />
            </button>
          </div>

          {/* Desktop 2-Column Architectural Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-8">
            {ROOMS.map((room) => (
              <Link
                key={room.slug}
                to="/our-rooms"
                className="group grid grid-cols-12 bg-[#F6F3EC] sharp-edge overflow-hidden border border-[#252320]/8"
              >
                <div className="col-span-6 aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover photo-zoom"
                  />
                </div>
                <div className="col-span-6 p-7 flex flex-col justify-between">
                  <div>
                    <p className="font-ui text-[11px] tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold">
                      {room.rateMvr} &middot; {room.rateUsd}
                    </p>
                    <h3 className="mt-2 font-display text-2xl">{room.name}</h3>
                    <p className="mt-3 font-serif-editorial text-lg leading-snug text-[#252320]/80">
                      {room.tagline}
                    </p>
                  </div>
                  <span className="mt-4 font-ui text-xs tracking-[0.12em] uppercase text-[#2C4C4E] group-hover:underline underline-offset-4">
                    View Details &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ISLAND LIFE TABS (Dining & Coffee / Reef & Watersports / Surf) */}
      <section className="bg-[#F6F3EC] text-[#252320] py-16 md:py-24 px-6">
        <div className="max-w-[1160px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#6E2B2B] font-semibold">
              Daily Comforts &amp; Atoll Life
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-[40px]">
              Life at Kanditheemu Inn
            </h2>
          </div>

          <div
            className="grid grid-cols-3 border-b border-[#252320]/15"
            role="tablist"
            aria-label="Island life categories"
          >
            {[
              { id: 'food' as const, label: 'Dining' },
              { id: 'drink' as const, label: 'Coffee & Tea' },
              { id: 'fun' as const, label: 'Reef & Surf' },
            ].map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`py-4 px-3 font-ui text-xs sm:text-sm tracking-[0.12em] uppercase transition-colors cursor-pointer border-b-2 ${
                    isSelected
                      ? 'border-[#6E2B2B] text-[#6E2B2B] font-semibold'
                      : 'border-transparent text-[#252320]/65 hover:text-[#252320]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center"
            >
              <div className="md:col-span-6 space-y-5">
                <p className="font-serif-editorial text-xl md:text-[22px] leading-[1.7] text-[#252320]">
                  {activeTab.copyBefore}
                  <Link
                    to={activeTab.linkTo}
                    className="italic text-[#6E2B2B] underline underline-offset-4 hover:opacity-75"
                  >
                    {activeTab.linkText}
                  </Link>
                  {activeTab.copyAfter}
                </p>
                <Link
                  to={activeTab.linkTo}
                  className="inline-block bg-[#2C4C4E] hover:bg-[#213a3c] text-[#F6F3EC] font-ui text-xs tracking-[0.14em] uppercase px-7 py-3 transition-colors sharp-edge"
                >
                  Explore {activeTab.linkText}
                </Link>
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

      {/* 5. FIXED-WINDOW BEACH PANORAMA (Desktop) */}
      <section
        aria-label="Kanditheemu beach panorama"
        className="hidden md:block relative w-full h-[480px] overflow-hidden"
        style={{ clipPath: 'inset(0)' }}
      >
        <img
          src="/images/hero-beach-sign.jpg"
          alt="Sunlit beach and turquoise waters of Sh. Kanditheemu"
          className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      </section>

      {/* 6. GUEST VOICES (4.9 ★ Google Maps Social Proof Band on Deep Atoll Lagoon #2C4C4E) */}
      <section className="bg-[#2C4C4E] text-[#F6F3EC] py-16 md:py-24 px-6">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#B8864B]">
                4.9 / 5.0 Across Google Reviews
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-[40px]">
                What Our Guests Say
              </h2>
            </div>
            <Link
              to="/about-us"
              className="font-ui text-xs tracking-[0.14em] uppercase text-[#F6F3EC]/85 border-b border-[#F6F3EC]/40 pb-1 self-start md:self-auto hover:text-[#B8864B]"
            >
              About Us &amp; Reviews &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((rev) => (
              <div
                key={rev.author}
                className="bg-[#213a3c] p-7 border border-[#F6F3EC]/12 sharp-edge flex flex-col justify-between"
              >
                <div>
                  <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#B8864B]">
                    {'★'.repeat(rev.rating)} &bull; {rev.tripType}
                  </p>
                  <blockquote className="mt-4 font-serif-editorial italic text-xl leading-relaxed text-[#F6F3EC]/95">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>
                </div>
                <p className="mt-6 font-ui text-xs tracking-[0.12em] uppercase text-[#F6F3EC]/70">
                  &mdash; {rev.author} ({rev.date})
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EXCURSIONS & ISLAND DISCOVERY CAROUSEL (#E5DFD3 Warm Limestone) */}
      <section className="bg-[#E5DFD3] text-[#252320] py-16 md:py-24 px-6">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#6E2B2B] font-semibold">
              Shaviyani Atoll Adventures
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-[40px]">
              Excursions &amp; Island Discovery
            </h2>
          </div>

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
                    <div className="aspect-square overflow-hidden bg-[#2C4C4E]/10 sharp-edge">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover photo-zoom"
                      />
                    </div>
                    <div className="pt-3.5">
                      <p className="font-ui text-[11px] tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold">
                        {item.tag}
                      </p>
                      <h3 className="mt-1 font-display text-xl text-[#252320]">
                        {item.title}
                      </h3>
                      <p className="font-serif-editorial text-lg text-[#252320]/80">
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
                className="absolute left-0 top-[40vw] -translate-y-1/2 z-10 w-11 h-11 bg-[#2C4C4E]/65 hover:bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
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
                className="absolute right-0 top-[40vw] -translate-y-1/2 z-10 w-11 h-11 bg-[#2C4C4E]/65 hover:bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowRight className="w-5 h-5 stroke-[1.4]" />
              </button>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <Link
                to="/experiences"
                className="bg-[#6E2B2B] hover:bg-[#582020] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-7 py-3.5 transition-colors sharp-edge"
              >
                All Excursions
              </Link>
              <Link
                to="/things-to-do"
                className="border border-[#252320] text-[#252320] font-ui text-xs tracking-[0.12em] uppercase px-6 py-3.5 sharp-edge"
              >
                Things To Do
              </Link>
            </div>
          </div>

          {/* Desktop 4-Column Carousel */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="grid grid-cols-4 gap-6">
                {visibleExcursions.map((item) => (
                  <Link key={item.id} to={item.to} className="group block sharp-edge">
                    <div className="aspect-square overflow-hidden bg-[#2C4C4E]/10 sharp-edge">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover photo-zoom"
                      />
                    </div>
                    <div className="pt-3.5">
                      <p className="font-ui text-[11px] tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold">
                        {item.tag}
                      </p>
                      <h3 className="mt-1 font-display text-xl text-[#252320] group-hover:underline underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="font-serif-editorial text-lg text-[#252320]/80">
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
                className="absolute left-0 top-[150px] -translate-y-1/2 z-10 w-12 h-12 bg-[#2C4C4E]/65 hover:bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5 stroke-[1.4]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setExcursionOffset((prev) => (prev + 1) % EXCURSIONS.length)
                }
                aria-label="Next Excursion"
                className="absolute right-0 top-[150px] -translate-y-1/2 z-10 w-12 h-12 bg-[#2C4C4E]/65 hover:bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center transition-colors sharp-edge cursor-pointer"
              >
                <ArrowRight className="w-5 h-5 stroke-[1.4]" />
              </button>
            </div>

            <div className="mt-10 flex justify-center gap-4">
              <Link
                to="/experiences"
                className="bg-[#6E2B2B] hover:bg-[#582020] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.14em] uppercase px-10 py-3.5 transition-colors sharp-edge"
              >
                Explore All Excursions
              </Link>
              <Link
                to="/things-to-do"
                className="border border-[#252320] hover:bg-[#252320] hover:text-[#F6F3EC] text-[#252320] font-ui text-xs font-medium tracking-[0.14em] uppercase px-10 py-3.5 transition-colors sharp-edge"
              >
                Things To Do on Kanditheemu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
