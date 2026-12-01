function IconeBase({ children, className = "h-5 w-5", viewBox = "0 0 24 24" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export function IconeFestival({ className = "h-7 w-7" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
    >
      <circle cx="32" cy="34" r="22" fill="#fefce8" />
      <circle
        cx="32"
        cy="34"
        r="16"
        stroke="#dc2626"
        strokeWidth="2.5"
        strokeDasharray="4 3"
      />
      <path
        d="M32 7c5.5 0 9.8 3.4 11.4 8-4.1.6-8-1-11.4-3.7-3.4 2.7-7.3 4.3-11.4 3.7C22.2 10.4 26.5 7 32 7Z"
        fill="#166534"
      />
      <path
        d="M26.5 23v8.5a4 4 0 0 0 4 4V44m-5.5-21v6m5.5-6v6m7-6v21m0-21c2.5 0 4 2.2 4 5.2 0 2.8-1.4 4.8-4 5.1"
        stroke="#1c1917"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconeCalendario({ className }) {
  return (
    <IconeBase className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </IconeBase>
  );
}

export function IconeRelogio({ className }) {
  return (
    <IconeBase className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconeBase>
  );
}

export function IconeLocal({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </IconeBase>
  );
}

export function IconeIngresso({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V9Z" />
      <path d="M13 7v2m0 6v2m0-5v1" />
    </IconeBase>
  );
}

export function IconeSino({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </IconeBase>
  );
}

export function IconeMenu({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </IconeBase>
  );
}

export function IconeFechar({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </IconeBase>
  );
}

export function IconeSeta({ className }) {
  return (
    <IconeBase className={className}>
      <path d="m6 9 6 6 6-6" />
    </IconeBase>
  );
}

export function IconeCheck({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M20 6 9 17l-5-5" />
    </IconeBase>
  );
}

export function IconeTalheres({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M19 3v18M19 3c-2.5 0-4 2.5-4 6 0 2.8 1.4 4.5 4 4.8" />
    </IconeBase>
  );
}

export function IconeFogo({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M12 2c.5 4-3 5.5-3 9.5a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-5 0 2-1.5 3-2.5 3 .5-2.5 1-5-1.5-7.5Z" />
      <path d="M8.5 14.5A5.5 5.5 0 0 0 17.5 17" />
    </IconeBase>
  );
}

export function IconeTrofeu({ className }) {
  return (
    <IconeBase className={className}>
      <path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4M6 4h12v6a6 6 0 0 1-12 0V4ZM12 16v5M8 21h8" />
    </IconeBase>
  );
}
