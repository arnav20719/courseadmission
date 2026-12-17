export function BrandMark({ className = "w-8 h-8" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#0F5C56" />
      <path d="M16 7L26 12L16 17L6 12L16 7Z" fill="#FFFFFF" />
      <path d="M10 15.5V21C10 22.8 12.7 24.5 16 24.5C19.3 24.5 22 22.8 22 21V15.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25" cy="18.5" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

const iconBase = (size, className) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  className,
  "aria-hidden": true,
});

export function ChevronDownIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function SearchIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function MenuIcon({ size = 22, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

export function CloseIcon({ size = 20, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function MapPinIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function BuildingIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M4 21V5l8-3 8 3v16" />
      <path d="M9 21v-5h6v5" />
      <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01" strokeWidth="2.2" />
    </svg>
  );
}

export function BookOpenIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M2 5a2 2 0 0 1 2-2h6a3 3 0 0 1 2 .8A3 3 0 0 1 14 3h6a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-7a3 3 0 0 0-2 1 3 3 0 0 0-2-1H3a1 1 0 0 1-1-1V5Z" />
      <path d="M12 4v16" />
    </svg>
  );
}

export function CheckCircleIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </svg>
  );
}

export function PhoneIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function MailIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <rect x="2" y="4" width="20" height="16" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

export function MessageIcon({ size = 20, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 22, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.2c-.25.69-1.45 1.32-2 1.4-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.18.3.78 1.28 1.67 2.08 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.12.66-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.41Z" />
    </svg>
  );
}

export function ShieldIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function GraduationCapIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      <path d="M22 10v6" />
    </svg>
  );
}

export function CompassIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" />
    </svg>
  );
}

export function ClockIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function AwardIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
    </svg>
  );
}

export function BarChartIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M3 3v18h18" />
      <path d="M8 17v-5" />
      <path d="M13 17V8" />
      <path d="M18 17v-9" />
    </svg>
  );
}

export function SparkIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
    </svg>
  );
}

export function PlusIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 14, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export function LockIcon({ size = 14, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <rect x="4" y="11" width="16" height="10" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function SendIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

export function DownloadIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export function StethoscopeIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

export function CpuIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <rect x="4" y="4" width="16" height="16" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <rect x="2" y="7" width="20" height="14" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M2 13h20" />
    </svg>
  );
}

export function ScaleIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M12 3v18M5 7h14" />
      <path d="M5 7 2 14h6L5 7Z" />
      <path d="M19 7l-3 7h6l-3-7Z" />
      <path d="M8 21h8" />
    </svg>
  );
}

export function WalletIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <rect x="2" y="5" width="20" height="15" />
      <path d="M16 12h4v3h-4z" />
      <path d="M2 9h20" />
    </svg>
  );
}

export function FlaskIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M9 3h6M10 3v6l-5 9.5A1.5 1.5 0 0 0 6.3 21h11.4a1.5 1.5 0 0 0 1.3-2.5L14 9V3" />
      <path d="M7.5 15h9" />
    </svg>
  );
}

export function LeafIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function CodeIcon({ size = 18, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
      <path d="m14 4-4 16" />
    </svg>
  );
}

export function StarIcon({ size = 16, className = "" }) {
  return (
    <svg {...iconBase(size, className)}>
      <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />
    </svg>
  );
}
