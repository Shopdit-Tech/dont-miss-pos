export const PaperTexture = () => (
  <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
      <feColorMatrix values="0 0 0 0 0.55 0 0 0 0 0.45 0 0 0 0 0.33 0 0 0 0.08 0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
);

export const PaperBackground = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative bg-paper-cream ${className}`}>
    <PaperTexture />
    <div className="relative z-10">{children}</div>
  </div>
);
