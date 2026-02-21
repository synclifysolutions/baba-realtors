import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import heroAerial from "@/assets/hero-aerial.jpg";

/* ---------------- ANIMATION VARIANTS ---------------- */

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const letter = {
  hidden: {
    y: 80,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ---------------- COMPONENT ---------------- */

export default function HeroSection() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [animationKey, setAnimationKey] = useState(0);

  const { ref, inView } = useInView({
    threshold: 0.6,
    triggerOnce: false,
  });

  // Run animation on first load
  useEffect(() => {
    setAnimationKey((prev) => prev + 1);
  }, []);

  // Run animation every time section enters view
  useEffect(() => {
    if (inView) {
      setAnimationKey((prev) => prev + 1);
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={(e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        setPos({ x, y });
      }}
    >
      {/* Background */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        style={{ x: pos.x, y: pos.y }}
        className="absolute inset-0"
      >
        <img
          src={heroAerial}
          alt="Baba Realtors premium gated community layout"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
      </motion.div>

      {/* Gold Top Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className="absolute top-0 left-0 right-0 h-0.5 bg-gold-gradient origin-left"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
          transition={{ duration: 0.8 }}
          className="section-label mb-6"
        >
          BABA REALTORS · DTCP Approved · Trusted Since 2006
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          key={animationKey}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-offwhite leading-tight tracking-wide max-w-4xl mx-auto"
        >
          {/* BABA REALTORS */}
          {"BABA REALTORS".split("").map((char, index) => (
            <motion.span key={index} variants={letter} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}

          <br />

          {/* Building Tomorrow’s */}
          <span className="block text-gold-gradient mt-2">
            {"Building Tomorrow’s".split("").map((char, index) => (
              <motion.span key={index} variants={letter} className="inline-block">
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>

          {/* Landmarks */}
          <span className="block text-gold-gradient">
            {"Landmarks.".split("").map((char, index) => (
              <motion.span key={index} variants={letter} className="inline-block">
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Sub Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-body text-offwhite/75 text-base sm:text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          Discover premium gated community plots in fast-growing locations.
          Invest with confidence and secure your future.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link
            to="/layouts"
            className="font-body font-semibold text-sm tracking-wide bg-gold-gradient text-navy px-8 py-4 rounded shadow-gold hover:scale-[1.05] transition-all duration-300 w-full sm:w-auto text-center"
          >
            View Available Plots
          </Link>

          <a
            href="#brochure"
            className="font-body font-semibold text-sm tracking-wide border border-gold/60 text-gold px-8 py-4 rounded hover:bg-gold/10 hover:border-gold transition-all duration-300 w-full sm:w-auto text-center"
          >
            Download Brochure
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-offwhite/50 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-gold" />
      </motion.div>
    </section>
  );
}