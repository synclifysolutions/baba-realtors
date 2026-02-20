import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading]   = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => setVisible(false), 700);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-navy flex flex-col items-center justify-center transition-opacity duration-700 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--gold)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--gold)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative flex flex-col items-center gap-6">
        {/* Animated logo mark */}
        <div className="w-16 h-16 rounded-md bg-gold-gradient flex items-center justify-center shadow-gold animate-pulse">
          <svg viewBox="0 0 40 40" className="w-8 h-8 fill-navy" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 4L4 14v22h32V14L20 4zm0 4.5L32 16.5V32H8V16.5L20 8.5z" />
            <rect x="14" y="20" width="5" height="12" />
            <rect x="21" y="20" width="5" height="12" />
          </svg>
        </div>
        <div className="text-center">
          <h1 className="font-display text-3xl font-semibold text-offwhite tracking-wide">LandMark</h1>
          <p className="font-body text-gold text-xs tracking-[0.3em] uppercase mt-1">Estates</p>
        </div>
        {/* Gold loading bar */}
        <div className="w-48 h-0.5 bg-offwhite/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold-gradient rounded-full"
            style={{ animation: "goldBar 1.6s ease-out forwards" }}
          />
        </div>
        <style>{`
          @keyframes goldBar {
            from { width: 0%; }
            to   { width: 100%; }
          }
        `}</style>
      </div>
    </div>
  );
}
