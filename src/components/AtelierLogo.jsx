import React from 'react';

export default function AtelierLogo({ size = 30, showWordmark = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none group ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 drop-shadow-sm"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="18" fill="#14161b" />
        <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="17.25" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        <circle cx="24" cy="25" r="11" fill="#ff5a36" />
        <rect x="31" y="28" width="18" height="18" rx="5" fill="#007aff" transform="rotate(14 40 37)" />
        <path d="M15 49 L27 32 L39 49 Z" fill="#ffc53d" />
      </svg>
      {showWordmark && (
        <span className="font-extrabold text-[15px] tracking-tight" style={{ color: 'var(--ink-primary)' }}>
          Atelier
        </span>
      )}
    </span>
  );
}
