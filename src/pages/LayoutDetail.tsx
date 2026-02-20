import { useParams, Link } from "react-router-dom";
import {
  MapPin, Download, Phone, Calendar, CheckCircle2,
  Zap, Droplets, Shield, TreePine, Lightbulb, Car
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import layout1 from "@/assets/layout-1.jpg";
import layout2 from "@/assets/layout-2.jpg";
import layout3 from "@/assets/layout-3.jpg";
import type { LucideIcon } from "lucide-react";

interface LayoutInfo {
  name: string;
  location: string;
  approval: string;
  status: "open" | "limited" | "soldout";
  statusLabel: string;
  image: string;
  plotSizes: string[];
  priceRange: string;
  totalPlots: number;
  nearbyLandmarks: string[];
  amenities: { icon: LucideIcon; label: string }[];
}

const layoutData: Record<string, LayoutInfo> = {
  "sunrise-enclave": {
    name: "Sunrise Enclave",
    location: "NH-48 Corridor, 32 km from City Centre, Chennai",
    approval: "DTCP Approved",
    status: "open",
    statusLabel: "Open for Booking",
    image: layout1,
    plotSizes: ["1200 sqft", "1500 sqft", "2400 sqft"],
    priceRange: "₹18 Lakhs – ₹42 Lakhs",
    totalPlots: 180,
    nearbyLandmarks: [
      "Proposed SIPCOT IT Park (3 km)",
      "NH-48 Highway (0.5 km)",
      "Kancheepuram Town (8 km)",
      "Ponneri Rly. Station (5 km)",
    ],
    amenities: [
      { icon: Car,       label: "40ft BT Roads" },
      { icon: Zap,       label: "EB Line Provision" },
      { icon: Droplets,  label: "Water Facility" },
      { icon: Shield,    label: "Compound Wall" },
      { icon: TreePine,  label: "Central Park" },
      { icon: Lightbulb, label: "Street Lights" },
    ],
  },
  "heritage-gardens": {
    name: "Heritage Gardens",
    location: "IT Expressway, 18 km from Tech Park, Chennai",
    approval: "RERA Registered",
    status: "limited",
    statusLabel: "Limited Availability",
    image: layout2,
    plotSizes: ["1500 sqft", "2000 sqft", "3000 sqft"],
    priceRange: "₹24 Lakhs – ₹68 Lakhs",
    totalPlots: 240,
    nearbyLandmarks: [
      "Chennai-Bangalore Expressway (1 km)",
      "Oragadam Industrial Hub (4 km)",
      "GST Road (2 km)",
      "Vandalur Zoo (6 km)",
    ],
    amenities: [
      { icon: Car,       label: "40ft / 30ft Roads" },
      { icon: Zap,       label: "EB Connection" },
      { icon: Droplets,  label: "Bore Well" },
      { icon: Shield,    label: "Gated Entry" },
      { icon: TreePine,  label: "Landscaped Park" },
      { icon: Lightbulb, label: "Solar Street Lights" },
    ],
  },
  "meridian-valley": {
    name: "Meridian Valley",
    location: "Outer Ring Road, Near Proposed Metro, Chennai",
    approval: "DTCP + RERA",
    status: "open",
    statusLabel: "Open for Booking",
    image: layout3,
    plotSizes: ["1200 sqft", "1800 sqft", "2400 sqft", "4800 sqft"],
    priceRange: "₹32 Lakhs – ₹1.5 Cr",
    totalPlots: 320,
    nearbyLandmarks: [
      "Proposed Metro Station (1.2 km)",
      "Outer Ring Road (0.3 km)",
      "Chennai Airport (22 km)",
      "IT Corridor (9 km)",
    ],
    amenities: [
      { icon: Car,       label: "60ft / 40ft Roads" },
      { icon: Zap,       label: "Underground EB" },
      { icon: Droplets,  label: "Municipal Water" },
      { icon: Shield,    label: "24/7 Security" },
      { icon: TreePine,  label: "Jogging Track & Park" },
      { icon: Lightbulb, label: "LED Street Lights" },
    ],
  },
};

const statusClass = {
  open:    "badge-open",
  limited: "badge-limited",
  soldout: "badge-soldout",
};

export default function LayoutDetail() {
  const { id }  = useParams<{ id: string }>();
  const layout  = layoutData[id ?? ""] ?? layoutData["sunrise-enclave"];

  return (
    <main className="pt-24 bg-offwhite min-h-screen">
      {/* Hero banner */}
      <section className="relative h-[50vh] min-h-[340px] overflow-hidden">
        <img
          src={layout.image}
          alt={`${layout.name} aerial master plan`}
          className="w-full h-full object-cover ken-burns"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className={`text-xs font-body font-semibold px-3 py-1 rounded-full mb-4 ${statusClass[layout.status]}`}>
            {layout.statusLabel}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-offwhite mb-3">
            {layout.name}
          </h1>
          <p className="flex items-center gap-2 text-offwhite/70 font-body text-sm">
            <MapPin className="w-4 h-4 text-gold" />
            {layout.location}
          </p>
          <div className="mt-4 inline-block bg-gold-gradient text-navy text-xs font-body font-semibold px-4 py-1.5 rounded-full">
            {layout.approval}
          </div>
        </div>
      </section>

      {/* Sticky top bar */}
      <div className="sticky top-[73px] z-30 bg-navy/95 backdrop-blur-md border-b border-gold/10">
        <div className="container mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-6">
            <div>
              <div className="text-offwhite/50 text-xs font-body">Total Plots</div>
              <div className="font-display font-semibold text-offwhite">{layout.totalPlots}</div>
            </div>
            <div>
              <div className="text-offwhite/50 text-xs font-body">Price Range</div>
              <div className="font-display font-semibold text-gold">{layout.priceRange}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="flex items-center gap-2 font-body font-semibold text-sm bg-gold-gradient text-navy px-5 py-2.5 rounded hover:opacity-90 transition-all"
            >
              <Calendar className="w-4 h-4" /> Schedule Site Visit
            </Link>
            <Link
              to="/contact"
              className="font-body font-semibold text-sm border border-gold/40 text-gold px-5 py-2.5 rounded hover:bg-gold/10 transition-all"
            >
              Enquiry Now
            </Link>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left */}
          <div className="lg:col-span-2 flex flex-col gap-12">

            {/* Plot Sizes */}
            <ScrollReveal>
              <div>
                <p className="section-label mb-3">Available Plot Sizes</p>
                <div className="gold-divider mb-6" />
                <div className="flex flex-wrap gap-3">
                  {layout.plotSizes.map((size) => (
                    <div
                      key={size}
                      className="border border-gold/30 rounded-lg px-5 py-3 text-center hover:border-gold hover:shadow-gold transition-all duration-300 glass-card"
                    >
                      <div className="font-display font-semibold text-navy text-lg">{size}</div>
                      <div className="font-body text-xs text-muted-foreground mt-0.5">Plot Size</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Amenities */}
            <ScrollReveal>
              <div>
                <p className="section-label mb-3">Amenities & Infrastructure</p>
                <div className="gold-divider mb-6" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {layout.amenities.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 glass-card rounded-xl p-4 border border-gold/10 hover:border-gold/30 transition-all duration-300"
                    >
                      <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-gold" />
                      </div>
                      <span className="font-body text-sm font-medium text-navy">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Nearby Landmarks */}
            <ScrollReveal>
              <div>
                <p className="section-label mb-3">Nearby Landmarks</p>
                <div className="gold-divider mb-6" />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {layout.nearbyLandmarks.map((lm) => (
                    <li key={lm} className="flex items-center gap-3 font-body text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0" />
                      {lm}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Map placeholder */}
            <ScrollReveal>
              <div>
                <p className="section-label mb-3">Location Map</p>
                <div className="gold-divider mb-6" />
                <div className="rounded-xl overflow-hidden border border-gold/20 h-64 bg-navy/5 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="w-10 h-10 text-gold mx-auto mb-3" />
                    <p className="font-display text-navy font-semibold">{layout.location}</p>
                    <p className="text-xs mt-2 font-body text-muted-foreground">Interactive map available on request</p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(layout.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block font-body text-sm bg-gold-gradient text-navy px-5 py-2 rounded font-semibold hover:opacity-90 transition-all"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-[140px]">
              <ScrollReveal>
                <div className="glass-card rounded-2xl p-7 border border-gold/20">
                  <h2 className="font-display text-xl font-semibold text-navy mb-2">
                    Interested in this Layout?
                  </h2>
                  <p className="font-body text-sm text-muted-foreground mb-6">
                    Our land investment experts will walk you through every detail.
                  </p>

                  <div className="flex flex-col gap-3">
                    <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 font-body font-semibold text-sm bg-gold-gradient text-navy py-3.5 rounded hover:opacity-90 transition-all"
                    >
                      <Phone className="w-4 h-4" /> Enquire Now
                    </Link>
                    <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 font-body font-semibold text-sm bg-navy text-offwhite py-3.5 rounded hover:bg-gold-gradient hover:text-navy transition-all duration-300"
                    >
                      <Calendar className="w-4 h-4" /> Schedule Site Visit
                    </Link>
                    <a
                      href="#"
                      className="flex items-center justify-center gap-2 font-body font-medium text-sm border border-gold/30 text-gold py-3.5 rounded hover:bg-gold/10 hover:border-gold transition-all"
                    >
                      <Download className="w-4 h-4" /> Download Brochure
                    </a>
                  </div>

                  <div className="mt-6 pt-5 border-t border-border flex flex-col gap-3">
                    {[
                      { label: "Price Range",  value: layout.priceRange },
                      { label: "Total Plots",  value: layout.totalPlots.toString() },
                      { label: "Approval",     value: layout.approval },
                      { label: "Status",       value: layout.statusLabel },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between text-sm">
                        <span className="font-body text-muted-foreground">{label}</span>
                        <span className="font-body font-medium text-navy">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
