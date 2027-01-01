export default function BrandLogo({ showSubtitle = true, light = false }) {
  return (
    <span className="brand-link">
      <svg
        className="brand-mark"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ssShield" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={light ? '#10B981' : '#0F3D2E'} />
            <stop offset="100%" stopColor={light ? '#059669' : '#0A6A4B'} />
          </linearGradient>
        </defs>
        <path
          d="M32 4L10 13.5V29.5C10 44.3 19.4 55.9 32 60C44.6 55.9 54 44.3 54 29.5V13.5L32 4Z"
          fill="url(#ssShield)"
        />
        <path
          d="M32 8.2L14 16V29.4C14 41.7 21.6 51.6 32 55.3C42.4 51.6 50 41.7 50 29.4V16L32 8.2Z"
          stroke={light ? '#D1FAE5' : '#34D399'}
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <path
          d="M17.5 33H24L27.5 23L32.2 41L36.5 28L39.5 33H46.5"
          stroke={light ? '#062117' : '#6EE7B7'}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-text-wrap">
        <span className="brand-name">
          Steroid<span>Safe</span>
        </span>
        {showSubtitle && <span className="brand-sub">Awareness &amp; Safe Fitness</span>}
      </span>
    </span>
  );
}
