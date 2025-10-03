// src/components/icons.js
const Icon = ({ children }) => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="transition-all duration-300">
    {children}
  </svg>
);

const createIcon = (paths) => () => <Icon>{paths}</Icon>;

export const PhoneIcon = createIcon(
  <>
    <path d="M38.9 6.1h-21.8c-1.5 0-2.7 1.2-2.7 2.7v38.3c0 1.5 1.2 2.7 2.7 2.7h21.8c1.5 0 2.7-1.2 2.7-2.7V8.9c0-1.6-1.2-2.8-2.7-2.8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M25.7 7h5.4M28 44v.03" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15.2 39.8h25.6" stroke="currentColor" strokeWidth="2"/>
  </>
);

export const ComputerIcon = createIcon(
  <path d="M46.7 9.3H9.3c-1.3 0-2.3 1-2.3 2.3v23.4c0 1.3 1 2.3 2.3 2.3h37.4c1.3 0 2.3-1 2.3-2.3V11.7c0-1.3-1-2.4-2.3-2.4zM16.3 46.7h23.4M21 37.3v9.4M35 37.3v9.4M8 32h40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
);

export const WatchIcon = createIcon(
  <>
    <circle cx="28" cy="28" r="14" stroke="currentColor" strokeWidth="2"/>
    <rect x="22" y="6" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="22" y="42" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
  </>
);

export const CameraIcon = createIcon(
  <>
    <rect x="7" y="16" width="42" height="28" rx="4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="28" cy="30" r="8" stroke="currentColor" strokeWidth="2"/>
    <rect x="16" y="10" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="2"/>
  </>
);

export const HeadphoneIcon = createIcon(
  <>
    <path d="M14 32v-4c0-8.8 7.2-16 16-16s16 7.2 16 16v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <rect x="8" y="30" width="8" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
    <rect x="40" y="30" width="8" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
  </>
);

export const GameIcon = createIcon(
  <>
    <rect x="10" y="22" width="36" height="12" rx="3" stroke="currentColor" strokeWidth="2"/>
    <circle cx="19" cy="28" r="2" fill="currentColor"/>
    <circle cx="37" cy="28" r="2" fill="currentColor"/>
  </>
);