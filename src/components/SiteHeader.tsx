import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ChevronDown, Phone, X } from 'lucide-react';
import { NAV_GROUPS, SITE_INFO } from '../data/siteData';
import { KanditheemuEmblem } from './KanditheemuEmblem';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './SocialIcons';

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setOpenGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Distinct Atoll Lagoon Header */}
      <header className="w-full z-40 sticky top-0 bg-[#2C4C4E]/95 backdrop-blur-md border-b border-[#F6F3EC]/12">
        <div className="max-w-[1380px] mx-auto px-5 md:px-12 h-[78px] md:h-[96px] flex items-center justify-between gap-4">
          {/* Desktop Left Quick Links */}
          <nav
            aria-label="Quick navigation"
            className="hidden lg:flex flex-1 items-center gap-6 font-ui text-xs tracking-[0.14em] uppercase text-[#F6F3EC]/90"
          >
            <Link to="/our-rooms" className="hover:text-[#B8864B] transition-colors whitespace-nowrap">
              The Rooms
            </Link>
            <Link to="/dining" className="hover:text-[#B8864B] transition-colors whitespace-nowrap">
              Food &amp; Drinks
            </Link>
            <Link to="/experiences" className="hover:text-[#B8864B] transition-colors whitespace-nowrap">
              Experiences
            </Link>
            <Link to="/things-to-do" className="hover:text-[#B8864B] transition-colors whitespace-nowrap">
              See &amp; Do
            </Link>
          </nav>

          {/* Mobile left spacer */}
          <div className="flex-1 lg:hidden" />

          {/* Center Brand Mark + Wordmark */}
          <div className="flex items-center justify-center">
            <Link
              to="/"
              className="flex items-center gap-3 text-[#F6F3EC] hover:opacity-90 transition-opacity"
            >
              <KanditheemuEmblem className="w-8 h-8 md:w-9 md:h-9 text-[#B8864B] shrink-0" />
              <span className="font-display text-base sm:text-xl md:text-2xl tracking-[0.18em] uppercase whitespace-nowrap">
                {SITE_INFO.shortName}
              </span>
            </Link>
          </div>

          {/* Right: Desktop CTA + Menu Button */}
          <div className="flex-1 flex items-center justify-end gap-5">
            <Link
              to="/book-online"
              className="hidden md:inline-block bg-[#B8864B] hover:bg-[#a6763d] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.14em] uppercase px-5 py-2.5 transition-colors sharp-edge whitespace-nowrap"
            >
              Book a Stay
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open site navigation"
              className="p-2 -mr-2 text-[#F6F3EC] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span className="flex flex-col gap-[6px] w-7">
                <span className="block h-[1.5px] w-full bg-[#F6F3EC]" />
                <span className="block h-[1.5px] w-full bg-[#F6F3EC]" />
                <span className="block h-[1.5px] w-full bg-[#F6F3EC]" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && !drawerOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="md:hidden fixed bottom-5 right-5 z-40 w-11 h-11 bg-[#6E2B2B] text-[#F6F3EC] flex items-center justify-center shadow-md sharp-edge cursor-pointer"
          >
            <ArrowUp className="w-5 h-5 stroke-[1.6]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-Screen Navigation Drawer (#F6F3EC Coral Sand with Maroon Lattice Emblem) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#F6F3EC] text-[#252320] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="min-h-screen max-w-[1360px] mx-auto px-6 md:px-16 py-6 md:py-14 flex flex-col">
              {/* Mobile Top Header & Quick Action Buttons */}
              <div className="md:hidden">
                <div className="grid grid-cols-3 items-center pt-1">
                  <Link
                    to="/"
                    className="flex flex-col items-center text-center text-[#252320]"
                  >
                    <KanditheemuEmblem className="w-11 h-11 text-[#6E2B2B]" />
                    <span className="mt-1 font-display text-[10px] tracking-[0.14em] uppercase leading-tight">
                      {SITE_INFO.shortName}
                    </span>
                  </Link>

                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      aria-label="Close site navigation"
                      className="p-2 text-[#252320] hover:opacity-65 transition-opacity cursor-pointer"
                    >
                      <X className="w-7 h-7 stroke-[1.5]" />
                    </button>
                  </div>

                  <div className="flex justify-center">
                    <a
                      href="tel:+9609395777"
                      aria-label="Call Kanditheemu Inn"
                      className="p-2 text-[#6E2B2B] hover:opacity-65 transition-opacity"
                    >
                      <Phone className="w-7 h-7 stroke-[1.4]" />
                    </a>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Link
                    to="/book-online"
                    className="bg-[#6E2B2B] text-[#F6F3EC] py-2.5 px-2 text-center font-ui text-xs tracking-[0.08em] uppercase truncate sharp-edge"
                  >
                    Book Your Stay
                  </Link>
                  <Link
                    to="/dining"
                    className="border border-[#252320] py-2.5 px-2 text-center font-ui text-xs tracking-[0.08em] uppercase text-[#252320] truncate sharp-edge"
                  >
                    Island Dining
                  </Link>
                </div>
              </div>

              {/* Desktop Top Close Row */}
              <div className="hidden md:flex justify-end">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close site navigation"
                  className="p-2 text-[#252320] hover:opacity-65 transition-opacity cursor-pointer"
                >
                  <X className="w-8 h-8 stroke-[1.3]" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-12 items-center py-6 md:py-10">
                {/* Desktop Left Column */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="hidden md:flex md:col-span-5 flex-col items-center text-center order-1"
                >
                  <Link
                    to="/book-online"
                    className="group flex flex-col items-center text-[#252320]"
                  >
                    <KanditheemuEmblem className="w-36 h-36 text-[#6E2B2B] transition-transform duration-500 group-hover:scale-105" />
                    <span className="mt-5 font-display text-[30px] font-normal tracking-[0.16em] uppercase">
                      {SITE_INFO.shortName}
                    </span>
                    <span className="mt-3 font-ui text-[11px] tracking-[0.16em] uppercase leading-relaxed text-[#252320]/75">
                      SH. KANDITHEEMU, SHAVIYANI ATOLL
                      <br />
                      MALDIVES &middot; EST. {SITE_INFO.established}
                      <br />
                      {SITE_INFO.phonePrimary}
                    </span>
                  </Link>
                </motion.div>

                {/* Navigation List */}
                <motion.nav
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="md:col-span-6 md:col-start-7 flex flex-col order-1 md:order-2"
                  aria-label="Primary drawer menu"
                >
                  <ul className="space-y-3 md:space-y-3">
                    {NAV_GROUPS.map((group) => {
                      const hasChildren = Boolean(group.children && group.children.length > 0);
                      const isExpanded = openGroup === group.label;

                      return (
                        <li key={group.label} className="md:border-b md:border-[#252320]/12 md:pb-2">
                          {hasChildren ? (
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenGroup(isExpanded ? null : group.label)
                                }
                                aria-expanded={isExpanded}
                                className="relative w-full flex items-center justify-center md:justify-between py-1 font-serif-editorial text-[26px] md:text-[31px] font-normal leading-snug text-[#252320] hover:text-[#6E2B2B] transition-colors cursor-pointer"
                              >
                                <span>{group.label}</span>
                                <ChevronDown
                                  className={`w-4 h-4 stroke-[1.4] transition-transform duration-300 absolute right-1 md:static ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.ul
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden text-center md:text-left md:pl-4 pt-1 pb-2 space-y-1.5"
                                  >
                                    {group.children?.map((child) => (
                                      <li key={child.label}>
                                        <Link
                                          to={child.to}
                                          className="block font-serif-editorial italic text-lg md:text-xl text-[#252320]/80 hover:text-[#6E2B2B] transition-colors"
                                        >
                                          {child.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </motion.ul>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <Link
                              to={group.to || '/'}
                              className="block py-1 text-center md:text-left font-serif-editorial text-[26px] md:text-[31px] font-normal leading-snug text-[#252320] hover:text-[#6E2B2B] transition-colors"
                            >
                              {group.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {/* Social Links Row */}
                  <div className="mt-8 flex items-center justify-center md:justify-start gap-4">
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="w-8 h-8 rounded-full bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center hover:bg-[#6E2B2B] transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={SITE_INFO.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="w-8 h-8 rounded-full bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center hover:bg-[#6E2B2B] transition-colors"
                    >
                      <FacebookIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://wa.me/9609395777"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="WhatsApp"
                      className="w-8 h-8 rounded-full bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center hover:bg-[#6E2B2B] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                    <span
                      title={`TikTok ${SITE_INFO.tiktokHandle}`}
                      aria-label="TikTok"
                      className="w-8 h-8 rounded-full bg-[#2C4C4E] text-[#F6F3EC] flex items-center justify-center"
                    >
                      <TikTokIcon className="w-4 h-4" />
                    </span>
                  </div>
                </motion.nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
