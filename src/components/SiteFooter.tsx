import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, SITE_INFO } from '../data/siteData';
import {
  FooterHouseIcon,
  FooterMailIcon,
  FooterPhoneIcon,
  FooterPinIcon,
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
  const [travelType, setTravelType] = useState('Family / Friends');
  const [visitedBefore, setVisitedBefore] = useState('No');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !consent) return;
    setSubmitted(true);
  };

  return (
    <footer className="bg-[#6A695C] text-[#F7F6EF] pt-14 md:pt-20 pb-12">
      <div className="max-w-[1060px] mx-auto px-6 md:px-10">
        {/* Top Hairline */}
        <div className="border-t border-[#F7F6EF]/30 mb-14" />

        {/* Cream Newsletter Card ("JOIN 'THE ISLAND LIST'") */}
        <div className="bg-[#F7F6EF] text-[#423D2B] px-6 py-10 md:px-14 md:py-14 sharp-edge">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="font-display text-[26px] md:text-[40px] font-normal leading-[1.2] uppercase tracking-[0.02em]">
              JOIN
              <br />
              &lsquo;THE ISLAND LIST&rsquo;
            </h2>
            <p className="mt-4 font-serif-editorial text-[17px] md:text-[22px] leading-relaxed text-[#423D2B]/90">
              Sign up for seasonal island offers, December holiday packages, and direct
              booking perks from Sh. Kanditheemu.
            </p>
          </div>

          {submitted ? (
            <div className="mt-8 p-6 border border-[#423D2B]/25 text-center font-serif-editorial text-xl">
              Thank you, {name}. Your island inquiry has been noted for{' '}
              <span className="italic">{email}</span>. For immediate reservations, message
              us directly on {SITE_INFO.phonePrimary}.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-serif-editorial text-sm mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name Here"
                    className="w-full bg-transparent border border-[#423D2B]/50 px-3.5 py-2.5 font-serif-editorial text-base text-[#423D2B] placeholder:text-[#423D2B]/50 focus:outline-none focus:border-[#423D2B] sharp-edge"
                  />
                </div>
                <div>
                  <label className="block font-serif-editorial text-sm mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g., guest@example.com"
                    className="w-full bg-transparent border border-[#423D2B]/50 px-3.5 py-2.5 font-serif-editorial text-base text-[#423D2B] placeholder:text-[#423D2B]/50 focus:outline-none focus:border-[#423D2B] sharp-edge"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-2">
                  <p className="font-serif-editorial text-sm">
                    How do you prefer to travel? *
                  </p>
                  {['Family / Friends', 'Solo / Couple', 'Surf & Diving'].map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-2.5 font-serif-editorial text-base cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="travelType"
                        checked={travelType === opt}
                        onChange={() => setTravelType(opt)}
                        className="accent-[#6A695C]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="font-serif-editorial text-sm">
                      Have you visited Sh. Kanditheemu before? *
                    </p>
                    {['Yes', 'No'].map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2.5 font-serif-editorial text-base cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="visitedBefore"
                          checked={visitedBefore === opt}
                          onChange={() => setVisitedBefore(opt)}
                          className="accent-[#6A695C]"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-64 bg-[#6A695C] hover:bg-[#56554A] text-[#F7F6EF] font-display text-base font-normal tracking-[0.06em] py-3 px-6 transition-colors sharp-edge cursor-pointer"
                  >
                    Sign Up
                  </button>

                  <label className="flex items-center gap-2.5 font-serif-editorial text-sm font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="accent-[#6A695C]"
                    />
                    <span>Yes, send me island updates &amp; seasonal offers! *</span>
                  </label>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Contact Info & Primary Action Buttons */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left: Line-art contact blocks */}
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-start gap-5">
              <FooterPhoneIcon className="w-9 h-9 text-[#F7F6EF]/85 shrink-0" />
              <div>
                <p className="font-display text-lg font-normal text-[#CCB991]">
                  Call
                </p>
                <p className="mt-0.5 font-serif-editorial italic text-lg">
                  <a
                    href="tel:+9609395777"
                    className="underline underline-offset-4 hover:opacity-80"
                  >
                    {SITE_INFO.phonePrimary}
                  </a>{' '}
                  <span className="not-italic opacity-70">/</span>{' '}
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
              <FooterMailIcon className="w-9 h-9 text-[#F7F6EF]/85 shrink-0" />
              <div>
                <p className="font-display text-lg font-normal text-[#CCB991]">
                  Email
                </p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="mt-0.5 inline-block font-serif-editorial italic text-lg underline underline-offset-4 hover:opacity-80"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FooterHouseIcon className="w-9 h-9 text-[#F7F6EF]/85 shrink-0" />
              <div>
                <p className="font-display text-lg font-normal text-[#CCB991]">
                  Address
                </p>
                <p className="mt-0.5 font-serif-editorial text-base leading-snug">
                  {SITE_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <FooterPinIcon className="w-9 h-9 text-[#F7F6EF]/85 shrink-0" />
              <div className="w-full max-w-sm space-y-2.5">
                <p className="font-display text-lg font-normal text-[#CCB991]">
                  Find us
                </p>
                <div className="w-full h-[180px] overflow-hidden border border-[#F7F6EF]/25 bg-[#55533E] sharp-edge">
                  <iframe
                    title="Kanditheemu Inn Google Maps Preview"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6321274833945!2d72.91174727601638!3d6.441263393550107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b6c930048113643%3A0xfb75f13761231820!2sKandithmeemu%20inn!5e0!3m2!1sen!2smv!4v1795807185231!5m2!1sen!2smv"
                    className="w-full h-full border-0 filter sepia-[24%] saturate-[75%] contrast-[96%] brightness-[98%]"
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

          {/* Right: Sand CTA Buttons + Social Links */}
          <div className="md:col-span-5 flex flex-col items-start md:items-end gap-5">
            <Link
              to="/book-online"
              className="w-full md:w-64 text-center bg-[#CCB991] hover:bg-[#F7F6EF] hover:text-[#423D2B] border border-transparent hover:border-[#423D2B] text-[#F7F6EF] font-display text-base tracking-[0.06em] py-3.5 px-8 transition-colors sharp-edge"
            >
              Book Now
            </Link>
            <Link
              to="/contact-us"
              className="w-full md:w-64 text-center bg-[#CCB991] hover:bg-[#F7F6EF] hover:text-[#423D2B] border border-transparent hover:border-[#423D2B] text-[#F7F6EF] font-display text-base tracking-[0.06em] py-3.5 px-8 transition-colors sharp-edge"
            >
              Contact Us
            </Link>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#F7F6EF] text-[#6A695C] flex items-center justify-center hover:opacity-85 transition-opacity"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#F7F6EF] text-[#6A695C] flex items-center justify-center hover:opacity-85 transition-opacity"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://wa.me/9609395777"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#F7F6EF] text-[#6A695C] flex items-center justify-center hover:opacity-85 transition-opacity"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </a>
              <span
                className="w-9 h-9 rounded-full bg-[#F7F6EF] text-[#6A695C] flex items-center justify-center"
                title={`TikTok ${SITE_INFO.tiktokHandle}`}
                aria-label="TikTok"
              >
                <TikTokIcon className="w-[18px] h-[18px]" />
              </span>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-[#F7F6EF]/35 mt-14 mb-10" />

        {/* 3-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {FOOTER_COLUMNS.map((col, idx) => (
            <div key={col.heading} className="relative">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-2xl md:text-[28px] font-normal tracking-[0.04em] uppercase text-[#F7F6EF]">
                  {col.heading}
                </h3>
                {idx < FOOTER_COLUMNS.length - 1 && (
                  <span className="hidden sm:inline font-serif-editorial text-xl opacity-50">
                    /
                  </span>
                )}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className={`font-serif-editorial text-lg text-[#F7F6EF]/90 hover:text-[#F7F6EF] transition-colors ${
                        col.heading === 'DISCOVER' && link.label === 'Rooms'
                          ? 'underline underline-offset-4'
                          : 'hover:underline underline-offset-4'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Bar (plain sans-serif, matching Outbuildings) */}
        <div className="border-t border-[#F7F6EF]/35 mt-12 pt-6 font-sans text-[14px] text-[#F7F6EF]/85 space-y-1">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link to="/house-rules" className="hover:underline">
              House Rules &amp; Island Customs
            </Link>
            <Link to="/getting-here" className="hover:underline">
              Transfer &amp; Tax Guide
            </Link>
          </div>
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name} &middot; Operated by{' '}
            {SITE_INFO.operator} &middot; Sh. Kanditheemu, Maldives
          </p>
        </div>
      </div>
    </footer>
  );
}
