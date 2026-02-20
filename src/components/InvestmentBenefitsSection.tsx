import { Layers, BarChart2, RefreshCw, Lock, Package } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const benefits = [
  {
    icon: Layers,
    title: "Land is a Limited Resource",
    desc: "The total land supply is finite. As population and infrastructure expand, the value of well-located land invariably rises.",
  },
  {
    icon: Lock,
    title: "No Structural Depreciation",
    desc: "Unlike buildings, land does not deteriorate over time. Your asset remains intact and strengthens with age.",
  },
  {
    icon: BarChart2,
    title: "Long-Term Value Appreciation",
    desc: "Strategically located plots in growth corridors have consistently delivered superior returns over a 7–10 year period.",
  },
  {
    icon: RefreshCw,
    title: "Flexible Resale Opportunity",
    desc: "Land is universally understood and easy to liquidate. Sell when you want, at your terms, without structural complications.",
  },
  {
    icon: Package,
    title: "Safe & Tangible Asset",
    desc: "Unlike equities or digital assets, land is a physical, visible investment that can be walked on, surveyed, and secured.",
  },
];

export default function InvestmentBenefitsSection() {
  return (
    <section className="py-24 bg-offwhite-deep">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <ScrollReveal>
            <div>
              <p className="section-label mb-3">Investment Benefits</p>
              <div className="gold-divider mb-6" />
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy leading-tight mb-4">
                Why Land Remains the World's Most Secure Investment
              </h2>
              <p className="font-body text-muted-foreground text-base leading-relaxed mb-8">
                "Where Growth Meets Opportunity." Land in emerging corridors is the investment vehicle of choice for those who understand long-term wealth creation.
              </p>
              <blockquote className="border-l-2 border-gold pl-5 italic font-display text-lg text-navy/80">
                "Buy land — they're not making it any more."
                <footer className="font-body text-sm text-muted-foreground mt-2 not-italic">— Mark Twain</footer>
              </blockquote>
            </div>
          </ScrollReveal>

          {/* Right: benefit cards */}
          <div className="flex flex-col gap-4">
            {benefits.map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 100}>
                <div className="flex items-start gap-4 glass-card rounded-xl p-5 border border-gold/10 hover:border-gold/30 hover:shadow-gold transition-all duration-400 group">
                  <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-navy flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-400">
                    <Icon className="w-5 h-5 text-gold group-hover:text-navy transition-colors duration-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-navy">{title}</h3>
                    <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
