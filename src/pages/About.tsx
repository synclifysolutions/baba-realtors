import { useEffect, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal"; // Your wrapper component
import mdImage from "../assets/md.jpg"; // relative path
import babaLogo from "../assets/babalogo.png"; // your logo
import TrustSection from "@/components/TrustSection";

export default function AboutPage() {
  const timeline = [
    { year: "2016", title: "Strategic Expansion", desc: "Entered high-demand areas with smart planning." },
    { year: "2018", title: "Compliance Excellence", desc: "Achieved full regulatory transparency and client trust." },
    { year: "2020", title: "Milestone Homes", desc: "Delivered over 500 premium plots to families." },
    { year: "2023", title: "Award Recognition", desc: "Acknowledged for sustainable, high-quality developments." },
    { year: "2026", title: "Future Vision", desc: "Pioneering innovative projects with lasting value." },
  ];

  const [years, setYears] = useState(0);
  const [clients, setClients] = useState(0);
  const [projects, setProjects] = useState(0);

  useEffect(() => {
    let y = 0, c = 0, p = 0;
    const interval = setInterval(() => {
      if (y < 14) y++;
      if (c < 1000) c += 10;
      if (p < 35) p++;
      setYears(y);
      setClients(c);
      setProjects(p);
      if (y >= 14 && c >= 1000 && p >= 35) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-white">

      {/* About Section */}
      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-6 text-center max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">

            {/* MD Photo */}
            <ScrollReveal>
              <div className="flex flex-col items-center">
                <img
                  src={mdImage}
                  alt="Managing Director"
                  className="w-72 h-96 object-cover rounded-xl shadow-xl border-4 border-gold transform transition-all duration-1000 hover:scale-105"
                />
                <h3 className="mt-4 text-xl font-bold text-navy">Mr. G . LOGESH DHARANI RAJA</h3>
                <p className="text-gold font-medium">Managing Director</p>
              </div>
            </ScrollReveal>

            {/* Company Info */}
            <ScrollReveal>
              <div className="max-w-xl text-center md:text-left">
                <h1 className="text-5xl font-extrabold text-navy mb-4">BABA REALTORS</h1>
                <p className="text-navy/80 leading-relaxed mb-4 text-lg">
                  We are committed to building trust and excellence in premium plotted developments.
                  Every project is designed for transparency, strategic growth, and long-term value.
                </p>
                <p className="text-navy/80 leading-relaxed text-lg">
                  Our team focuses on delivering sustainable communities where families can thrive and investments grow over time.
                </p>
              </div>
            </ScrollReveal>

          </div>

          {/* Counters */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-center gap-12 my-16">
              <div>
                <p className="text-5xl font-bold text-navy">{years}+</p>
                <p className="text-gold font-semibold mt-1">Years of Trust & Excellence</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-navy">{clients}+</p>
                <p className="text-gold font-semibold mt-1">Clients Served</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-navy">{projects}+</p>
                <p className="text-gold font-semibold mt-1">Projects Delivered</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Mission & Vision */}
          <ScrollReveal>
            <div className="my-20 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-navy mb-6">Our Mission & Vision</h2>
              <p className="text-navy/80 leading-relaxed mb-4 text-lg">
                Our mission is to develop premium plotted communities built on trust, transparency, and strategic planning.
                We envision creating spaces where families can grow, thrive, and invest with confidence.
              </p>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-28 bg-navy/5">
        <div className="container mx-auto px-6 max-w-6xl text-center">

          <ScrollReveal>
            <h2 className="text-3xl font-bold text-navy mb-16">Our Journey</h2>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-gold/50"></div>

            {timeline.map((item, idx) => (
              <ScrollReveal key={item.year}>
                <div className={`flex w-full relative mb-20 ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}>
                  <div className="bg-white border-l-8 border-gold p-6 rounded-xl shadow-lg w-1/2 relative">
                    {/* Baba Realtors Logo */}
                    <img
                      src={babaLogo}
                      alt="Baba Realtors Logo"
                      className="absolute top-3 right-3 w-16 h-16 object-contain"
                    />
                    <h3 className="text-3xl font-bold text-navy mb-2">{item.year}</h3>
                    <p className="font-semibold text-gold text-2xl mb-2">{item.title}</p>
                    <p className="text-navy/80 text-xl">{item.desc}</p>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gold rounded-full border-2 border-white animate-pulse"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <TrustSection />

    </main>
  );
}