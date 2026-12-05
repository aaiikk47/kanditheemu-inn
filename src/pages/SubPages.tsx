import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { EXCURSIONS, REVIEWS, SITE_INFO } from '../data/siteData';
import { Reveal } from '../components/Reveal';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6321274833945!2d72.91174727601638!3d6.441263393550107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b6c930048113643%3A0xfb75f13761231820!2sKandithmeemu%20inn!5e0!3m2!1sen!2smv!4v1795807185231!5m2!1sen!2smv';

function LocationMapEmbed({ heightClass = 'h-[360px] md:h-[450px]' }: { heightClass?: string }) {
  return (
    <div className={`w-full ${heightClass} overflow-hidden border border-[#252320]/20 bg-[#E5DFD3] sharp-edge`}>
      <iframe
        title="Kanditheemu Inn Location Map"
        src={MAP_EMBED_URL}
        className="w-full h-full border-0 filter sepia-[22%] saturate-[75%] contrast-[96%] brightness-[98%]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

function SubPageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="bg-[#2C4C4E] text-[#F6F3EC] py-16 md:py-24 px-6 text-center">
      <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#B8864B]">
        {eyebrow}
      </p>
      <h1 className="mt-3 font-display text-3xl md:text-5xl font-normal">{title}</h1>
      <p className="mt-4 max-w-2xl mx-auto font-serif-editorial text-xl text-[#F6F3EC]/90">
        {subtitle}
      </p>
    </section>
  );
}

/* 1. FOOD & DRINKS (/dining) */
export function DiningPage() {
  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <SubPageHero
        eyebrow="Island Kitchen & Coffee"
        title="Food & Drinks"
        subtitle="Complimentary breakfast, free coffee and tea, and varied home-cooked Maldivian & international dishes."
      />
      <section className="max-w-[1160px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <Reveal className="space-y-5 font-serif-editorial text-xl leading-relaxed">
          <h2 className="font-display text-3xl">A Little Cup of Comfort</h2>
          <p>
            Every stay starts with a refreshing welcome drink on arrival and a
            complimentary daily breakfast—American, Asian, or continental options
            prepared fresh each morning.
          </p>
          <p>
            Guests frequently highlight our varied daily meals, noting that every day
            brings something new and exquisite to the table. Coffee and tea are always
            complimentary in our timber living lounge.
          </p>
          <p className="italic text-[#2C4C4E]">
            In accordance with Maldives local island regulations, Kanditheemu Inn is
            alcohol-free and serves fresh tropical juices, espresso, and teas.
          </p>
          <Link
            to="/book-online"
            className="inline-block bg-[#6E2B2B] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-7 py-3.5 sharp-edge"
          >
            Inquire on Dining
          </Link>
        </Reveal>
        <div className="aspect-[4/5] overflow-hidden sharp-edge">
          <img
            src="/images/exp-drink.jpg"
            alt="Fresh coffee served on wooden table at Kanditheemu Inn"
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}

/* 2. CURATED ESCAPES (/packages — includes Holiday Packages + Group Bookings) */
export function PackagesPage() {
  const [groupSent, setGroupSent] = useState(false);

  const packages = [
    {
      title: 'December School Holiday Escape',
      price: 'Custom Family Rates',
      image: '/images/hero-bicycle.jpg',
      desc: 'Twin or Double soundproofed rooms with complimentary daily breakfast, free coffee & tea, and special guest pricing on snorkeling, jetski, and dolphin cruises.',
    },
    {
      title: 'Full-House Family & Friends Retreat',
      price: '4 Rooms / 8 Beds',
      image: '/images/room-living.jpg',
      desc: 'Reserve the entire guesthouse for private use of the living lounge and palm-shaded courtyard, with coordinated Funadhoo airport speedboat transfers.',
    },
    {
      title: 'Bolikattafulhi Surf & Reef Week',
      price: 'Peak Swell May–Oct',
      image: '/images/exp-fun.jpg',
      desc: 'Built for surfers and ocean lovers chasing Kanditheemu’s rare uncrowded beach-break wave alongside guided reef snorkeling.',
    },
    {
      title: 'Quiet Island Reset',
      price: 'From MVR 755 / night',
      image: '/images/room-double.jpg',
      desc: 'Slow mornings with espresso in the courtyard, quiet afternoons in our soundproofed rooms, and evening strolls along Thela Park mangrove boardwalk.',
    },
  ];

  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <SubPageHero
        eyebrow="Packages & Group Stays"
        title="Curated Escapes"
        subtitle="Seasonal stays, full-house family bookings (up to 8 guests), and Shaviyani Atoll excursion packages."
      />

      <section className="py-16 px-6 max-w-[1260px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {packages.map((pkg) => (
          <Reveal
            key={pkg.title}
            className="bg-[#E5DFD3] sharp-edge overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold">
                  {pkg.price}
                </p>
                <h2 className="mt-2 font-display text-2xl">{pkg.title}</h2>
                <p className="mt-3 font-serif-editorial text-lg leading-relaxed">
                  {pkg.desc}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/book-online"
                  className="bg-[#6E2B2B] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-6 py-2.5 sharp-edge"
                >
                  Book Package
                </Link>
                <Link
                  to="/contact-us"
                  className="border border-[#252320] text-[#252320] font-ui text-xs tracking-[0.12em] uppercase px-6 py-2.5 sharp-edge"
                >
                  Inquire
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Group Bookings Section merged into Curated Escapes */}
      <section className="max-w-[960px] mx-auto px-6 pb-20 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#E5DFD3] p-8 sharp-edge">
          <div className="aspect-[4/3] overflow-hidden sharp-edge">
            <img
              src="/images/room-living.jpg"
              alt="Shared timber living lounge"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4 font-serif-editorial text-lg leading-relaxed">
            <p className="font-ui text-xs tracking-[0.16em] uppercase text-[#6E2B2B] font-semibold">
              Up to 8 Guests &bull; 4 Rooms
            </p>
            <h2 className="font-display text-2xl">Group &amp; Full-House Bookings</h2>
            <p>
              Booking 2+ rooms or the entire guesthouse gives your family or surf group
              private enjoyment of the living lounge, palm courtyard, and coordinated
              Funadhoo speedboat transfers.
            </p>
          </div>
        </div>

        <div className="bg-[#E5DFD3] p-8 md:p-12 sharp-edge">
          <h2 className="font-display text-2xl text-center">Group Inquiry Form</h2>
          {groupSent ? (
            <p className="mt-6 text-center font-serif-editorial text-xl">
              Thank you! Our team will respond with a tailored group quote. You can also
              WhatsApp us on {SITE_INFO.phonePrimary}.
            </p>
          ) : (
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                setGroupSent(true);
              }}
              className="mt-8 space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  required
                  placeholder="Lead booker name *"
                  className="bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                />
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  className="bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <input
                  placeholder="Phone / WhatsApp"
                  className="bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                />
                <input
                  type="date"
                  className="bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                />
                <input
                  placeholder="Number of guests (max 8)"
                  className="bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Excursion & transfer notes"
                className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
              />
              <button
                type="submit"
                className="w-full bg-[#6E2B2B] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase py-3.5 sharp-edge cursor-pointer"
              >
                Request Group Quote
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

/* 3. EXPERIENCES (/experiences) */
export function ExperiencesPage() {
  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <SubPageHero
        eyebrow="Shaviyani Atoll"
        title="Experiences"
        subtitle="Snorkeling trips, sunset dolphin cruises, night fishing, diving, and special guest rates on watersports."
      />
      <section className="max-w-[1260px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {EXCURSIONS.map((item) => (
          <Reveal
            key={item.id}
            className="group grid grid-cols-1 sm:grid-cols-2 bg-[#E5DFD3] sharp-edge overflow-hidden"
          >
            <div className="aspect-square sm:aspect-auto overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover photo-zoom"
              />
            </div>
            <div className="p-7 flex flex-col justify-center">
              <p className="font-ui text-[11px] tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold">
                {item.tag}
              </p>
              <h2 className="mt-2 font-display text-2xl">{item.title}</h2>
              <p className="mt-2 font-serif-editorial text-lg text-[#252320]/85">
                {item.subtitle}. Arranged directly through reception.
              </p>
              <Link
                to="/book-online"
                className="mt-5 self-start bg-[#2C4C4E] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-5 py-2.5 sharp-edge"
              >
                Book Excursion
              </Link>
            </div>
          </Reveal>
        ))}
      </section>
    </main>
  );
}

/* 4. ABOUT US (/about-us — includes Our Story + 4.9★ Guest Reviews) */
export function AboutUsPage() {
  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 p-8 md:p-16 flex flex-col items-center justify-center text-center bg-[#E5DFD3]">
          <h1 className="font-display text-3xl md:text-5xl font-normal text-[#6E2B2B]">
            Welcome to Kanditheemu Inn
          </h1>
          <p className="mt-5 font-serif-editorial text-xl leading-relaxed max-w-md">
            Registered with the Maldives Ministry of Tourism under{' '}
            <strong>{SITE_INFO.operator}</strong> and established in{' '}
            {SITE_INFO.established}, Kanditheemu Inn is a quiet 4-room sanctuary in
            northern Maldives.
          </p>
        </div>
        <div className="lg:col-span-7 h-[380px] lg:h-[620px] overflow-hidden">
          <img
            src="/images/exterior-night.jpg"
            alt="Kanditheemu Inn exterior at dusk"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="w-full h-[320px] md:h-[460px] overflow-hidden">
        <img
          src="/images/hero-exterior.jpg"
          alt="Kanditheemu Inn walled courtyard"
          className="w-full h-full object-cover"
        />
      </section>

      <section className="py-16 md:py-20 px-6 max-w-3xl mx-auto text-center space-y-5">
        <h2 className="font-display text-3xl md:text-4xl">Our Story &amp; Hospitality</h2>
        <p className="font-serif-editorial text-xl leading-relaxed">
          Built around genuine local-island warmth, our guesthouse pairs acoustic
          soundproofing and timber interiors with personal hosting in both English and
          Japanese. From a refreshing welcome drink to discounted island watersports and
          home-cooked daily meals, every stay is personal.
        </p>
      </section>

      {/* Guest Reviews merged into About Us */}
      <section className="bg-[#2C4C4E] text-[#F6F3EC] py-16 md:py-20 px-6">
        <div className="max-w-[1060px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#B8864B]">
              Google Maps &middot; 4.9 / 5.0 Rating
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-normal">
              Guest Reviews
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((rev) => (
              <Reveal
                key={rev.author}
                className="bg-[#F6F3EC] text-[#252320] p-8 sharp-edge"
              >
                <p className="font-ui text-xs tracking-[0.12em] uppercase text-[#6E2B2B] font-semibold">
                  {'★'.repeat(rev.rating)} &bull; {rev.tripType}
                </p>
                <blockquote className="mt-4 font-serif-editorial italic text-xl leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
                <p className="mt-5 font-ui text-xs tracking-[0.1em] uppercase text-[#252320]/70">
                  &mdash; {rev.author} ({rev.date})
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* 5. SEE & DO (/things-to-do — includes Island Attractions + Getting Here & Map) */
export function ThingsToDoPage() {
  const spots = [
    {
      title: 'Bolikattafulhi Surf Point',
      image: '/images/exp-fun.jpg',
      desc: 'One of only two rare beach-break surf points in the Maldives—uncrowded, intermediate-friendly, with peak swell May to October.',
    },
    {
      title: 'Thela Park Mangroves',
      image: '/images/exp-mangrove.jpg',
      desc: 'Wander along the tranquil wooden boardwalk winding through Kanditheemu’s lush tropical mangrove forest.',
    },
    {
      title: 'Beach & Bodu Fasgandu',
      image: '/images/hero-beach-sign.jpg',
      desc: 'Swim and sunbathe on crystal-clear turquoise shallows just minutes from the guesthouse.',
    },
    {
      title: 'Kudadhoo Adjacent Islet',
      image: '/images/exp-island-1.jpg',
      desc: 'Walk across to the neighbouring islet of Kudadhoo at low tide for quiet sandbank views.',
    },
    {
      title: 'Kandisaaru Heritage',
      image: '/images/reception-plaque.jpg',
      desc: 'Discover Kanditheemu’s cultural history as the island where the oldest known Thaana script was found.',
    },
    {
      title: 'Reef Snorkeling & Diving',
      image: '/images/exp-snorkeling.jpg',
      desc: 'Explore vibrant Shaviyani Atoll coral gardens with local dive operators and discounted guest trips.',
    },
  ];

  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <SubPageHero
        eyebrow="Explore Sh. Kanditheemu"
        title="See & Do"
        subtitle="Rare beach-break surf, mangrove boardwalks, ancient Thaana heritage, turquoise beaches, and how to get here."
      />
      <section className="max-w-[1260px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {spots.map((spot) => (
          <Reveal
            key={spot.title}
            className="bg-[#E5DFD3] sharp-edge overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={spot.image}
                alt={spot.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl">{spot.title}</h2>
                <p className="mt-3 font-serif-editorial text-lg leading-relaxed text-[#252320]/85">
                  {spot.desc}
                </p>
              </div>
              <Link
                to="/experiences"
                className="mt-5 inline-block font-ui text-xs tracking-[0.12em] uppercase text-[#6E2B2B] underline underline-offset-4"
              >
                Explore Excursions &rarr;
              </Link>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Getting Here & Location Map merged into See & Do */}
      <section className="max-w-[1060px] mx-auto px-6 pb-20">
        <div className="bg-[#E5DFD3] p-8 md:p-14 sharp-edge space-y-10">
          <div className="text-center max-w-xl mx-auto">
            <p className="font-ui text-xs tracking-[0.16em] uppercase text-[#6E2B2B] font-semibold">
              Transfers &amp; Arrival
            </p>
            <h2 className="mt-2 font-display text-3xl">Getting to Sh. Kanditheemu</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-[#252320]/15 pb-8">
            <div className="md:col-span-4">
              <h3 className="font-display text-2xl">Domestic Flight</h3>
            </div>
            <div className="md:col-span-8 font-serif-editorial text-xl leading-relaxed">
              Fly from Malé (MLE) to <strong>Funadhoo Airport</strong> (Shaviyani Atoll)
              or nearby <strong>Kulhudhuffushi Airport</strong>. Our team coordinates
              flight timings with your room reservation.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-[#252320]/15 pb-8">
            <div className="md:col-span-4">
              <h3 className="font-display text-2xl">Speedboat Transfer</h3>
            </div>
            <div className="md:col-span-8 font-serif-editorial text-xl leading-relaxed">
              From the regional airport, a scenic speedboat transfer brings you directly
              to Sh. Kanditheemu harbour, where we greet you and escort you ~200m to the
              guesthouse.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4">
              <h3 className="font-display text-2xl">Island Location</h3>
            </div>
            <div className="md:col-span-8 font-serif-editorial text-xl leading-relaxed space-y-4">
              <p>
                Kanditheemu Inn sits roughly 200 metres from the island centre. Always
                use our verified Google Maps pin below—some external booking sites
                misplace the island.
              </p>
              <LocationMapEmbed heightClass="h-[320px] md:h-[400px]" />
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-[#2C4C4E] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-7 py-3 sharp-edge"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* 6. HOUSE RULES (/house-rules) */
export function HouseRulesPage() {
  return (
    <main className="bg-[#F6F3EC] text-[#252320] py-16 md:py-24 px-6">
      <div className="max-w-[900px] mx-auto space-y-8">
        <h1 className="font-display text-3xl md:text-5xl text-center">
          House Rules &amp; Island Customs
        </h1>
        <div className="bg-[#E5DFD3] p-8 md:p-10 sharp-edge space-y-4 font-serif-editorial text-xl leading-relaxed">
          <h2 className="font-display text-2xl">Local Island Etiquette</h2>
          <p>
            &bull; Modest dress (shoulders and knees covered) is requested in village
            streets; swimwear is welcomed at Kanditheemu&rsquo;s designated beach zone.
          </p>
          <p>&bull; As an inhabited local island, alcohol is prohibited.</p>
          <p>&bull; Pets are not permitted on the property.</p>
        </div>
        <div className="bg-[#E5DFD3] p-8 md:p-10 sharp-edge space-y-4 font-serif-editorial text-xl leading-relaxed">
          <h2 className="font-display text-2xl">Maldives Tourism Taxes</h2>
          <p>
            &bull; Stays are subject to 17% T-GST, 10% service charge, and USD 6 per
            person, per night Green Tax (children under 2 exempt) where applicable.
          </p>
        </div>
      </div>
    </main>
  );
}

/* 7. BOOK STAY (/book-online) */
export function BookOnlinePage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-[#F6F3EC] text-[#252320] py-14 md:py-20 px-6">
      <div className="max-w-[820px] mx-auto">
        <div className="text-center mb-10">
          <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#6E2B2B] font-semibold">
            Direct Reservations
          </p>
          <h1 className="mt-2 font-display text-3xl md:text-5xl">Book Stay</h1>
          <p className="mt-3 font-serif-editorial text-xl">
            Twin Bed Room from MVR 755 &middot; Double / Queen Room from MVR 831 &middot;
            Breakfast &amp; Wi-Fi Included
          </p>
        </div>

        <div className="bg-[#E5DFD3] p-8 md:p-12 sharp-edge">
          {sent ? (
            <div className="text-center space-y-4 py-8">
              <h2 className="font-display text-2xl">Inquiry Received</h2>
              <p className="font-serif-editorial text-xl">
                For fastest confirmation, call or WhatsApp{' '}
                <a href="tel:+9609395777" className="underline">
                  {SITE_INFO.phonePrimary}
                </a>{' '}
                or email{' '}
                <a href={`mailto:${SITE_INFO.email}`} className="underline">
                  {SITE_INFO.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-ui text-xs uppercase tracking-[0.08em] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-ui text-xs uppercase tracking-[0.08em] mb-1.5">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block font-ui text-xs uppercase tracking-[0.08em] mb-1.5">
                    Check-In *
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-ui text-xs uppercase tracking-[0.08em] mb-1.5">
                    Check-Out *
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-ui text-xs uppercase tracking-[0.08em] mb-1.5">
                    Room Type
                  </label>
                  <select className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge">
                    <option>Twin Bed Room (MVR 755)</option>
                    <option>Double / Queen Room (MVR 831)</option>
                    <option>Full House (4 Rooms)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-ui text-xs uppercase tracking-[0.08em] mb-1.5">
                  Excursions / Transfer Notes
                </label>
                <textarea
                  rows={4}
                  placeholder="Let us know if you need Funadhoo / Kulhudhuffushi speedboat transfer, snorkeling, or diving."
                  className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm sharp-edge"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#6E2B2B] hover:bg-[#582020] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.14em] uppercase py-4 transition-colors sharp-edge cursor-pointer"
              >
                Request Direct Booking
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

/* 8. CONTACT US (/contact-us) */
export function ContactUsPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <SubPageHero
        eyebrow="24/7 Guest Support"
        title="Contact Us"
        subtitle="Reach our team in English or Japanese for room bookings, island transfers, and excursions."
      />

      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="min-h-[380px] lg:min-h-[700px] overflow-hidden">
          <img
            src="/images/exterior-gate.jpg"
            alt="Kanditheemu Inn entrance gate"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-[#E5DFD3] p-8 md:p-14 flex flex-col items-center justify-center">
          <h2 className="font-display text-3xl mb-6">Send Us a Message</h2>

          <div className="w-full max-w-md bg-[#F6F3EC] p-6 md:p-8 sharp-edge">
            {sent ? (
              <p className="font-serif-editorial text-xl text-center py-6">
                Thank you for your message! Our team will respond shortly.
              </p>
            ) : (
              <form
                onSubmit={(e: FormEvent) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="First Name *"
                    className="w-full bg-white border border-[#252320]/30 px-3 py-2 font-ui text-sm sharp-edge"
                  />
                  <input
                    placeholder="Last Name"
                    className="w-full bg-white border border-[#252320]/30 px-3 py-2 font-ui text-sm sharp-edge"
                  />
                </div>
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  className="w-full bg-white border border-[#252320]/30 px-3 py-2 font-ui text-sm sharp-edge"
                />
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full bg-white border border-[#252320]/30 px-3 py-2 font-ui text-sm sharp-edge"
                />
                <button
                  type="submit"
                  className="w-full bg-[#6E2B2B] text-[#F6F3EC] font-ui text-xs tracking-[0.14em] uppercase py-3 sharp-edge cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="mt-8 text-center space-y-2 font-serif-editorial text-lg">
            <p>
              <strong>Find us:</strong> {SITE_INFO.address}
            </p>
            <p>
              <strong>Email us:</strong>{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="underline">
                {SITE_INFO.email}
              </a>
            </p>
            <p>
              <strong>Call / WhatsApp:</strong> {SITE_INFO.phonePrimary} /{' '}
              {SITE_INFO.phoneSecondary}
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Kanditheemu Inn Map" className="w-full">
        <LocationMapEmbed heightClass="h-[380px] md:h-[460px]" />
      </section>
    </main>
  );
}
