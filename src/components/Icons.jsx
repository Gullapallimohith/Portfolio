import { WHO_I_AM } from '../data/portfolioData'

export function BrandLogo({ size = 32 }) {
  if (WHO_I_AM.photoSrc) {
    return (
      <img
        src={WHO_I_AM.photoSrc}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="brand-avatar-img"
        style={{ width: size, height: size }}
      />
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="brand-mark-svg"
    >
      <defs>
        <linearGradient id="gm-frame" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#525252" />
        </linearGradient>
        <linearGradient id="gm-fill" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E1E1E" />
          <stop offset="100%" stopColor="#0D0D0D" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="url(#gm-fill)"
        stroke="url(#gm-frame)"
        strokeWidth="2"
      />
      <path
        d="M21.8 19.3C20.7 17.2 18.8 16 16.5 16C12.8 16 10.4 19.1 10.4 24C10.4 28.9 12.8 32 16.6 32C19.8 32 22.1 29.7 22.2 26.1H17.1"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.6 32V16L31.6 25.5L37.6 16V32"
        stroke="#B3B3B3"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ProcessIcon({ type }) {
  switch (type) {
    case 'understand':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case 'design':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13" y="4" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <rect x="4" y="13" width="16" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      )
    case 'build':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 7.5L4 12L8.5 16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 7.5L20 12L15.5 16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.2 6L10.8 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )
    case 'test':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
  }
}

export function CapabilityIcon({ type }) {
  switch (type) {
    case 'frontend':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3 9H21" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 13L7 14.8L9 16.6M15 13L17 14.8L15 16.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'backend':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="16" height="5.5" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <rect x="4" y="13.5" width="16" height="5.5" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="7.5" cy="7.75" r="0.9" fill="currentColor" />
          <circle cx="7.5" cy="16.25" r="0.9" fill="currentColor" />
          <path d="M11 7.75H16.5M11 16.25H16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'databases':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 6.5V12C5 13.4 8.1 14.6 12 14.6C15.9 14.6 19 13.4 19 12V6.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 12V17.5C5 18.9 8.1 20.1 12 20.1C15.9 20.1 19 18.9 19 17.5V12" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      )
    case 'contracts':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5L19 7.5V16.5L12 20.5L5 16.5V7.5L12 3.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M5 7.5L12 11.5L19 7.5M12 11.5V20.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
  }
}

export function SkillIcon({ id }) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 12.5H16.5C16.5 12.5 16.5 16.5 12.2 16.5C8 16.5 8 12.5 8 12.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.5 13H18C19 13 19.6 13.6 19.6 14.5C19.6 15.4 19 16 18 16H16.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M11 6C12 7.4 9.6 8.8 10.7 10.3M14 6.5C14.9 7.7 12.8 8.9 13.8 10.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.5 19.5H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11.8 4.5C8.8 4.5 9 6 9 6V8.2H12.2V9H7.5C7.5 9 5 8.8 5 12C5 15.2 7.2 15 7.2 15H8.6V13.1C8.6 13.1 8.5 11 10.7 11H13.8C13.8 11 15.5 11 15.5 9.2V6.3C15.5 6.3 15.7 4.5 11.8 4.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12.2 19.5C15.2 19.5 15 18 15 18V15.8H11.8V15H16.5C16.5 15 19 15.2 19 12C19 8.8 16.8 9 16.8 9H15.4V10.9C15.4 10.9 15.5 13 13.3 13H10.2C10.2 13 8.5 13 8.5 14.8V17.7C8.5 17.7 8.3 19.5 12.2 19.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 11.2H12M9.75 11.2V16.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.8 12C16.3 11.4 15.6 11.1 14.8 11.1C13.8 11.1 13.2 11.7 13.2 12.4C13.2 13.2 14 13.5 15 13.8C16.2 14.1 17 14.5 17 15.4C17 16.3 16.1 16.9 14.9 16.9C13.9 16.9 13.1 16.5 12.6 15.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="8.2" ry="3.2" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="8.2" ry="3.2" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="8.2" ry="3.2" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )
    case 'springboot':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4L19 8V16L12 20L5 16V8L12 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8.2V12M12 12C9.5 12 8.6 14 10.8 15.9C13.1 16.9 15.5 14.9 15.2 12C15.1 10.2 13.7 8.8 12 8.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13 7L9 12.8H12L11 17L15 11.2H12L13 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )
    case 'mysql':
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.8" rx="6.5" ry="2.4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 6.8V12C5.5 13.3 8.4 14.4 12 14.4C15.6 14.4 18.5 13.3 18.5 12V6.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M5.5 12V17.2C5.5 18.5 8.4 19.6 12 19.6C15.6 19.6 18.5 18.5 18.5 17.2V12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'solidity':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4L7.5 11.8L12 9.2L16.5 11.8L12 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 20L7.5 12.2L12 14.8L16.5 12.2L12 20Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 10H10.7V12H8.5V10ZM11.3 10H13.5V12H11.3V10ZM14.1 10H16.3V12H14.1V10ZM11.3 7.5H13.5V9.5H11.3V7.5Z" fill="currentColor" />
          <path d="M4.8 13.2H17.8C18.6 13.2 19.5 12.6 20 11.7C19.4 11.1 18.6 11 18 11.2C17.9 10.3 17.3 9.7 16.7 9.4C16.2 10.2 16.3 11.3 16.8 12H4.8C4.5 14.9 6.5 18.2 11.1 18.2C15.4 18.2 18.2 16 18.8 13.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'tailwindcss':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7.5 10.5C8.3 7.8 10 6.5 12.5 6.5C15.6 6.5 16.2 8.7 17.8 9C18.8 9.2 19.7 8.8 20.5 7.8C19.7 10.5 18 11.8 15.5 11.8C12.4 11.8 11.8 9.6 10.2 9.3C9.2 9.1 8.3 9.5 7.5 10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M3.5 15.5C4.3 12.8 6 11.5 8.5 11.5C11.6 11.5 12.2 13.7 13.8 14C14.8 14.2 15.7 13.8 16.5 12.8C15.7 15.5 14 16.8 11.5 16.8C8.4 16.8 7.8 14.6 6.2 14.3C5.2 14.1 4.3 14.5 3.5 15.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7.5 16H16.8C18.7 16 20 14.7 20 13C20 11.4 18.8 10.2 17.3 10C16.8 7.5 14.6 5.8 12 5.8C9.2 5.8 7 7.9 6.8 10.6C5.3 11 4.2 12.3 4.2 13.8C4.2 15.1 5.3 16 7.5 16Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 18.8C10.4 20.1 13.8 20.1 16.8 18.7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'azure':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12.2 5L5 18.5H9.8L13.4 11.2L12.2 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 5L19 18.5H10.8L14.3 14.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'git':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11.2 4.8L4.8 11.2C4.3 11.7 4.3 12.5 4.8 13L11.2 19.4C11.7 19.9 12.5 19.9 13 19.4L19.4 13C19.9 12.5 19.9 11.7 19.4 11.2L13 4.8C12.5 4.3 11.7 4.3 11.2 4.8Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 8L12 10M12 10V15M12 10L15 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="10" r="1.2" fill="currentColor" />
          <circle cx="12" cy="15" r="1.2" fill="currentColor" />
          <circle cx="15" cy="13" r="1.2" fill="currentColor" />
        </svg>
      )
  }
}

export function PortraitPlaceholderIcon({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="17" r="7.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M10 40C10 32.8 16.3 28 24 28C31.7 28 38 32.8 38 40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function GitHubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function MailIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M4.5 7.5L12 13L19.5 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CopyIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5 15H4.5C3.7 15 3 14.3 3 13.5V4.5C3 3.7 3.7 3 4.5 3H13.5C14.3 3 15 3.7 15 4.5V5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function CheckIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5L9.5 17L19 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DownloadIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4V15M12 15L7.5 10.5M12 15L16.5 10.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 17.5V19C4.5 19.8 5.2 20.5 6 20.5H18C18.8 20.5 19.5 19.8 19.5 19V17.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ExternalArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5.833 14.167L14.167 5.833M14.167 5.833H7.5M14.167 5.833V12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PlusMinusIcon({ isOpen }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.5 10H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {!isOpen && <path d="M10 4.5V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
    </svg>
  )
}
