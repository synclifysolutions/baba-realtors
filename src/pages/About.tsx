import { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import mdImage from "../assets/md.jpg";
import babaLogo from "../assets/babalogo.png";
import TrustSection from "@/components/TrustSection";
import { Helmet } from 'react-helmet-async';

export default function AboutPage() {
  const milestones = [
    {
      year: "2016",
      title: "Foundation of Vision",
      desc: "Laid the groundwork for a transparent and value-driven real estate brand focused on long-term growth and customer trust."
    },
    {
      year: "2018",
      title: "Expanding Strategic Footprint",
      desc: "Identified high-growth corridors and launched premium plotted developments in carefully selected emerging locations."
    },
    {
      year: "2020",
      title: "Delivering Landmark Communities",
      desc: "Successfully handed over hundreds of premium plots, creating secure and well-planned communities for modern families."
    },
    {
      year: "2023",
      title: "Excellence & Recognition",
      desc: "Earned strong client confidence and industry recognition for quality planning, legal clarity, and ethical practices."
    },
    {
      year: "2026",
      title: "Future-Ready Developments",
      desc: "Pioneering sustainable, infrastructure-rich projects designed to create lasting value for generations to come."
    }
  ];

  const circleRefs = useRef([]);
  const [visible, setVisible] = useState([]);

  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const target = entry.target as HTMLElement;
        const index = parseInt(target.dataset.index || "0", 10);

        if (entry.isIntersecting) {
          setVisible((prev) => {
            const updated = [...prev];
            updated[index] = true;
            return updated;
          });
        } else {
          setVisible((prev) => {
            const updated = [...prev];
            updated[index] = false;
            return updated;
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  circleRefs.current.forEach((el) => {
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}, []);
  return (
    <main className="bg-white">
      <Helmet>
        <title>DTCP Approved Plots in Ambattur | Baba Realtors</title>
        <meta name="description" content="Looking for premium plots in Ambattur? Baba Realtors offers the best DTCP approved land and gated community layouts for your dream home or investment." />
      </Helmet>
      {/* ================= HERO SECTION ================= */}
      <section className="pt-40 pb-32 bg-navy blueprint-overlay relative overflow-hidden text-white">
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            {/* MD IMAGE */}
            <ScrollReveal>
              <div>
                <div className="border-2 border-gold p-2 inline-block transition duration-500">
                  <img
                    src={mdImage}
                    alt="Managing Director"
                    className="w-full max-w-md h-[500px] object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="mt-6">
                  <h3 className="text-2xl font-semibold tracking-wide">
                    Mr. G. LOGESH DHARANI RAJA
                  </h3>
                  <p className="text-gold mt-1 uppercase tracking-widest text-sm">
                    Founder & Managing Director
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Company Info */}
            <ScrollReveal>
              <div>
                {/* Added more bottom margin here so the logo has room to breathe */}
                <p className="text-gold uppercase tracking-[4px] mb-12 md:mb-16 text-sm">
                  About The Company
                </p>

                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                  BABA{" "}
                  <span className="whitespace-nowrap">
                    REALTO
                    <span className="relative inline-block">
                      {/* Changed -top to bottom-full to strictly prevent overlap */}
                      <span className="absolute bottom-full mb-1 md:mb-4 left-1/2 -translate-x-1/2">
                        <img
                          src={babaLogo}
                          alt="logo"
                          className="w-14 md:w-[95px] max-w-none"
                        />
                      </span>
                      RS
                    </span>
                  </span>
                </h1>

                <div className="w-20 h-[2px] bg-gold mb-10"></div>

                <p className="text-white/80 leading-relaxed mb-6 text-lg">
                  We are committed to building trust and excellence in premium plotted developments.
                  Every project is designed for transparency, strategic growth, and long-term value.
                </p>

                <p className="text-white/80 leading-relaxed text-lg">
                  Our team focuses on delivering sustainable communities where families can thrive and investments grow over time.
                </p>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
      
      {/* ================= STEPPED TIMELINE ================= */}
      <section className="py-32 bg-white text-black">
        <div className="container mx-auto px-6 max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-20">
              <p className="text-gold uppercase tracking-[4px] text-sm mb-4">
                Our Evolution
              </p>
              <h2 className="text-4xl font-bold">
                Growth Journey
              </h2>
              <div className="w-20 h-[2px] bg-gold mx-auto mt-6"></div>
            </div>
          </ScrollReveal>

          <div className="space-y-16">
            {milestones.map((item, index) => (
              <div
                key={item.year}
                className={`flex items-center gap-10
                  ${index === 1 ? "md:ml-24" : ""}
                  ${index === 2 ? "md:ml-48" : ""}
                  ${index === 3 ? "md:ml-72" : ""}
                  ${index === 4 ? "md:ml-96" : ""}
                `}
              >
                {/* Rolling Circle */}
                <div
                  ref={(el) => (circleRefs.current[index] = el)}
                  data-index={index}
                  className={`w-28 h-28
                    ${index % 2 === 0 ? "bg-navy" : "bg-gold"}
                    text-white flex items-center justify-center
                    text-xl font-bold rounded-full shadow-xl
                    ${visible[index] ? "timeline-roll" : ""}
                  `}
                >
                  {item.year}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-2xl font-semibold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 max-w-xl">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustSection />

    </main>
  );
}