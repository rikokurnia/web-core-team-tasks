import type { SVGProps } from "react";

export function CapsuleLogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <radialGradient id="cap-front" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EDF3FA" />
        </radialGradient>
        <radialGradient id="cap-back" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#E4E6E8" />
          <stop offset="100%" stopColor="#C8CCD2" />
        </radialGradient>
      </defs>
      {/* Upper-left pure white sphere */}
      <circle cx="11.5" cy="11.5" r="7.5" fill="url(#cap-front)" />
      {/* Lower-right overlapping warm-silver sphere */}
      <circle cx="16.5" cy="16.5" r="7.5" fill="url(#cap-back)" fillOpacity="0.92" />
    </svg>
  );
}

export function AppleMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M16.52 12.66c-.03-2.55 2.08-3.78 2.18-3.84-1.19-1.74-3.04-1.97-3.69-2-1.56-.16-3.07.93-3.86.93-.8 0-2.02-.91-3.33-.88-1.71.03-3.29 1-4.17 2.53-1.79 3.1-.46 7.68 1.28 10.19.85 1.23 1.86 2.61 3.19 2.56 1.28-.05 1.77-.83 3.32-.83 1.54 0 1.99.83 3.34.8 1.38-.02 2.26-1.25 3.1-2.49.98-1.43 1.38-2.82 1.4-2.89-.03-.01-2.69-1.03-2.72-4.08h-.04zM13.99 4.97c.71-.86 1.19-2.05 1.06-3.25-1.02.04-2.27.68-3 1.54-.65.75-1.22 1.97-1.07 3.13 1.14.09 2.31-.58 3.01-1.42z" />
    </svg>
  );
}

export function UsaFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 26"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <clipPath id="usa-clip">
        <rect width="36" height="26" rx="4" />
      </clipPath>
      <g clipPath="url(#usa-clip)">
        <rect width="36" height="26" fill="#FFFFFF" />
        <rect y="0" width="36" height="2" fill="#D82635" />
        <rect y="4" width="36" height="2" fill="#D82635" />
        <rect y="8" width="36" height="2" fill="#D82635" />
        <rect y="12" width="36" height="2" fill="#D82635" />
        <rect y="16" width="36" height="2" fill="#D82635" />
        <rect y="20" width="36" height="2" fill="#D82635" />
        <rect y="24" width="36" height="2" fill="#D82635" />
        <rect width="16" height="14" fill="#1D428A" />
        {/* Crisp star grid */}
        <g fill="#FFFFFF">
          <circle cx="3" cy="2.8" r="0.85" />
          <circle cx="6.3" cy="2.8" r="0.85" />
          <circle cx="9.6" cy="2.8" r="0.85" />
          <circle cx="13" cy="2.8" r="0.85" />
          <circle cx="4.65" cy="5.4" r="0.85" />
          <circle cx="8" cy="5.4" r="0.85" />
          <circle cx="11.35" cy="5.4" r="0.85" />
          <circle cx="3" cy="8" r="0.85" />
          <circle cx="6.3" cy="8" r="0.85" />
          <circle cx="9.6" cy="8" r="0.85" />
          <circle cx="13" cy="8" r="0.85" />
          <circle cx="4.65" cy="10.6" r="0.85" />
          <circle cx="8" cy="10.6" r="0.85" />
          <circle cx="11.35" cy="10.6" r="0.85" />
        </g>
      </g>
    </svg>
  );
}

export function NorwayFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 26"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <clipPath id="norway-clip">
        <rect width="36" height="26" rx="4" />
      </clipPath>
      <g clipPath="url(#norway-clip)">
        <rect width="36" height="26" fill="#C8102E" />
        <rect x="9.5" y="0" width="6.5" height="26" fill="#FFFFFF" />
        <rect x="0" y="9.75" width="36" height="6.5" fill="#FFFFFF" />
        <rect x="11.2" y="0" width="3.1" height="26" fill="#00205B" />
        <rect x="0" y="11.45" width="36" height="3.1" fill="#00205B" />
      </g>
    </svg>
  );
}

export function JapanFlagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 26"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect width="36" height="26" rx="4" fill="#FFFFFF" stroke="#E5E9F0" />
      <circle cx="18" cy="13" r="6.2" fill="#BC002D" />
    </svg>
  );
}

export function FlightPlaneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.4c.72 0 1.3.58 1.3 1.3v5.15l6.82 4.18c.35.22.56.6.56 1.01v1.18c0 .44-.44.74-.85.59l-6.53-2.34v4.28l2.12 1.54c.22.16.35.42.35.69v.95c0 .37-.36.63-.71.52L12 20.48l-3.06.97c-.35.11-.71-.15-.71-.52v-.95c0-.27.13-.53.35-.69l2.12-1.54v-4.28l-6.53 2.34c-.41.15-.85-.15-.85-.59v-1.18c0-.41.21-.79.56-1.01l6.82-4.18V3.7c0-.72.58-1.3 1.3-1.3z" />
    </svg>
  );
}

export function BookingTicketIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="15" height="15" rx="3.5" fill="#1D88F5" />
      <rect x="5.5" y="6" width="9" height="2" rx="1" fill="#FFFFFF" />
      <rect x="5.5" y="9.5" width="6.5" height="1.7" rx="0.85" fill="#D5EAFF" />
      <rect x="5.5" y="12.6" width="4.5" height="1.7" rx="0.85" fill="#D5EAFF" />
    </svg>
  );
}

export function DocumentPhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect x="4.5" y="1.8" width="11" height="16.4" rx="2.8" fill="#1D88F5" />
      <rect x="6.4" y="4.2" width="7.2" height="10.2" rx="1.2" fill="#E8F4FF" />
      <circle cx="10" cy="16.1" r="0.85" fill="#FFFFFF" />
    </svg>
  );
}
