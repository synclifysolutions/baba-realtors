import { FileText, CreditCard, Navigation, Eye } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const pillars = [
  {
    icon: FileText,
    title: "Clear Documentation Support",
    desc: "Our legal team assists you through every step — from title verification to registration — ensuring zero ambiguity.",
  },
  {
    icon: CreditCard,
    title: "Bank Loan Assistance",
    desc: "Partnered with leading nationalized and private banks offering attractive plot loan rates with minimal documentation.",
  },
  {
    icon: Navigation,
    title: "Site Visit Assistance",
    desc: "Complimentary site visit arrangement from your nearest city on any working day. See your investment before you commit.",
  },
  {
    icon: Eye,
    title: "Transparent Pricing",
    desc: "No hidden charges. Our all-inclusive pricing model means you know exactly what you pay from day one.",
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden" id="about">
      {/* Decorative gold accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold-gradient" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--gold)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--gold)) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Trust & Transparency</p>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-offwhite max-w-2xl mx-auto leading-tight">
              Built on Trust. Designed for Long-Term Value.
            </h2>
            <p className="font-body text-offwhite/60 text-base mt-4 max-w-xl mx-auto leading-relaxed">
              18 years of delivering on our promises. Our investors keep returning — not just for plots, but for the experience of working with a team they trust.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon: Icon, title, desc }, i) => (
            <ScrollReveal key={title} delay={i * 120}>
              <div className="group glass-navy rounded-xl p-7 hover:border-gold/40 border border-gold/10 transition-all duration-500 h-full flex flex-col gap-4">
                <div className="w-12 h-12 rounded-lg border border-gold/30 flex items-center justify-center group-hover:bg-gold-gradient group-hover:border-transparent transition-all duration-400">
                  <Icon className="w-6 h-6 text-gold group-hover:text-navy transition-colors duration-400" />
                </div>
                <h3 className="font-display text-base font-semibold text-offwhite">{title}</h3>
                <p className="font-body text-sm text-offwhite/55 leading-relaxed">{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Stats band */}
        <ScrollReveal>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "18+", label: "Years in Business" },
              { num: "50+", label: "Completed Layouts" },
              { num: "5000+", label: "Plot Investors" },
              { num: "₹500Cr+", label: "Land Value Delivered" },
            ].map(({ num, label }) => (
              <div key={label} className="text-center border border-gold/10 rounded-xl py-6 px-4 glass-navy">
                <div className="font-display text-3xl font-bold text-gold-gradient">{num}</div>
                <div className="font-body text-offwhite/50 text-xs mt-2 tracking-wide uppercase">{label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
