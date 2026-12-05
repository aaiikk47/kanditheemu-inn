import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ROOMS, RoomItem } from '../data/siteData';
import { Reveal } from '../components/Reveal';

export function RoomsPage() {
  const [galleryRoom, setGalleryRoom] = useState<RoomItem | null>(null);

  return (
    <main className="bg-[#F6F3EC] text-[#252320]">
      <section className="bg-[#2C4C4E] text-[#F6F3EC] py-16 md:py-24 px-6 text-center">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#B8864B]">
          4 Soundproofed Rooms &bull; 8 Beds
        </p>
        <h1 className="mt-3 font-display text-3xl md:text-5xl font-normal">
          The Rooms &amp; Shared Spaces
        </h1>
        <p className="mt-4 max-w-2xl mx-auto font-serif-editorial text-xl text-[#F6F3EC]/90">
          Air-conditioned, acoustic-insulated rooms paired with complimentary daily
          breakfast, free Wi-Fi, free coffee &amp; tea, and shared courtyard living.
        </p>
      </section>

      <section className="max-w-[1260px] mx-auto px-6 py-16 md:py-20 space-y-12">
        {ROOMS.map((room) => (
          <Reveal
            key={room.slug}
            className="grid grid-cols-1 lg:grid-cols-12 bg-[#E5DFD3] sharp-edge overflow-hidden border border-[#252320]/10"
          >
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl md:text-3xl">{room.name}</h2>
                  <span className="font-ui text-xs font-semibold tracking-[0.1em] uppercase text-[#6E2B2B]">
                    {room.rateMvr} &middot; {room.rateUsd}
                  </span>
                </div>
                <p className="mt-1 font-serif-editorial italic text-lg text-[#2C4C4E]">
                  {room.tagline}
                </p>
                <p className="mt-4 font-serif-editorial text-lg leading-relaxed text-[#252320]/90">
                  {room.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 font-serif-editorial text-base">
                  {room.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-start gap-2">
                      <span className="text-[#6E2B2B]">&bull;</span>
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#252320]/12 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-online"
                  className="bg-[#6E2B2B] hover:bg-[#582020] text-[#F6F3EC] font-ui text-xs tracking-[0.12em] uppercase px-7 py-3 transition-colors sharp-edge"
                >
                  Book Stay
                </Link>
                <button
                  type="button"
                  onClick={() => setGalleryRoom(room)}
                  className="border border-[#252320] hover:bg-[#252320] hover:text-[#F6F3EC] text-[#252320] font-ui text-xs tracking-[0.12em] uppercase px-6 py-3 transition-colors sharp-edge cursor-pointer"
                >
                  View Photos
                </button>
              </div>
            </div>
          </Reveal>
        ))}

        {/* Tax & Island Note */}
        <div className="bg-[#E5DFD3] p-6 md:p-8 sharp-edge font-serif-editorial text-lg">
          <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#6E2B2B] font-semibold mb-2">
            Rates &amp; Taxes Note
          </p>
          <p>
            All room rates include complimentary daily breakfast and Wi-Fi. Stays are
            subject to Maldives tourism taxes (17% T-GST, 10% service charge, and USD 6
            per person, per night Green Tax where applicable).
          </p>
        </div>
      </section>

      {/* Gallery Modal */}
      <AnimatePresence>
        {galleryRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6"
            onClick={() => setGalleryRoom(null)}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => setGalleryRoom(null)}
              className="absolute top-6 right-6 text-[#F6F3EC] p-2 cursor-pointer"
            >
              <X className="w-8 h-8" />
            </button>
            <div
              className="max-w-4xl w-full grid grid-cols-1 sm:grid-cols-2 gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              {(galleryRoom.gallery.length > 0
                ? galleryRoom.gallery
                : [galleryRoom.image]
              ).map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={galleryRoom.name}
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
