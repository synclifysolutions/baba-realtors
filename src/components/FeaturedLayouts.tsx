import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import layout1 from "@/assets/layout-1.jpg";
import layout2 from "@/assets/layout-2.jpg";
import layout3 from "@/assets/layout-3.jpg";

const layouts = [
  {
    id: "sunrise-enclave",
    name: "Sunrise Enclave",
    location: "NH-48 Corridor, 32 km from City Centre",
    image: layout1,
    totalPlots: 180,
    startPrice: "₹18 Lakhs",
    status: "open" as const,
    statusLabel: "Open",
    highlight: "DTCP Approved · EB Line · 40ft Roads",
  },
  {
    id: "heritage-gardens",
    name: "Heritage Gardens",
    location: "IT Expressway, 18 km from Tech Park",
    image: layout2,
    totalPlots: 240,
    startPrice: "₹24 Lakhs",
    status: "limited" as const,
    statusLabel: "Limited Availability",
    highlight: "RERA Registered · Bank Loan Approved",
  },
  {
    id: "meridian-valley",
    name: "Meridian Valley",
    location: "Outer Ring Road, Near Proposed Metro",
    image: layout3,
    totalPlots: 320,
    startPrice: "₹32 Lakhs",
    status: "open" as const,
    statusLabel: "Open",
    highlight: "DTCP + RERA · Gated Community · Park",
  },
];

const statusClass = {
  open:    "badge-open",
  limited: "badge-limited",
  soldout: "badge-soldout",
};

export default function FeaturedLayouts() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Blueprint overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--gold)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--gold)) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Featured Layouts</p>
            <div className="gold-divider mx-auto mb-6" />
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-offwhite max-w-2xl mx-auto leading-tight">
              Discover Our Premium Gated Communities
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {layouts.map(({ id, name, location, image, totalPlots, startPrice, status, statusLabel, highlight }, i) => (
            <ScrollReveal key={id} delay={i * 150}>
              <div className="layout-card bg-card rounded-xl overflow-hidden group border border-gold/10">
                {/* Image */}
                <div className="overflow-hidden h-56 relative">
                  <img
                    src={image}
                    alt={`${name} aerial layout view`}
                    className="card-image w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                  {/* Status badge */}
                  <span
                    className={`absolute top-3 right-3 text-xs font-body font-semibold px-3 py-1 rounded-full ${statusClass[status]}`}
                  >
                    {statusLabel}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-navy gold-underline">{name}</h3>
                  <p className="flex items-center gap-1.5 text-muted-foreground text-xs font-body mt-2">
                    <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                    {location}
                  </p>
                  <p className="text-xs font-body text-gold/80 mt-2">{highlight}</p>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div>
                      <div className="text-xs text-muted-foreground font-body">Total Plots</div>
                      <div className="font-display font-semibold text-navy">{totalPlots}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground font-body">Starting From</div>
                      <div className="font-display font-semibold text-gold">{startPrice}</div>
                    </div>
                  </div>

                  <Link
                    to={`/layouts/${id}`}
                    className="mt-5 w-full flex items-center justify-center gap-2 font-body font-semibold text-sm bg-navy text-offwhite py-3 rounded hover:bg-gold-gradient hover:text-navy transition-all duration-300 group/btn"
                  >
                    Explore Layout
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-12">
            <Link
              to="/layouts"
              className="inline-flex items-center gap-2 font-body font-semibold text-sm border border-gold/40 text-gold px-8 py-4 rounded hover:bg-gold/10 hover:border-gold transition-all duration-300"
            >
              View All Layouts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
