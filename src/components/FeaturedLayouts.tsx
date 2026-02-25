import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import kaanchiLogo from "@/assets/kaanchi-logo.png";
import kaanchiModelCity from "@/assets/kaanchi-model-city.png";
import greenfield from "@/assets/green-field-logo.png";
import kaanchisubamnagar from "@/assets/kaanchi-suban-nagar.png";
import thadshinamurthy from "@/assets/Thadshinamurthy.png";

const layouts = [
  {
    id: "kaanchi-kaviya-garden",
    name: "Kaanchi Kaviya Garden",
    location: "Near Kanchipuram – Pannapakkam Nedunchaalai",
    image: kaanchiLogo,
    highlight: "DTCP Approved · Premium Residential Layout",
  },
  {
    id: "kaanchi-model-city",
    name: "Kaanchi Model City",
    location: "Ooveri - Kanchipuram",
    image: kaanchiModelCity,
    highlight: "Gated Community · Prime Growth Corridor",
  },
  {
    id: "Vettri-Green-Field",
    name: "Vettri Green Field",
    location: "Parameshwaramangalam - Ranipet District",
    image: greenfield,
    highlight: "DTCP Approved · Fast Developing Area",
  },
  {
    id: "kaanchi-subam-nagar",
    name: "Kaanchi Subam Nagar",
    location: "Ooveri - Kanchipuram",
    image: kaanchisubamnagar,
    highlight: "Affordable Premium Plots · Clear Title",
  },
  {
    id: "thadshinamurthynagar",
    name: "Guru Thadshinamurthy Nagar",
    location: "Govindhavadi - Kanchipuram",
    image: thadshinamurthy,
    highlight: "Peaceful Location · Investment Friendly",
  },
];

export default function FeaturedLayouts() {
  const featured = layouts.slice(0, 3);

  return (
    <section className="py-24 bg-navy overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-offwhite">
            Discover Our Premium Layouts
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {featured.map((layout, i) => (
            <motion.div
              key={layout.id}
              initial={{ opacity: 0, x: 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: i * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg 
                         flex flex-col h-full"
            >

              {/* Image */}
              <div className="h-64 flex items-center justify-center bg-white overflow-hidden">
                <img
                  src={layout.image}
                  alt={layout.name}
                  className="max-h-full max-w-full object-contain p-6 transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">

                <h3 className="text-xl font-semibold text-[#0B1F3A]">
                  {layout.name}
                </h3>

                <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                  <MapPin className="w-4 h-4 text-[#0B1F3A]" />
                  {layout.location}
                </p>

                <p className="text-sm text-gray-600 mt-3">
                  {layout.highlight}
                </p>

                {/* 👇 THIS FIXES ALIGNMENT */}
                <Link
                  to={`/layouts/${layout.id}`}
                  className="mt-auto flex items-center justify-center gap-2 bg-[#0B1F3A] text-white py-3 mt-6 rounded transition"
                >
                  Explore Layout
                  <ArrowRight className="w-4 h-4" />
                </Link>

              </div>
            </motion.div>
          ))}

        </div>

        {/* More Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="text-center mt-16"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-3 font-semibold hover:bg-white hover:text-navy transition"
          >
            View More Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}