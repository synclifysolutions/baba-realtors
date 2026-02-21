import { useEffect, useState } from "react";
import babaLogo from "../assets/babalogo.png"; // adjust path if needed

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

        {/* ✅ BIG COMPANY LOGO */}
        <div className="bg-white rounded-lg px-6 py-4 shadow-gold animate-pulse">
          <img
            src={babaLogo}
            alt="Baba Realtors Logo"
            className="h-24 w-auto object-contain"
          />
        </div>

        {/* Company Name */}
        <div className="text-center">
          <h1 className="font-display text-3xl font-semibold text-offwhite tracking-wide">
            BABA
          </h1>
          <p className="font-body text-gold text-xs tracking-[0.3em] uppercase mt-1">
            REALTORS
          </p>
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