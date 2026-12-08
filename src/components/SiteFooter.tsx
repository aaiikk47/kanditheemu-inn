import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, SITE_INFO } from '../data/siteData';
import {
  FooterHouseIcon,
  FooterMailIcon,
  FooterPhoneIcon,
  FooterPinIcon,
  KanditheemuEmblem,
} from './KanditheemuEmblem';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './SocialIcons';

export function SiteFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer className="bg-[#2C4C4E] text-[#F6F3EC] pt-16 md:pt-20 pb-12">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        {/* Direct Island Inquiry Card */}
        <div className="bg-[#F6F3EC] text-[#252320] px-6 py-10 md:px-12 md:py-12 sharp-edge border-t-4 border-[#6E2B2B]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <KanditheemuEmblem className="w-9 h-9 text-[#6E2B2B]" />
                <span className="font-ui text-xs tracking-[0.16em] uppercase text-[#6E2B2B] font-semibold">
                  Direct Island Desk
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl tracking-[0.04em] uppercase">
                Plan Your Stay in Sh. Kanditheemu
              </h2>
              <p className="font-serif-editorial text-lg leading-relaxed text-[#252320]/85">
                Ask about Twin or Double room availability, Funadhoo speedboat
                transfers, or seasonal excursion packages.
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="p-6 border border-[#2C4C4E]/30 bg-[#E5DFD3] text-center font-serif-editorial text-xl">
                  Thank you, {name}. We have noted your inquiry for{' '}
                  <span className="italic">{email}</span>. For immediate confirmation,
                  message us on WhatsApp at {SITE_INFO.phonePrimary}.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm text-[#252320] focus:outline-none focus:border-[#6E2B2B] sharp-edge"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm text-[#252320] focus:outline-none focus:border-[#6E2B2B] sharp-edge"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Dates, guests, or transfer question (optional)"
                      className="flex-1 bg-white border border-[#252320]/30 px-3.5 py-2.5 font-ui text-sm text-[#252320] focus:outline-none focus:border-[#6E2B2B] sharp-edge"
                    />
                    <button
                      type="submit"
                      className="bg-[#6E2B2B] hover:bg-[#582020] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.12em] uppercase py-3 px-7 transition-colors sharp-edge cursor-pointer whitespace-nowrap"
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Contact Info, Google Maps Preview & Action Buttons */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-start gap-5">
              <FooterPhoneIcon className="w-8 h-8 text-[#B8864B] shrink-0" />
              <div>
                <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#B8864B]">
                  Call / WhatsApp
                </p>
                <p className="mt-1 font-serif-editorial italic text-lg">
                  <a
                    href="tel:+9609395777"
                    className="underline underline-offset-4 hover:opacity-80"
                  >
                    {SITE_INFO.phonePrimary}
                  </a>{' '}
                  <span className="not-italic opacity-60">/</span>{' '}
                  <a
                    href="tel:+9609416831"
                    className="underline underline-offset-4 hover:opacity-80"
                  >
                    {SITE_INFO.phoneSecondary}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FooterMailIcon className="w-8 h-8 text-[#B8864B] shrink-0" />
              <div>
                <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#B8864B]">
                  Email
                </p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="mt-1 inline-block font-serif-editorial italic text-lg underline underline-offset-4 hover:opacity-80"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FooterHouseIcon className="w-8 h-8 text-[#B8864B] shrink-0" />
              <div>
                <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#B8864B]">
                  Address
                </p>
                <p className="mt-1 font-serif-editorial text-lg leading-snug">
                  {SITE_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FooterPinIcon className="w-8 h-8 text-[#B8864B] shrink-0" />
              <div className="w-full max-w-sm space-y-2.5">
                <p className="font-ui text-xs tracking-[0.14em] uppercase text-[#B8864B]">
                  Find Us
                </p>
                <div className="w-full h-[180px] overflow-hidden border border-[#F6F3EC]/25 bg-[#213a3c] sharp-edge">
                  <iframe
                    title="Kanditheemu Inn Google Maps Preview"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6321274833945!2d72.91174727601638!3d6.441263393550107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b6c930048113643%3A0xfb75f13761231820!2sKandithmeemu%20inn!5e0!3m2!1sen!2smv!4v1795807185231!5m2!1sen!2smv"
                    className="w-full h-full border-0 filter sepia-[22%] saturate-[75%] contrast-[96%] brightness-[98%]"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block font-serif-editorial italic text-base underline underline-offset-4 hover:opacity-80"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-start md:items-end gap-4">
            <Link
              to="/book-online"
              className="w-full md:w-64 text-center bg-[#B8864B] hover:bg-[#a6763d] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.12em] uppercase py-3.5 px-8 transition-colors sharp-edge"
            >
              Book Now
            </Link>
            <Link
              to="/contact-us"
              className="w-full md:w-64 text-center border border-[#F6F3EC]/60 hover:bg-[#F6F3EC] hover:text-[#252320] text-[#F6F3EC] font-ui text-xs font-medium tracking-[0.12em] uppercase py-3.5 px-8 transition-colors sharp-edge"
            >
              Contact Us
            </Link>

            <div className="flex items-center gap-3.5 pt-3">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#F6F3EC] text-[#2C4C4E] flex items-center justify-center hover:bg-[#B8864B] hover:text-[#F6F3EC] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#F6F3EC] text-[#2C4C4E] flex items-center justify-center hover:bg-[#B8864B] hover:text-[#F6F3EC] transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://wa.me/9609395777"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#F6F3EC] text-[#2C4C4E] flex items-center justify-center hover:bg-[#B8864B] hover:text-[#F6F3EC] transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </a>
              <span
                className="w-9 h-9 rounded-full bg-[#F6F3EC] text-[#2C4C4E] flex items-center justify-center"
                title={`TikTok ${SITE_INFO.tiktokHandle}`}
                aria-label="TikTok"
              >
                <TikTokIcon className="w-[18px] h-[18px]" />
              </span>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-[#F6F3EC]/20 mt-14 mb-10" />

        {/* 3-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-display text-lg tracking-[0.12em] uppercase text-[#B8864B] mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="font-serif-editorial text-lg text-[#F6F3EC]/90 hover:text-[#F6F3EC] hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[#F6F3EC]/20 mt-12 pt-6 font-ui text-xs text-[#F6F3EC]/75 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name} &middot; Operated by{' '}
            {SITE_INFO.operator} &middot; Sh. Kanditheemu, Maldives
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <Link to="/our-rooms#house-rules" className="hover:underline">
              House Rules &amp; Island Customs
            </Link>
            <Link to="/things-to-do" className="hover:underline">
              See &amp; Do &middot; Getting Here
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
