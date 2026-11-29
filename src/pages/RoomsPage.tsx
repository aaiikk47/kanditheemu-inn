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

  if (selectedRoom) {
    const galleryImages =
      selectedRoom.gallery.length > 0 ? selectedRoom.gallery : [selectedRoom.image];

    return (
      <main className="bg-[#F6F3EC] text-[#252320]">
        {/* Deep Atoll Lagoon Hero Header */}
        <section className="bg-[#2C4C4E] text-[#F6F3EC] pt-10 pb-14 px-6">
          <div className="max-w-[1060px] mx-auto">
            <div className="w-full aspect-[16/10] md:h-[520px] overflow-hidden bg-[#213a3c] sharp-edge">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7">
                <p className="font-ui text-xs tracking-[0.16em] uppercase text-[#B8864B]">
                  {selectedRoom.rateMvr} &middot; {selectedRoom.rateUsd} &bull; Breakfast &amp; Wi-Fi Included
                </p>
                <h1 className="mt-2 font-display text-3xl md:text-5xl font-normal">
                  {selectedRoom.name}
                </h1>
                <p className="mt-2 font-serif-editorial italic text-xl text-[#F6F3EC]/85">
                  {selectedRoom.tagline}
                </p>
              </div>
              <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
                <Link
                  to="/book-online"
                  className="bg-[#B8864B] hover:bg-[#a6763d] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-7 py-3.5 transition-colors sharp-edge"
                >
                  Book Now
                </Link>
                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="border border-[#F6F3EC]/60 hover:bg-[#F6F3EC] hover:text-[#252320] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-7 py-3.5 transition-colors sharp-edge cursor-pointer"
                >
                  View Gallery
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Room Story & Amenities */}
        <section className="max-w-[1060px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-7 space-y-6">
            <h2 className="font-display text-2xl md:text-3xl">About This Space</h2>
            <p className="font-serif-editorial text-xl leading-relaxed text-[#252320]/90">
              {selectedRoom.description}
            </p>
            <div className="bg-[#E5DFD3] p-6 sharp-edge space-y-2 font-serif-editorial text-lg">
              <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold">
                Good to Know
              </p>
              <p>
                Rates are subject to Maldives tourism taxes (17% T-GST, 10% service
                charge, and USD 6/person/night Green Tax where applicable). Sh.
                Kanditheemu is an alcohol-free local island; pets are not permitted.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 bg-[#E5DFD3] p-8 sharp-edge">
            <h2 className="font-display text-2xl mb-5">Included Amenities</h2>
            <ul className="space-y-3 font-serif-editorial text-lg">
              {selectedRoom.amenities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#6E2B2B]">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Gallery Modal */}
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
                className="absolute top-6 right-6 text-[#F6F3EC] p-2 cursor-pointer"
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

  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <section className="bg-[#2C4C4E] text-[#F6F3EC] py-16 md:py-24 px-6 text-center">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#B8864B]">
          4 Soundproofed Rooms &bull; 8 Beds
        </p>
        <h1 className="mt-3 font-display text-3xl md:text-5xl font-normal">
          Our Rooms &amp; Shared Spaces
        </h1>
        <p className="mt-4 max-w-2xl mx-auto font-serif-editorial text-xl text-[#F6F3EC]/90">
          Air-conditioned, acoustic-insulated rooms paired with complimentary daily
          breakfast, free Wi-Fi, free coffee &amp; tea, and shared courtyard living.
        </p>
      </section>

      <section className="max-w-[1260px] mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-10">
        {ROOMS.map((room) => (
          <Reveal
            key={room.slug}
            className="group bg-[#E5DFD3] sharp-edge overflow-hidden flex flex-col"
          >
            <Link to={`/rooms/${room.slug}`} className="block aspect-[4/3] overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover photo-zoom"
              />
            </Link>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl">{room.name}</h2>
                  <span className="font-ui text-xs font-semibold tracking-[0.08em] uppercase text-[#6E2B2B]">
                    {room.rateMvr}
                  </span>
                </div>
                <p className="mt-3 font-serif-editorial text-lg leading-relaxed text-[#252320]/85">
                  {room.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <Link
                  to={`/rooms/${room.slug}`}
                  className="font-ui text-xs tracking-[0.12em] uppercase text-[#2C4C4E] underline underline-offset-4"
                >
                  View Room &rarr;
                </Link>
                <Link
                  to="/book-online"
                  className="bg-[#6E2B2B] text-[#F6F3EC] font-ui text-xs tracking-[0.1em] uppercase px-5 py-2.5 sharp-edge"
                >
                  Book
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
