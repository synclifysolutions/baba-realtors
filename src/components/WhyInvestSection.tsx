import { Shield, FileCheck, TrendingUp, MapPin } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

/* 🔢 Counter Component */
function Counter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return;

    let startTime = null;

    function animate(currentTime) {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;
      const percent = Math.min(progress / duration, 1);

      setCount(Math.floor(percent * end));

      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [start, end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/* Reasons Data */
const reasons = [
  {
    icon: FileCheck,
    title: "100% Clear Legal Titles",
    desc: "Every plot comes with verified, dispute-free legal documentation. Your investment is protected from day one.",
  },
  {
    icon: Shield,
    title: "DTCP / RERA Approved",
    desc: "All our layouts are approved by government authorities, ensuring complete transparency and zero compliance risk.",
  },
  {
    icon: MapPin,
    title: "Prime Growth Corridors",
    desc: "Strategically located near upcoming infrastructure hubs, IT parks, and arterial highways for maximum appreciation.",
  },
  {
    icon: TrendingUp,
    title: "High Appreciation Potential",
    desc: "Land in developing corridors has historically delivered 3–5x returns over a 7–10 year horizon.",
  },
];

export default function WhyInvestSection() {
  return (
    <>
      {/* ================= STATS SECTION ================= */}
      <section className="py-20 bg-navy text-offwhite relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-0.5 bg-gold-gradient" />

        <div className="container mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-12">
              Built on Trust. Proven by Numbers.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold">
                <Counter end={18} suffix="+" />
              </div>
              <p className="mt-3 text-sm uppercase tracking-wide text-offwhite/60">
                Years Experience
              </p>
            </div>

            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold">
                <Counter end={50} suffix="+" />
              </div>
              <p className="mt-3 text-sm uppercase tracking-wide text-offwhite/60">
                Projects Delivered
              </p>
            </div>

            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold">
                <Counter end={5000} suffix="+" />
              </div>
              <p className="mt-3 text-sm uppercase tracking-wide text-offwhite/60">
                Happy Investors
              </p>
            </div>

            <div>
              <div className="text-4xl md:text-5xl font-bold text-gold">
                <Counter end={100} suffix="%" />
              </div>
              <p className="mt-3 text-sm uppercase tracking-wide text-offwhite/60">
                Clear Titles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY INVEST SECTION ================= */}
      <section id="why-invest" className="py-24 bg-offwhite blueprint-overlay">
        <div className="container mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="section-label mb-3">Why Invest with Us</p>
              <div className="gold-divider mx-auto mb-6" />

              {/* 🔥 Updated Brand Heading */}
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-navy max-w-2xl mx-auto leading-tight">
                Why Investors Choose Baba Realtors
              </h2>

              <p className="font-body text-muted-foreground text-base mt-4 max-w-xl mx-auto leading-relaxed">
                At Baba Realtors, we don’t just sell plots — we create legally secure, 
                strategically located investments designed for long-term growth, 
                stability, and generational wealth creation.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 120}>
                <div className="group glass-card rounded-xl p-7 hover:shadow-gold transition-all duration-500 h-full flex flex-col gap-4 border border-gold/10 hover:border-gold/30">
                  <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-500">
                    <Icon className="w-6 h-6 text-gold group-hover:text-navy transition-colors duration-500" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}