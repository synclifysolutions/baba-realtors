import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-20 bg-offwhite blueprint-overlay overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }} // 👈 runs every time
          className="bg-navy-gradient rounded-2xl p-10 md:p-16 text-center relative overflow-hidden border border-gold/20"
        >
          {/* Gold Corners */}
          <span className="absolute top-0 left-0 w-16 h-0.5 bg-gold-gradient" />
          <span className="absolute top-0 left-0 w-0.5 h-16 bg-gold-gradient" />
          <span className="absolute bottom-0 right-0 w-16 h-0.5 bg-gold-gradient" />
          <span className="absolute bottom-0 right-0 w-0.5 h-16 bg-gold-gradient" />

          {/* Small Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: false }}
            className="section-label mb-4"
          >
            Take the First Step
          </motion.p>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: false }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-offwhite max-w-2xl mx-auto leading-tight"
          >
            Own Your Land.{" "}
            <span className="text-gold-gradient">Secure Your Future.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: false }}
            className="font-body text-offwhite/65 text-base mt-4 max-w-xl mx-auto"
          >
            Schedule a free site visit today and experience your investment firsthand.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: false }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <Link
              to="/contact"
              className="flex items-center gap-2 font-body font-semibold text-sm bg-gold-gradient text-navy px-8 py-4 rounded shadow-gold hover:opacity-90 transition-all duration-300"
            >
              <Calendar className="w-4 h-4" />
              Schedule Site Visit
            </Link>

            <Link
              to="/layouts"
              className="font-body font-semibold text-sm border border-gold/50 text-gold px-8 py-4 rounded hover:bg-gold/10 hover:border-gold transition-all duration-300"
            >
              Explore All Plots
            </Link>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}