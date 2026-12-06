type Props = { className?: string; title?: string };

/** Logo Proximadeus : les 4 pétales s'ouvrent un à un au chargement. */
export function Logo({ className, title = "Proximadeus" }: Props) {
  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label={title}>
      <defs>
        <clipPath id="logo-frame">
          <rect x="3" y="3" width="58" height="58" rx="15" />
        </clipPath>
      </defs>
      <g clipPath="url(#logo-frame)" stroke="#06190F" strokeWidth="3.2">
        <rect width="64" height="64" fill="#FFFFFF" stroke="none" />
        <circle className="petal petal-1" cx="3" cy="3" r="28" fill="#A386E2" />
        <circle className="petal petal-2" cx="61" cy="3" r="28" fill="#237D52" />
        <circle className="petal petal-3" cx="61" cy="61" r="28" fill="#FFD866" />
        <circle className="petal petal-4" cx="3" cy="61" r="28" fill="#FFADAD" />
      </g>
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#06190F" strokeWidth="4.5" />
    </svg>
  );
}
