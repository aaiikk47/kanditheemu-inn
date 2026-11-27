interface EmblemProps {
  className?: string;
}

/**
 * Geometric interlocking lattice emblem of Kanditheemu Inn (Est. 2024),
 * faithful to the carved reception plaque and circular seal.
 */
export function KanditheemuEmblem({ className = 'w-28 h-28' }: EmblemProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kanditheemu Inn geometric lattice emblem"
    >
      <g stroke="currentColor" strokeWidth="2.8" strokeLinecap="square">
        {/* Outer octagonal interlocking lattice */}
        <line x1="28" y1="36" x2="84" y2="36" />
        <line x1="84" y1="28" x2="84" y2="84" />
        <line x1="92" y1="84" x2="36" y2="84" />
        <line x1="36" y1="92" x2="36" y2="36" />

        {/* Rotated 45deg interlocking lattice */}
        <line x1="56" y1="18" x2="96" y2="58" />
        <line x1="102" y1="56" x2="62" y2="96" />
        <line x1="64" y1="102" x2="24" y2="62" />
        <line x1="18" y1="64" x2="58" y2="24" />
      </g>
    </svg>
  );
}

export function FooterPhoneIcon({ className = 'w-9 h-9' }: EmblemProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 16C11 12.686 15.029 10 20 10C24.971 10 29 12.686 29 16V18.5C29 19.328 28.328 20 27.5 20H24.5C23.672 20 23 19.328 23 18.5V16.5C23 15.672 21.657 15 20 15C18.343 15 17 15.672 17 16.5V18.5C17 19.328 16.328 20 15.5 20H12.5C11.672 20 11 19.328 11 18.5V16Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M13 20L10.5 28.5C10.224 29.439 10.928 30.4 11.906 30.4H28.094C29.072 30.4 29.776 29.439 29.5 28.5L27 20"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="24.5" r="2.8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function FooterMailIcon({ className = 'w-9 h-9' }: EmblemProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="11" width="28" height="18" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 12L20 22L34 12" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 28L15.5 19.5M34 28L24.5 19.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function FooterHouseIcon({ className = 'w-9 h-9' }: EmblemProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M7 19L20 9L33 19" stroke="currentColor" strokeWidth="1.2" />
      <rect x="10" y="19" width="20" height="13" stroke="currentColor" strokeWidth="1.2" />
      <rect x="17" y="23" width="6" height="9" stroke="currentColor" strokeWidth="1.2" />
      <line x1="13" y1="23" x2="15" y2="23" stroke="currentColor" strokeWidth="1.2" />
      <line x1="25" y1="23" x2="27" y2="23" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function FooterPinIcon({ className = 'w-9 h-9' }: EmblemProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 8C15.582 8 12 11.582 12 16C12 22 20 31 20 31C20 31 28 22 28 16C28 11.582 24.418 8 20 8Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="16" r="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
