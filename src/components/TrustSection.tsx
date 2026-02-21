import { motion } from "framer-motion";
import { FileCheck, MapPin, TrendingUp, BadgeCheck } from "lucide-react";

const items = [
  {
    title: "Clear Documentation",
    text: "Verified titles and legally structured developments.",
    icon: FileCheck,
  },
  {
    title: "Strategic Locations",
    text: "Prime areas with strong infrastructure growth.",
    icon: MapPin,
  },
  {
    title: "Enduring Value",
    text: "Projects built for long-term appreciation.",
    icon: TrendingUp,
  },
  {
    title: "Transparent Pricing",
    text: "Clear pricing with no hidden charges.",
    icon: BadgeCheck,
  },
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-white text-center overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            Why Choose Baba Realtors
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-navy mb-14">
            Built on Trust. Designed for Growth.
          </h2>
        </motion.div>

        {/* Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: false }}
                whileHover={{ y: -8 }}
                className="h-full bg-navy rounded-xl p-8 flex flex-col items-center shadow-md hover:shadow-2xl transition-all duration-300"
              >
                {/* Icon with pop effect */}
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.2 + 0.2, duration: 0.5 }}
                  viewport={{ once: false }}
                  className="mb-5"
                >
                  <Icon className="w-10 h-10 text-gold" />
                </motion.div>

                <h3 className="text-lg font-semibold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-white/70">
                  {item.text}
                </p>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}