import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ROOMS } from '../data/siteData';
import { Reveal } from '../components/Reveal';

export function RoomsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const selectedRoom = slug ? ROOMS.find((r) => r.slug === slug) : undefined;
  const [galleryOpen, setGalleryOpen] = useState(false);

  // INDIVIDUAL ROOM PAGE (matches /the-byre on outbuildingsdorset.com)
  if (selectedRoom) {
    const galleryImages =
      selectedRoom.gallery.length > 0 ? selectedRoom.gallery : [selectedRoom.image];

    return (
      <main className="bg-[#55533E] text-[#F7F6EF]">
        {/* Top Framed Hero Image + 3-Column Specs Bar */}
        <section className="pt-8 md:pt-12 pb-12 px-6">
          <div className="max-w-[980px] mx-auto">
            <div className="w-full aspect-[16/10] md:h-[540px] overflow-hidden bg-[#423D2B] sharp-edge">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* 3-Column Specs & CTA Bar */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-center">
              <div className="md:col-span-3 flex justify-center md:justify-start">
                <Link
                  to="/book-online"
                  className="inline-block w-40 border border-[#CCB991] text-[#CCB991] hover:bg-[#CCB991] hover:text-[#423D2B] font-serif-editorial text-lg py-2 px-5 transition-colors sharp-edge"
                >
                  Book Now
                </Link>
              </div>

              <div className="md:col-span-6 space-y-1 text-[#CCB991]">
                <p className="font-serif-editorial text-base md:text-lg">
                  {selectedRoom.specs}
                </p>
                <p className="font-serif-editorial text-lg md:text-xl">
                  From {selectedRoom.rateMvr}* per night ({selectedRoom.rateUsd})
                </p>
                <p className="font-serif-editorial text-xs text-[#CCB991]/80">
                  *Includes complimentary daily breakfast &amp; free Wi-Fi
                </p>
              </div>

              <div className="md:col-span-3 flex justify-center md:justify-end">
                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="inline-block w-40 bg-[#F7F6EF] hover:bg-[#e8e6dc] text-[#423D2B] font-serif-editorial text-lg py-2 px-5 transition-colors sharp-edge cursor-pointer"
                >
                  View Gallery
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Alternating 50/50 Seamless Split Blocks (980px container) */}
        <section className="px-0 sm:px-6 pb-16">
          <div className="max-w-[980px] mx-auto">
            {/* Block 1: Photo Left / Dark Olive Story Right */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-[4/5] md:min-h-[520px] overflow-hidden sharp-edge">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#55533E] border border-[#CCB991]/15 p-8 md:p-12 flex flex-col items-center justify-center text-center">
                <h1 className="font-serif-editorial text-3xl md:text-4xl font-normal text-[#CCB991]">
                  {selectedRoom.name}
                </h1>
                <p className="mt-5 font-serif-editorial text-lg leading-[1.7] text-[#CCB991]/90">
                  {selectedRoom.description}
                </p>
                <p className="mt-4 font-serif-editorial text-lg leading-[1.7] text-[#CCB991]/90">
                  Every stay includes access to our indoor-outdoor timber living lounge,
                  free coffee &amp; tea, and warm hosting in English and Japanese.
                </p>
                <Link
                  to="/book-online"
                  className="mt-7 inline-block border border-[#CCB991] text-[#CCB991] hover:bg-[#CCB991] hover:text-[#423D2B] font-serif-editorial text-lg py-2 px-7 transition-colors sharp-edge"
                >
                  Book Now
                </Link>
              </div>
            </div>

            {/* Block 2: Cream Room Highlights Left / Photo Right */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#F7F6EF] text-[#423D2B] p-8 md:p-12 flex flex-col items-center justify-center text-center order-2 md:order-1">
                <h2 className="font-serif-editorial text-3xl font-normal">
                  Room Highlights
                </h2>
                <ul className="mt-6 space-y-4 font-serif-editorial text-lg leading-relaxed">
                  {selectedRoom.amenities.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="aspect-[4/5] md:min-h-[480px] overflow-hidden sharp-edge order-1 md:order-2">
                <img
                  src={galleryImages[1] || '/images/room-living.jpg'}
                  alt={`${selectedRoom.name} highlight`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Block 3: Photo Left / Dark Olive All The Details Right */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-[4/5] md:min-h-[480px] overflow-hidden sharp-edge">
                <img
                  src="/images/place-to-be.jpg"
                  alt="Kanditheemu Inn courtyard"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-[#55533E] border border-[#CCB991]/15 p-8 md:p-12 flex flex-col items-center justify-center text-center text-[#CCB991]">
                <h2 className="font-serif-editorial text-3xl font-normal">
                  All The Details
                </h2>
                <div className="mt-6 space-y-3 font-serif-editorial text-lg leading-relaxed text-[#CCB991]/90">
                  <p>Air-conditioned &amp; fully soundproofed</p>
                  <p>Complimentary breakfast &amp; free Wi-Fi</p>
                  <p>Check-in &amp; transfer timings confirmed on booking</p>
                  <p>
                    <Link
                      to="/house-rules"
                      className="underline underline-offset-4 hover:opacity-80"
                    >
                      View Island Customs &amp; Policies
                    </Link>
                  </p>
                  <p className="pt-2 italic text-base">
                    Home truths: Sh. Kanditheemu is an alcohol-free inhabited island with
                    a dedicated Bikini Beach nearby. Pets are not permitted.
                  </p>
                </div>
              </div>
            </div>

            {/* Block 4: Cream Add-on Extras Left / Photo Right */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#F7F6EF] text-[#423D2B] p-8 md:p-12 flex flex-col items-center justify-center text-center order-2 md:order-1">
                <h2 className="font-serif-editorial text-3xl font-normal">
                  Island Extras
                </h2>
                <div className="mt-5 space-y-3 font-serif-editorial text-lg leading-relaxed">
                  <p>Snorkeling trips &amp; reef equipment</p>
                  <p>Watersports (jetski &amp; fun tube) at guest rates</p>
                  <p>Night fishing &amp; sunset dolphin cruises</p>
                  <p>Funadhoo / Kulhudhuffushi speedboat transfers</p>
                  <p className="pt-1">
                    <Link
                      to="/contact-us"
                      className="italic underline underline-offset-4 hover:opacity-75"
                    >
                      Ask us &gt;
                    </Link>
                  </p>
                </div>
                <Link
                  to="/book-online"
                  className="mt-7 inline-block bg-[#55533E] hover:bg-[#423D2B] text-[#F7F6EF] font-serif-editorial text-lg py-2.5 px-8 transition-colors sharp-edge"
                >
                  Book Now
                </Link>
              </div>
              <div className="aspect-[4/5] md:min-h-[480px] overflow-hidden sharp-edge order-1 md:order-2">
                <img
                  src="/images/exp-drink.jpg"
                  alt="Fresh coffee at Kanditheemu Inn"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Gold Divider + Centered Gallery Preview */}
        <section className="px-6 pb-20">
          <div className="max-w-[980px] mx-auto">
            <div className="border-t border-[#CCB991]/40 mb-12" />
            <div className="w-full aspect-[16/9] md:h-[500px] overflow-hidden sharp-edge">
              <img
                src="/images/hero-beach-sign.jpg"
                alt="Sh. Kanditheemu beach"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Gallery Lightbox Modal */}
        <AnimatePresence>
          {galleryOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6"
              onClick={() => setGalleryOpen(false)}
            >
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setGalleryOpen(false)}
                className="absolute top-6 right-6 text-[#F7F6EF] p-2 cursor-pointer"
              >
                <X className="w-8 h-8" />
              </button>
              <div
                className="max-w-4xl w-full grid grid-cols-1 sm:grid-cols-2 gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                {galleryImages.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={selectedRoom.name}
                    className="w-full aspect-[4/3] object-cover sharp-edge"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    );
  }

  // /our-rooms OVERVIEW PAGE (matches /our-rooms on outbuildingsdorset.com)
  const guestRooms = ROOMS.slice(0, 2);
  const sharedSpaces = ROOMS.slice(2);

  return (
    <main className="bg-[#F7F6EF] text-[#423D2B]">
      {/* Full-bleed Hero with Centered Solid Cream Rectangular Box */}
      <section className="relative w-full h-[480px] md:h-[600px] flex items-center justify-center px-6 overflow-hidden">
        <img
          src="/images/room-twin.jpg"
          alt="Kanditheemu Inn rooms"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 bg-[#F7F6EF] max-w-[595px] w-full px-8 py-10 md:px-12 md:py-14 text-center sharp-edge">
          <h1 className="font-display text-3xl md:text-[40px] font-normal text-[#423D2B]">
            Our Rooms
          </h1>
          <p className="mt-4 font-serif-editorial text-lg leading-relaxed text-[#423D2B]/90">
            Intimate, soundproofed, and created for quiet island rest. Our 4-room
            guesthouse pairs warm timber craftsmanship with air-conditioned comfort,
            complimentary daily breakfast, and free coffee &amp; tea.
          </p>
        </div>
      </section>

      {/* Section 1: Guestrooms (Cream #F7F6EF background + 2-col horizontal split cards on #D6D4CA) */}
      <section className="bg-[#F7F6EF] py-16 md:py-24 px-6">
        <div className="max-w-[1320px] mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-[40px] font-normal">
              Guestrooms
            </h2>
            <p className="mt-4 font-serif-editorial text-lg leading-relaxed">
              Centred around our palm-shaded courtyard and living lounge, our Twin and
              Double rooms are soundproofed for deep sleep and ideal for couples,
              families, or small groups of up to 8 guests.
            </p>
            <Link
              to="/book-online"
              className="mt-4 inline-block font-serif-editorial text-xl font-semibold hover:underline underline-offset-4"
            >
              Book Your Stay
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {guestRooms.map((room) => (
              <div
                key={room.slug}
                className="group grid grid-cols-1 sm:grid-cols-2 bg-[#D6D4CA] sharp-edge overflow-hidden"
              >
                <div className="aspect-[4/3] sm:aspect-auto sm:min-h-[315px] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover photo-zoom"
                  />
                </div>
                <div className="p-7 flex flex-col items-center justify-center text-center">
                  <h3 className="font-display text-2xl font-normal">{room.name}</h3>
                  <p className="mt-2 font-serif-editorial text-xl">
                    From {room.rateMvr} per night
                  </p>
                  <p className="mt-3 font-serif-editorial text-sm leading-snug text-[#423D2B]/85">
                    {room.specs}
                  </p>
                  <p className="mt-3 font-serif-editorial italic text-base text-[#423D2B]/85">
                    {room.tagline}
                  </p>
                  <Link
                    to={`/rooms/${room.slug}`}
                    className="mt-5 font-serif-editorial text-base underline underline-offset-4 hover:opacity-75"
                  >
                    See more &gt;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Shared Spaces (Warm Taupe #C4C1B3 background + 2x2 vertical cards with #F7F6EF bottom panel) */}
      <section className="bg-[#C4C1B3] py-16 md:py-24 px-6">
        <div className="max-w-[900px] mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-[40px] font-normal">
              Living &amp; Courtyard Spaces
            </h2>
            <p className="mt-4 font-serif-editorial text-lg leading-relaxed">
              Every stay includes full access to our airy indoor-outdoor timber lounge
              and palm-shaded sand courtyard—ideal for morning espresso, remote work, or
              unwinding after a reef swim.
            </p>
            <Link
              to="/book-online"
              className="mt-4 inline-block font-serif-editorial text-xl font-semibold hover:underline underline-offset-4"
            >
              Book Your Stay
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
            {sharedSpaces.map((space) => (
              <div
                key={space.slug}
                className="group bg-[#F7F6EF] sharp-edge overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.name}
                    className="w-full h-full object-cover photo-zoom"
                  />
                </div>
                <div className="p-8 text-center flex-1 flex flex-col items-center justify-center">
                  <h3 className="font-display text-2xl font-normal">{space.name}</h3>
                  <p className="mt-2 font-serif-editorial text-lg">
                    {space.rateMvr} &middot; {space.rateUsd}
                  </p>
                  <p className="mt-2 font-serif-editorial text-sm text-[#423D2B]/80">
                    {space.specs}
                  </p>
                  <p className="mt-3 font-serif-editorial italic text-base text-[#423D2B]/85">
                    {space.tagline}
                  </p>
                  <Link
                    to={`/rooms/${space.slug}`}
                    className="mt-5 font-serif-editorial text-base underline underline-offset-4 hover:opacity-75"
                  >
                    See more &gt;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
