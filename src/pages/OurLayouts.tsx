import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import layout1 from "@/assets/layout-1.jpg";
import layout2 from "@/assets/layout-2.jpg";
import layout3 from "@/assets/layout-3.jpg";

type Status = "all" | "ongoing" | "completed" | "limited";

const allLayouts = [
  {
    id: "sunrise-enclave",
    name: "Sunrise Enclave",
    location: "NH-48 Corridor, 32 km from City Centre",
    image: layout1,
    status: "ongoing" as const,
    statusLabel: "Open",
    desc: "A DTCP-approved gated community along the rapidly developing NH-48 growth corridor with wide roads and complete amenities.",
    approval: "DTCP Approved",
    plots: 180,
    size: "1200 – 2400 sqft",
    price: "From ₹18 Lakhs",
  },
  {
    id: "heritage-gardens",
    name: "Heritage Gardens",
    location: "IT Expressway, 18 km from Tech Park",
    image: layout2,
    status: "limited" as const,
    statusLabel: "Limited",
    desc: "Exclusive RERA-registered layout near the IT expressway with bank loan approval and premium gated infrastructure.",
    approval: "RERA Registered",
    plots: 240,
    size: "1500 – 3000 sqft",
    price: "From ₹24 Lakhs",
  },
  {
    id: "meridian-valley",
    name: "Meridian Valley",
    location: "Outer Ring Road, Near Proposed Metro",
    image: layout3,
    status: "ongoing" as const,
    statusLabel: "Open",
    desc: "Premium gated community plots located on the Outer Ring Road with proximity to the proposed metro corridor.",
    approval: "DTCP + RERA",
    plots: 320,
    size: "1200 – 4800 sqft",
    price: "From ₹32 Lakhs",
  },
  {
    id: "green-meadows",
    name: "Green Meadows",
    location: "Peri-Urban Zone, 45 km from CBD",
    image: layout1,
    status: "completed" as const,
    statusLabel: "Sold Out",
    desc: "Fully delivered layout with 100% site development, wide tar roads, EB connection, and a central park.",
    approval: "DTCP Approved",
    plots: 150,
    size: "1200 – 2400 sqft",
    price: "Sold Out",
  },
];

const filters: { label: string; value: Status }[] = [
  { label: "All Layouts", value: "all" },
  { label: "Ongoing",     value: "ongoing" },
  { label: "Limited",     value: "limited" },
  { label: "Completed",   value: "completed" },
];

const statusClass = {
  ongoing:   "badge-open",
  limited:   "badge-limited",
  completed: "badge-soldout",
};

export default function OurLayouts() {
  const [active, setActive] = useState<Status>("all");

  const filtered = active === "all"
    ? allLayouts
    : allLayouts.filter((l) => l.status === active);

  return (
    <main className="pt-24 min-h-screen bg-offwhite">
      {/* Page Header */}
      <section className="py-16 bg-navy relative overflow-hidden blueprint-overlay">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <p className="section-label mb-3">Our Portfolio</p>
          <div className="gold-divider mx-auto mb-6" />
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-offwhite">
            Explore Our Layouts
          </h1>
          <p className="font-body text-offwhite/65 mt-4 max-w-xl mx-auto text-base">
            DTCP & RERA approved gated community plots across prime growth corridors — built on trust, designed for appreciation.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="py-10 bg-offwhite sticky top-[73px] z-30 border-b border-border shadow-sm">
        <div className="container mx-auto px-6 flex flex-wrap gap-3 justify-center">
          {filters.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={`font-body text-sm font-medium px-5 py-2 rounded-full transition-all duration-300 ${
                active === value
                  ? "bg-gold-gradient text-navy shadow-gold"
                  : "border border-gold/30 text-navy hover:border-gold hover:text-gold"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((layout, i) => (
              <ScrollReveal key={layout.id} delay={i * 100}>
                <div className="layout-card bg-card rounded-xl overflow-hidden border border-gold/10 h-full flex flex-col">
                  {/* Image */}
                  <div className="overflow-hidden h-52 relative">
                    <img
                      src={layout.image}
                      alt={`${layout.name} master plan aerial view`}
                      className="card-image w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                    <span
                      className={`absolute top-3 right-3 text-xs font-body font-semibold px-3 py-1 rounded-full ${statusClass[layout.status]}`}
                    >
                      {layout.statusLabel}
                    </span>
                    <span className="absolute bottom-3 left-3 text-xs font-body bg-gold-gradient text-navy font-semibold px-3 py-1 rounded-full">
                      {layout.approval}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <h2 className="font-display text-xl font-semibold text-navy gold-underline">{layout.name}</h2>
                    <p className="flex items-center gap-1.5 text-muted-foreground text-xs font-body">
                      <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      {layout.location}
                    </p>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{layout.desc}</p>

                    <div className="mt-auto pt-4 border-t border-border grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="text-xs text-muted-foreground font-body">Plots</div>
                        <div className="font-display font-semibold text-navy text-sm">{layout.plots}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground font-body">Size</div>
                        <div className="font-display font-semibold text-navy text-sm">{layout.size}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground font-body">Price</div>
                        <div className="font-display font-semibold text-gold text-sm">{layout.price}</div>
                      </div>
                    </div>

                    <Link
                      to={`/layouts/${layout.id}`}
                      className="mt-3 w-full flex items-center justify-center gap-2 font-body font-semibold text-sm bg-navy text-offwhite py-3 rounded hover:bg-gold-gradient hover:text-navy transition-all duration-300 group"
                    >
                      View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
