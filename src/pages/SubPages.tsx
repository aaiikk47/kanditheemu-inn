import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { EXCURSIONS, REVIEWS, SITE_INFO } from '../data/siteData';
import { Reveal } from '../components/Reveal';

/* /dining — matches /cartshedbar -> /the-cart-shed */
export function DiningPage() {
  return (
    <main className="bg-[#F7F6EF] text-[#423D2B]">
      {/* Full-bleed dark twilight hero */}
      <section className="relative w-full h-[520px] md:h-[640px] flex items-center justify-center text-center px-6 overflow-hidden bg-[#2b291f]">
        <img
          src="/images/exterior-night.jpg"
          alt="Evening ambiance at Kanditheemu Inn"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="relative z-10 max-w-2xl mx-auto text-[#F7F6EF]">
          <p className="font-display text-xs md:text-sm tracking-[0.2em] uppercase">
            ISLAND KITCHEN &amp; LOUNGE
          </p>
          <h1 className="mt-3 font-serif-editorial text-4xl md:text-6xl font-normal">
            Dine <em className="italic">better</em> on the island
          </h1>
          <p className="mt-4 font-serif-editorial text-lg md:text-xl text-[#F7F6EF]/90">
            Complimentary daily breakfast, free coffee &amp; tea, and varied home-cooked
            Maldivian &amp; international meals.
          </p>
          <Link
            to="/book-online"
            className="mt-7 inline-block w-52 bg-[#C49B54] hover:bg-[#b28943] text-[#F7F6EF] font-display text-sm tracking-[0.06em] py-3 transition-colors sharp-edge"
          >
            Book now
          </Link>
        </div>
      </section>

      {/* 3-Portrait-Strip + Intro Split on Cream */}
      <section className="py-16 md:py-24 px-6 max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { img: '/images/exp-drink.jpg', label: 'Coffee Lounge' },
              { img: '/images/room-living.jpg', label: 'Living Dining' },
              { img: '/images/place-to-be.jpg', label: 'Courtyard' },
            ].map((strip) => (
              <div key={strip.label}>
                <div className="aspect-[1/2] overflow-hidden sharp-edge">
                  <img
                    src={strip.img}
                    alt={strip.label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-2 font-serif-editorial italic text-xs md:text-sm text-center">
                  {strip.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="lg:col-span-6 space-y-5">
          <h2 className="font-serif-editorial text-3xl md:text-4xl font-normal">
            Serving good times, morning to night
          </h2>
          <p className="font-serif-editorial text-lg leading-relaxed">
            Every stay at Kanditheemu Inn begins with a refreshing welcome drink and a
            complimentary breakfast—choose from Maldivian, Asian, or continental plates.
          </p>
          <p className="font-serif-editorial text-lg leading-relaxed">
            Guests consistently praise our varied daily dishes, noting that every day
            brings something different and exquisite. Fresh coffee and tea are always
            complimentary in our timber lounge.
          </p>
          <Link
            to="/book-online"
            className="inline-block w-52 text-center bg-[#C49B54] hover:bg-[#b28943] text-[#F7F6EF] font-display text-sm tracking-[0.06em] py-3 transition-colors sharp-edge"
          >
            Inquire on Dining
          </Link>
        </Reveal>
      </section>

      {/* Dark Olive Split: Photo Left + Overlapping Cream Card Right */}
      <section className="bg-[#55533E] py-16 md:py-24 px-6">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden sharp-edge">
            <img
              src="/images/room-courtyard.jpg"
              alt="Outdoor woven seating at Kanditheemu Inn"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 bg-[#F7F6EF] p-8 md:p-12 lg:-ml-16 relative z-10 sharp-edge space-y-4">
            <p className="font-display text-xs tracking-[0.16em] uppercase text-[#6A695C]">
              OUR ISLAND KITCHEN
            </p>
            <h2 className="font-serif-editorial text-3xl font-normal">
              Hospitality <em className="italic">baked in</em>
            </h2>
            <p className="font-serif-editorial text-lg leading-relaxed">
              Whether you prefer dining in the breezy courtyard, the timber living
              lounge, or quiet room service, meals are prepared fresh daily—with an
              alcohol-free menu of tropical juices, espresso, and teas.
            </p>
            <Link
              to="/book-online"
              className="inline-block bg-[#C49B54] text-[#F7F6EF] font-display text-sm px-8 py-3 sharp-edge"
            >
              Book now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* /experiences — matches /onsite-experiences ("Playtime anyone?" 2x2 sand cards) */
export function ExperiencesPage() {
  return (
    <main className="bg-[#F7F6EF] text-[#423D2B]">
      {/* Hero with Centered Cream Box */}
      <section className="relative w-full h-[460px] md:h-[560px] flex items-center justify-center px-6 overflow-hidden">
        <img
          src="/images/exp-fun.jpg"
          alt="Island watersports on Sh. Kanditheemu"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 bg-[#F7F6EF] max-w-[595px] w-full px-8 py-10 md:px-12 md:py-14 text-center sharp-edge">
          <h1 className="font-display text-3xl md:text-[40px] font-normal">
            Island Experiences
          </h1>
          <p className="mt-4 font-serif-editorial text-lg leading-relaxed">
            From uncrowded coral reef snorkeling and sunset dolphin cruises to night
            fishing and special guest rates on watersports.
          </p>
        </div>
      </section>

      {/* Playtime anyone? 2x2 Horizontal Split Cards on Warm Sand (#C7B58C) */}
      <section className="py-16 md:py-24 px-6 max-w-[1320px] mx-auto">
        <h2 className="font-display text-3xl md:text-[40px] font-normal text-center mb-12">
          Playtime anyone?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EXCURSIONS.slice(0, 4).map((item) => (
            <Reveal
              key={item.id}
              className="group grid grid-cols-1 sm:grid-cols-2 bg-[#C7B58C] sharp-edge overflow-hidden min-h-[340px]"
            >
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover photo-zoom"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="font-display text-2xl font-normal">{item.title}</h3>
                <p className="mt-3 font-serif-editorial text-lg leading-relaxed text-[#423D2B]/90">
                  {item.subtitle}. {item.tag}—bookable directly through our reception.
                </p>
                <div className="mt-6">
                  <Link
                    to="/book-online"
                    className="inline-block bg-[#6E6C5B] hover:bg-[#55533E] text-[#F7F6EF] font-serif-editorial text-base px-6 py-2.5 transition-colors sharp-edge"
                  >
                    Discover More
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

/* /group-bookings — matches /group-bookings ("GATHER -> Learn More") */
export function GroupBookingsPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-[#55533E] text-[#423D2B]">
      {/* Hero with Translucent Cream Overlay Card */}
      <section className="relative w-full h-[460px] md:h-[540px] flex items-center justify-center px-6 overflow-hidden">
        <img
          src="/images/room-living.jpg"
          alt="Group gathering lounge at Kanditheemu Inn"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 bg-[#F7F6EF]/92 max-w-[540px] w-full px-8 py-10 text-center sharp-edge">
          <div className="border-t border-b border-[#423D2B]/35 py-4">
            <h1 className="font-display text-3xl md:text-[40px] font-normal">
              Group Bookings
            </h1>
          </div>
          <p className="mt-4 font-serif-editorial italic text-xl">
            For a truly special island stay
          </p>
        </div>
      </section>

      {/* 3 Alternating 50/50 Split Rows (980px centered container) */}
      <section className="py-16 px-0 sm:px-6">
        <div className="max-w-[980px] mx-auto">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/4] md:min-h-[460px] overflow-hidden sharp-edge">
              <img
                src="/images/hero-bicycle.jpg"
                alt="Courtyard and bicycles"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#F7F6EF] p-8 md:p-12 flex flex-col items-center justify-center text-center">
              <p className="font-serif-editorial text-lg leading-relaxed">
                From family reunions to surf trips with friends, we can help plan your
                entire Sh. Kanditheemu getaway—or simply give you a quiet private base
                to reconnect.
              </p>
              <a
                href="#group-form"
                className="mt-6 inline-block border border-[#423D2B] text-[#423D2B] hover:bg-[#423D2B] hover:text-[#F7F6EF] font-serif-editorial text-base px-6 py-2.5 transition-colors sharp-edge"
              >
                Make Group Booking
              </a>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="bg-[#F7F6EF] p-8 md:p-12 flex flex-col items-center justify-center text-center order-2 md:order-1">
              <p className="font-serif-editorial text-lg leading-relaxed">
                With 4 soundproofed rooms (8 beds total), booking 2+ rooms or the full
                house gives your group private enjoyment of the living lounge, courtyard,
                and coordinated excursions—snorkeling, night fishing, and dolphin cruises.
              </p>
            </div>
            <div className="aspect-[4/4] md:min-h-[400px] overflow-hidden sharp-edge order-1 md:order-2">
              <img
                src="/images/room-twin.jpg"
                alt="Twin Bed Room"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-[4/4] md:min-h-[440px] overflow-hidden sharp-edge">
              <img
                src="/images/place-to-be.jpg"
                alt="Courtyard walkway"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#F7F6EF] p-8 md:p-12 flex flex-col items-center justify-center text-center">
              <p className="font-serif-editorial text-lg leading-relaxed">
                Group bookings must be pre-arranged directly with our team so we can
                coordinate domestic flights to Funadhoo or Kulhudhuffushi and speedboat
                transfers together.
              </p>
              <a
                href="#group-form"
                className="mt-6 inline-block border border-[#423D2B] text-[#423D2B] hover:bg-[#423D2B] hover:text-[#F7F6EF] font-serif-editorial text-base px-6 py-2.5 transition-colors sharp-edge"
              >
                Make Group Booking
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Group Booking Form */}
      <section id="group-form" className="pb-20 px-6">
        <div className="max-w-[780px] mx-auto bg-[#F7F6EF] p-8 md:p-12 sharp-edge">
          <h2 className="font-display text-2xl md:text-3xl font-normal text-center">
            Group Booking Form
          </h2>
          {sent ? (
            <p className="mt-6 text-center font-serif-editorial text-xl">
              Thank you! Our team will reply with a tailored group quote. You can also
              WhatsApp us on {SITE_INFO.phonePrimary}.
            </p>
          ) : (
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-8 space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  required
                  placeholder="Name of lead booker *"
                  className="border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                />
                <input
                  required
                  type="email"
                  placeholder="Email *"
                  className="border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <input
                  placeholder="Phone / WhatsApp"
                  className="border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                />
                <input
                  type="date"
                  className="border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                />
                <input
                  placeholder="Number of guests (max 8)"
                  className="border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Occasion & excursion preferences"
                className="w-full border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
              />
              <button
                type="submit"
                className="w-full bg-[#55533E] text-[#F7F6EF] font-display text-sm uppercase tracking-[0.08em] py-3.5 sharp-edge cursor-pointer"
              >
                Request a Quote
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

/* /packages — matches /packages ("CELEBRATE -> Read More") */
export function PackagesPage() {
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
    <main className="bg-[#F7F6EF] text-[#423D2B]">
      {/* Hero with Semi-Translucent Cream Card */}
      <section className="relative w-full h-[460px] md:h-[580px] flex items-center justify-center px-6 overflow-hidden">
        <img
          src="/images/room-double.jpg"
          alt="Kanditheemu Inn packages"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 bg-[#F7F6EF]/92 max-w-[595px] w-full px-8 py-10 md:px-12 md:py-14 text-center sharp-edge">
          <h1 className="font-display text-3xl md:text-[40px] font-normal">
            Exclusive &lsquo;all-in&rsquo; Packages
          </h1>
          <p className="mt-4 font-serif-editorial text-lg leading-relaxed">
            Seasonal island stays pairing quiet accommodation, daily breakfast, and
            curated Shaviyani Atoll excursions.
          </p>
        </div>
      </section>

      {/* 2-Column Grid of Tall Vertical Cards (#D6D4CA body below 4:3 photo) */}
      <section className="py-16 md:py-24 px-6 max-w-[1260px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {packages.map((pkg) => (
          <Reveal
            key={pkg.title}
            className="bg-[#D6D4CA] sharp-edge overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-10 text-center flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-normal">{pkg.title}</h2>
                <p className="mt-2 font-serif-editorial italic text-lg">{pkg.price}</p>
                <p className="mt-4 font-serif-editorial text-lg leading-relaxed">
                  {pkg.desc}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link
                  to="/book-online"
                  className="bg-[#55533E] text-[#F7F6EF] font-serif-editorial text-base px-6 py-2.5 sharp-edge"
                >
                  Book Package
                </Link>
                <Link
                  to="/contact-us"
                  className="border border-[#423D2B] text-[#423D2B] font-serif-editorial text-base px-6 py-2.5 sharp-edge"
                >
                  Email Us
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </main>
  );
}

/* /things-to-do — matches /things-to-do ("EXPLORE -> Read More") */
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
      desc: 'Explore vibrant Shaviyani Atoll coral gardens with local dive operators and complimentary or discounted guest trips.',
    },
  ];

  return (
    <main className="bg-[#55533E] text-[#CCB991] py-14 md:py-20 px-6">
      <div className="max-w-[1060px] mx-auto">
        {/* Header with Flanking Gold Hairlines */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-6">
            <span className="hidden sm:block h-[1px] flex-1 bg-[#CCB991]/50" />
            <h1 className="font-serif-editorial text-3xl md:text-5xl font-normal">
              Things To Do
            </h1>
            <span className="hidden sm:block h-[1px] flex-1 bg-[#CCB991]/50" />
          </div>
          <p className="mt-4 font-serif-editorial text-lg leading-relaxed text-[#CCB991]/90">
            Explore the rare natural beauty, surf breaks, and cultural heritage of Sh.
            Kanditheemu—all within cycling or walking distance of the inn.
          </p>
        </div>

        {/* 3-Column Vertical Card Grid (#FAF8F1 Cream Cards on Dark Olive) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {spots.map((spot) => (
            <Reveal
              key={spot.title}
              className="bg-[#FAF8F1] text-[#423D2B] sharp-edge overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={spot.image}
                  alt={spot.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif-editorial text-2xl font-normal">
                    {spot.title}
                  </h2>
                  <p className="mt-3 font-serif-editorial text-base leading-relaxed text-[#423D2B]/85">
                    {spot.desc}
                  </p>
                </div>
                <Link
                  to="/experiences"
                  className="mt-5 inline-block font-serif-editorial text-base hover:underline underline-offset-4"
                >
                  Read More &rarr;
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6321274833945!2d72.91174727601638!3d6.441263393550107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b6c930048113643%3A0xfb75f13761231820!2sKandithmeemu%20inn!5e0!3m2!1sen!2smv!4v1795807185231!5m2!1sen!2smv';

function LocationMapEmbed({ heightClass = 'h-[360px] md:h-[450px]' }: { heightClass?: string }) {
  return (
    <div className={`w-full ${heightClass} overflow-hidden border border-[#423D2B]/25 bg-[#D6D4CA] sharp-edge`}>
      <iframe
        title="Kanditheemu Inn Location Map"
        src={MAP_EMBED_URL}
        className="w-full h-full border-0 filter sepia-[24%] saturate-[75%] contrast-[96%] brightness-[98%]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}

/* /getting-here — matches /getting-here on outbuildingsdorset.com */
export function GettingHerePage() {
  return (
    <main className="bg-[#F7F6EF] text-[#423D2B] py-14 md:py-20 px-6">
      <div className="max-w-[1060px] mx-auto">
        <h1 className="font-serif-editorial text-3xl md:text-5xl font-normal">
          Getting Here
        </h1>
        <p className="mt-3 font-serif-editorial text-lg leading-relaxed max-w-2xl">
          Sh. Kanditheemu sits ~195 km north of Malé in Shaviyani Atoll. Here is how to
          reach us smoothly from Velana International Airport (MLE).
        </p>

        {/* Large Warm-Taupe Container (#D6D4CA) */}
        <div className="mt-10 bg-[#D6D4CA] p-8 md:p-14 sharp-edge space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-[#423D2B]/15 pb-8">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-normal">Domestic Flight</h2>
            </div>
            <div className="md:col-span-8 font-serif-editorial text-lg leading-relaxed">
              Fly from Malé (MLE) to <strong>Funadhoo Airport</strong> (Shaviyani Atoll)
              or nearby <strong>Kulhudhuffushi Airport</strong>. Our team coordinates
              flight timings with your room reservation.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-[#423D2B]/15 pb-8">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-normal">Speedboat Transfer</h2>
            </div>
            <div className="md:col-span-8 font-serif-editorial text-lg leading-relaxed">
              From the regional airport, a scenic speedboat transfer brings you directly
              to Sh. Kanditheemu harbour, where we greet you and escort you ~200m to the
              guesthouse.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-normal">Island Location</h2>
            </div>
            <div className="md:col-span-8 font-serif-editorial text-lg leading-relaxed space-y-4">
              <p>
                Kanditheemu Inn is located in the peaceful heart of Sh. Kanditheemu,
                roughly 200 metres from the island centre. Always use our verified
                Google Maps pin below—some external booking sites misplace the island.
              </p>
              <LocationMapEmbed heightClass="h-[320px] md:h-[400px]" />
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-[#55533E] text-[#F7F6EF] font-display text-xs tracking-[0.1em] uppercase px-7 py-3 sharp-edge"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/* /about-us — matches /about-us ("Our Story | Outbuildings") */
export function AboutUsPage() {
  return (
    <main className="bg-[#F7F6EF] text-[#423D2B]">
      {/* Top 2-Col Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 p-8 md:p-16 flex flex-col items-center justify-center text-center">
          <h1 className="font-serif-editorial text-3xl md:text-5xl font-normal text-[#C2944F]">
            Welcome to Kanditheemu Inn
          </h1>
          <p className="mt-5 font-serif-editorial text-lg leading-relaxed max-w-md">
            Registered with the Maldives Ministry of Tourism under{' '}
            <strong>{SITE_INFO.operator}</strong> and established in{' '}
            {SITE_INFO.established}, Kanditheemu Inn is a quiet 4-room sanctuary in
            northern Maldives.
          </p>
          <Link
            to="/reviews"
            className="mt-5 inline-block font-serif-editorial italic text-lg underline underline-offset-4"
          >
            Read our 4.9★ Guest Reviews &rarr;
          </Link>
        </div>
        <div className="lg:col-span-7 h-[380px] lg:h-[620px] overflow-hidden">
          <img
            src="/images/exterior-night.jpg"
            alt="Kanditheemu Inn exterior at dusk"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Full-Width Banner Photo */}
      <section className="w-full h-[320px] md:h-[480px] overflow-hidden">
        <img
          src="/images/hero-exterior.jpg"
          alt="Kanditheemu Inn walled courtyard"
          className="w-full h-full object-cover"
        />
      </section>

      {/* Centered Story Block */}
      <section className="py-16 md:py-24 px-6 max-w-3xl mx-auto text-center space-y-5">
        <h2 className="font-serif-editorial text-3xl md:text-4xl font-normal">
          Our Story &amp; Hospitality
        </h2>
        <p className="font-serif-editorial text-lg leading-relaxed">
          Built around genuine local-island warmth, our guesthouse pairs acoustic
          soundproofing and timber interiors with personal hosting in both English and
          Japanese. From a refreshing welcome drink to discounted island watersports and
          home-cooked daily meals, every stay is personal.
        </p>
      </section>
    </main>
  );
}

export function ReviewsPage() {
  return (
    <main className="bg-[#55533E] text-[#CCB991] py-16 md:py-24 px-6">
      <div className="max-w-[1060px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-display text-xs tracking-[0.16em] uppercase">
            GOOGLE MAPS &middot; 4.9 / 5.0 RATING
          </p>
          <h1 className="mt-3 font-serif-editorial text-4xl md:text-5xl font-normal">
            Guest Reviews
          </h1>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((rev) => (
            <Reveal
              key={rev.author}
              className="bg-[#FAF8F1] text-[#423D2B] p-8 sharp-edge"
            >
              <p className="font-display text-xs tracking-[0.12em] uppercase text-[#C2944F]">
                {'★'.repeat(rev.rating)} &bull; {rev.tripType}
              </p>
              <blockquote className="mt-4 font-serif-editorial italic text-xl leading-relaxed">
                &ldquo;{rev.quote}&rdquo;
              </blockquote>
              <p className="mt-5 font-display text-xs tracking-[0.1em] uppercase text-[#423D2B]/75">
                &mdash; {rev.author} ({rev.date})
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}

export function HouseRulesPage() {
  return (
    <main className="bg-[#F7F6EF] text-[#423D2B] py-16 md:py-24 px-6">
      <div className="max-w-[900px] mx-auto space-y-8">
        <h1 className="font-display text-3xl md:text-5xl font-normal text-center">
          House Rules &amp; Island Customs
        </h1>
        <div className="bg-[#D6D4CA] p-8 md:p-10 sharp-edge space-y-4 font-serif-editorial text-lg leading-relaxed">
          <h2 className="font-display text-xl font-normal">Local Island Etiquette</h2>
          <p>
            &bull; Modest dress (shoulders and knees covered) is requested in village
            streets; swimwear is welcomed at Kanditheemu&rsquo;s designated Bikini Beach.
          </p>
          <p>&bull; As an inhabited local island, alcohol is prohibited.</p>
          <p>&bull; Pets are not permitted on the property.</p>
        </div>
        <div className="bg-[#D6D4CA] p-8 md:p-10 sharp-edge space-y-4 font-serif-editorial text-lg leading-relaxed">
          <h2 className="font-display text-xl font-normal">Maldives Tourism Taxes</h2>
          <p>
            &bull; Stays are subject to 17% T-GST, 10% service charge, and USD 6 per
            person, per night Green Tax (children under 2 exempt) where applicable.
          </p>
        </div>
      </div>
    </main>
  );
}

export function BookOnlinePage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-[#F7F6EF] text-[#423D2B] py-14 md:py-20 px-6">
      <div className="max-w-[820px] mx-auto">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl md:text-[40px] font-normal">
            Book Your Stay
          </h1>
          <p className="mt-3 font-serif-editorial text-lg">
            Twin Bed Room from MVR 755 &middot; Double / Queen Room from MVR 831 &middot;
            Breakfast &amp; Wi-Fi Included
          </p>
        </div>

        <div className="bg-[#D6D4CA] p-8 md:p-12 sharp-edge">
          {sent ? (
            <div className="text-center space-y-4 py-8">
              <h2 className="font-display text-2xl font-normal">Inquiry Received</h2>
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
                  <label className="block font-serif-editorial text-sm mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-[#F7F6EF] border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-serif-editorial text-sm mb-1">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-[#F7F6EF] border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block font-serif-editorial text-sm mb-1">
                    Check-In *
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full bg-[#F7F6EF] border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-serif-editorial text-sm mb-1">
                    Check-Out *
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full bg-[#F7F6EF] border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-serif-editorial text-sm mb-1">
                    Room Type
                  </label>
                  <select className="w-full bg-[#F7F6EF] border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge">
                    <option>Twin Bed Room (MVR 755)</option>
                    <option>Double / Queen Room (MVR 831)</option>
                    <option>Full House (4 Rooms)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-serif-editorial text-sm mb-1">
                  Excursions / Transfer Notes
                </label>
                <textarea
                  rows={4}
                  placeholder="Let us know if you need Funadhoo / Kulhudhuffushi speedboat transfer, snorkeling, or diving."
                  className="w-full bg-[#F7F6EF] border border-[#423D2B]/40 px-3.5 py-2.5 font-serif-editorial sharp-edge"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#C49B54] hover:bg-[#b28943] text-[#F7F6EF] font-display text-sm tracking-[0.1em] uppercase py-4 transition-colors sharp-edge cursor-pointer"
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

/* /contact-us — matches /contact-us on outbuildingsdorset.com */
export function ContactUsPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-[#F7F6EF] text-[#423D2B]">
      {/* Cream Header Banner */}
      <section className="py-12 md:py-16 px-6 text-center">
        <h1 className="font-display text-3xl md:text-[40px] font-normal">
          Contact Us
        </h1>
        <p className="mt-3 font-serif-editorial text-lg max-w-xl mx-auto">
          Questions about your stay? Want to check room availability or transfers?
          Whatever your question, we&rsquo;re happy to hear from you.
        </p>
      </section>

      {/* Full-Bleed 50/50 Split: Photo Left / Warm Sand #C7B58C Panel Right */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="min-h-[380px] lg:min-h-[760px] overflow-hidden">
          <img
            src="/images/exterior-gate.jpg"
            alt="Kanditheemu Inn entrance gate"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-[#C7B58C] p-8 md:p-14 flex flex-col items-center justify-center">
          <h2 className="font-display text-2xl md:text-3xl font-normal mb-6">
            Drop us a line
          </h2>

          <div className="w-full max-w-md bg-[#F7F6EF] p-6 md:p-8 sharp-edge">
            {sent ? (
              <p className="font-serif-editorial text-lg text-center py-6">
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
                  <div>
                    <label className="block font-serif-editorial text-xs mb-1">
                      Your Name
                    </label>
                    <input
                      required
                      className="w-full border border-[#423D2B]/40 px-3 py-2 font-serif-editorial sharp-edge"
                    />
                  </div>
                  <div>
                    <label className="block font-serif-editorial text-xs mb-1">
                      Your Surname
                    </label>
                    <input className="w-full border border-[#423D2B]/40 px-3 py-2 font-serif-editorial sharp-edge" />
                  </div>
                </div>
                <div>
                  <label className="block font-serif-editorial text-xs mb-1">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full border border-[#423D2B]/40 px-3 py-2 font-serif-editorial sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-serif-editorial text-xs mb-1">
                    How can we help?
                  </label>
                  <textarea
                    rows={4}
                    className="w-full border border-[#423D2B]/40 px-3 py-2 font-serif-editorial sharp-edge"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#55533E] text-[#F7F6EF] font-display text-sm py-2.5 sharp-edge cursor-pointer"
                >
                  Send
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
              <strong>Call us:</strong> {SITE_INFO.phonePrimary} /{' '}
              {SITE_INFO.phoneSecondary}
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width Matching-Theme Interactive Google Map */}
      <section aria-label="Kanditheemu Inn Map" className="w-full">
        <LocationMapEmbed heightClass="h-[380px] md:h-[460px]" />
      </section>
    </main>
  );
}
