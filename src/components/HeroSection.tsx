import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import heroAerial from "@/assets/hero-aerial.jpg";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src={heroAerial}
          alt="Aerial view of premium gated community plot layout"
          className="w-full h-full object-cover ken-burns"
        />
        {/* Dark navy gradient overlay */}
        <div className="absolute inset-0 bg-hero-overlay" />
        {/* Blueprint grid subtle overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--gold)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--gold)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Gold top accent line */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gold-gradient" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Label */}
        <p className="section-label mb-6 animate-fade-in-up delay-100">
          DTCP · RERA Approved · 100% Clear Titles
        </p>

        {/* Gold accent line */}
        <div className="mx-auto mb-6 h-0.5 bg-gold-gradient animate-gold-line" />

        {/* Main Headline */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-offwhite leading-tight tracking-wide animate-fade-in-up delay-200 max-w-4xl mx-auto">
          Invest in Land.
          <br />
          <em className="text-gold-gradient not-italic">Invest in Legacy.</em>
        </h1>

        <p className="font-body text-offwhite/75 text-base sm:text-lg md:text-xl mt-6 max-w-2xl mx-auto animate-fade-in-up delay-300 leading-relaxed">
          Premium DTCP-Approved Gated Community Plots in Prime Growth Corridors. 
          Own a piece of land that grows with every passing year.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-fade-in-up delay-400">
          <Link
            to="/layouts"
            className="font-body font-semibold text-sm tracking-wide bg-gold-gradient text-navy px-8 py-4 rounded shadow-gold hover:opacity-90 hover:scale-[1.02] transition-all duration-300 w-full sm:w-auto text-center"
          >
            View Available Plots
          </Link>
          <a
            href="#brochure"
            className="font-body font-semibold text-sm tracking-wide border border-gold/60 text-gold px-8 py-4 rounded hover:bg-gold/10 hover:border-gold transition-all duration-300 w-full sm:w-auto text-center"
          >
            Download Brochure
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 animate-fade-in-up delay-600">
          {[
            { num: "18+", label: "Years of Trust" },
            { num: "5000+", label: "Happy Investors" },
            { num: "50+", label: "Layouts Delivered" },
            { num: "100%", label: "Clear Titles" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold text-gold">{num}</div>
              <div className="font-body text-offwhite/60 text-xs mt-1 tracking-wide uppercase">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-scroll-bounce">
        <span className="font-body text-offwhite/50 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 text-gold" />
      </div>
    </section>
  );
}
