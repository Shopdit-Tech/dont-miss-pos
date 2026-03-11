export const DoodleCheckbox = ({ checked, onChange }: { checked: boolean; onChange?: () => void }) => (
  <button
    onClick={onChange}
    className="w-5 h-5 border-2 border-paper-ink rounded flex items-center justify-center hover:bg-paper-highlight/30 transition-colors"
  >
    {checked && (
      <svg className="w-4 h-4 animate-check-mark" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M3 8 L6 11 L13 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )}
  </button>
);

export const DoodleDivider = () => (
  <svg className="w-full h-2" viewBox="0 0 200 8" preserveAspectRatio="none">
    <path
      d="M0,4 Q10,2 20,4 T40,4 T60,4 T80,4 T100,4 T120,4 T140,4 T160,4 T180,4 T200,4"
      stroke="currentColor"
      strokeWidth="1"
      fill="none"
      className="text-paper-line"
      strokeDasharray="2,3"
    />
  </svg>
);

export const DoodleStamp = ({ text, className = '' }: { text: string; className?: string }) => (
  <div className={`inline-block ${className}`}>
    <div className="relative px-4 py-2 border-3 border-paper-stamp rounded-md transform -rotate-3 animate-stamp-press">
      <span className="font-handwritten text-paper-stamp font-bold uppercase tracking-wide text-sm">
        {text}
      </span>
      <div className="absolute inset-0 border-3 border-paper-stamp rounded-md transform rotate-1 -z-10 opacity-40" />
    </div>
  </div>
);

export const WeatherDoodle = () => {
  const now = new Date();
  const hour = now.getHours();
  const isSunny = hour >= 6 && hour < 18;
  
  return (
    <div className="inline-flex items-center gap-1.5 text-paper-brown">
      {isSunny ? (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
        </svg>
      ) : (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15.9A9 9 0 1 1 9.5 3a7 7 0 0 1 11.5 12.9z" />
        </svg>
      )}
      <span className="text-xs font-handwritten">
        {isSunny ? 'sunny ☀️' : 'night 🌙'}
      </span>
    </div>
  );
};

export const CoffeeDoodle = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </svg>
);

export const HeartDoodle = ({ filled = false }: { filled?: boolean }) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export const StarDoodle = ({ filled = false }: { filled?: boolean }) => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const TapeDoodle = ({ className = '' }: { className?: string }) => (
  <div className={`absolute w-16 h-6 bg-paper-highlight/60 border border-paper-line/30 transform -rotate-6 ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
  </div>
);
