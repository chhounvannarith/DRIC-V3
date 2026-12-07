interface InstitutionCrestProps {
  className?: string;
  variant?: 'default' | 'light';
}

export function InstitutionCrest({
  className = 'w-10 h-10',
  variant = 'default',
}: InstitutionCrestProps) {
  const primary = variant === 'light' ? '#FFFFFF' : '#03409b';
  const accent = '#c71511';
  const innerBg = variant === 'light' ? '#03409b' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L41 9.5V23.5C41 33.8 33.6 41.9 24 45C14.4 41.9 7 33.8 7 23.5V9.5L24 3Z"
        fill={primary}
      />
      <path
        d="M24 6.5L37.5 11.7V23.4C37.5 31.8 31.6 38.4 24 41.2C16.4 38.4 10.5 31.8 10.5 23.4V11.7L24 6.5Z"
        fill={innerBg}
      />
      <path
        d="M24 11L33 17H15L24 11Z"
        fill={accent}
      />
      <rect x="16.5" y="19" width="3" height="12" rx="0.5" fill={primary} />
      <rect x="22.5" y="19" width="3" height="12" rx="0.5" fill={primary} />
      <rect x="28.5" y="19" width="3" height="12" rx="0.5" fill={primary} />
      <rect x="14.5" y="32.5" width="19" height="2.4" rx="0.5" fill={accent} />
    </svg>
  );
}
