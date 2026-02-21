import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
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
    highlight: "DTCP Approved · EB Line · 40ft Roads",
  },
  {
    id: "heritage-gardens",
    name: "Heritage Gardens",
    location: "IT Expressway, 18 km from Tech Park",
    image: layout2,
    totalPlots: 240,
    startPrice: "₹24 Lakhs",
    highlight: "RERA Registered · Bank Loan Approved",
  },
  {
    id: "meridian-valley",
    name: "Meridian Valley",
    location: "Outer Ring Road, Near Proposed Metro",
    image: layout3,
    totalPlots: 320,
    startPrice: "₹32 Lakhs",
    highlight: "DTCP + RERA · Gated Community · Park",
  },
];

export default function FeaturedLayouts() {
  return (
    <section className="py-24 bg-navy overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Heading Animation */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: false, amount: 0.3 }}  // 👈 runs every time
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-semibold text-offwhite">
            Discover Our Premium Gated Communities
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {layouts.map((layout, i) => (
            <motion.div
              key={layout.id}
              initial={{ opacity: 0, x: 150 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: i * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}  // 👈 runs every time
              className="bg-white rounded-xl overflow-hidden shadow-lg"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={layout.image}
                  alt={layout.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#0B1F3A]">
                  {layout.name}
                </h3>

                <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                  <MapPin className="w-4 h-4 text-[#0B1F3A]" />
                  {layout.location}
                </p>

                <p className="text-sm text-gray-600 mt-2">
                  {layout.highlight}
                </p>

                <div className="flex justify-between mt-4">
                  <div>
                    <p className="text-xs text-gray-500">Plots</p>
                    <p className="font-semibold">{layout.totalPlots}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Starting</p>
                    <p className="font-semibold text-[#0B1F3A]">
                      {layout.startPrice}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/layouts/${layout.id}`}
                  className="mt-5 flex items-center justify-center gap-2 bg-[#0B1F3A] text-white py-3 rounded hover:opacity-90 transition"
                >
                  Explore Layout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}