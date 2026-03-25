import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Helmet } from 'react-helmet-async';

import kaanchiLogo from "@/assets/kaanchi-logo.png";
import kaanchiModelCity from "@/assets/kaanchi-model-city.png";
import greenfield from "@/assets/green-field-logo.png";
import kaanchisubamnagar from "@/assets/kaanchi-suban-nagar.png";
import thadshinamurthy from "@/assets/Thadshinamurthy.png";
import saravanagardern from "@/assets/saravana-garden.png";
type Status = "all" | "ongoing" | "completed" | "limited";

const allLayouts = [
  {
    id: "kaanchi-kaviya-garden",
    name: "Kaanchi Kaaviya Garden",
    location: "Near Kanchipuram – Pannapakkam Nedunchaalai",
    image: kaanchiLogo,
    status: "ongoing" as const,
    statusLabel: "Open",
  },
  {
    id: "kaanchi-model-city",
    name: "Kanchi Model City",
    location: "Ooveri - Kanchipuram",
    image: kaanchiModelCity,
    status: "ongoing" as const,
    statusLabel: "Open",
  },
  {
    id: "Vettri-Green-Field",
    name: "Vettri Green Field",
    location: "Parameshwaramangalam - Ranipet District",
    image: greenfield,
    status: "ongoing" as const,
    statusLabel: "Open",
  },
  {
    id: "kaanchi-subam-nagar",
    name: "Kanchi Subam Nagar",
    location: "Ooveri - Kanchipuram",
    image: kaanchisubamnagar,
    status: "ongoing" as const,
    statusLabel: "Open",
  },
  {
    id: "thadshinamurthynagar",
    name: "Guru Thadshinamurthy Nagar",
    location: "Govindhavadi - Kanchipuram",
    image: thadshinamurthy,
    status: "ongoing" as const,
    statusLabel: "Open",
  },
  {
    id: "saravanagardern",
    name: "Saravana Gardern",
    location: "Kodambakkam Village,Nemili-Arakkonam",
    image: saravanagardern,
    status: "ongoing" as const,
    statusLabel: "Open",
  },
];

export default function OurLayouts() {
  const [active] = useState<Status>("all");

  return (
    <main className="pt-24 min-h-screen bg-offwhite">
      <Helmet>
        <title>DTCP Approved Plots in Ambattur | Baba Realtors</title>
        <meta name="description" content="Looking for premium plots in Ambattur? Baba Realtors offers the best DTCP approved land and gated community layouts for your dream home or investment." />
      </Helmet>

      {/* Header with Blueprint Grid Background */}
      <section className="py-16 bg-navy blueprint-overlay relative overflow-hidden text-center">
        <div className="container mx-auto px-6 relative z-10">
          <p className="text-gold mb-3">Our Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-white">
            Explore Our Layouts
          </h1>
          <p className="text-white/70 mt-4 max-w-xl mx-auto">
            DTCP & RERA approved gated community plots across prime growth corridors — built on trust, designed for appreciation.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

            {allLayouts.map((layout, i) => (
              <ScrollReveal key={layout.id} delay={i * 100}>
                <div className="group bg-navy rounded-xl overflow-hidden h-full flex flex-col shadow-lg transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-gold/20">

                  {/* Image */}
                  <div className="h-72 flex items-center justify-center bg-white relative overflow-hidden">
                    <img
                      src={layout.image}
                      alt={layout.name}
                      className="max-h-full max-w-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">

                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-3 leading-snug transition-colors duration-300 group-hover:text-gold">
                      {layout.name}
                    </h2>

                    <p className="flex items-center gap-2 text-sm text-white/80 mb-6">
                      <MapPin className="w-4 h-4 text-gold" />
                      {layout.location}
                    </p>

                    <Link
                      to={`/layouts/${layout.id}`}
                      className="mt-auto w-full flex items-center justify-center gap-2 text-sm font-semibold bg-white text-navy py-3 rounded transition-all duration-300 group-hover:bg-gold group-hover:text-navy"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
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