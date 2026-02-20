import { Shield, FileCheck, TrendingUp, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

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
    <section id="why-invest" className="py-24 bg-offwhite blueprint-overlay">
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Why Invest in Land</p>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-navy max-w-2xl mx-auto leading-tight">
              The Smartest Investment Has Always Been Land
            </h2>
            <p className="font-body text-muted-foreground text-base mt-4 max-w-xl mx-auto leading-relaxed">
              Unlike built structures, land never depreciates. It is limited, tangible, and grows in value as the world around it develops.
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
                <h3 className="font-display text-lg font-semibold text-navy">{title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
