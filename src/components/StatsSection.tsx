import { useEffect, useRef, useState } from "react";
import { Award, Building2, Users, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: 12, suffix: "+", label: "Years Experience", icon: Award },
  { value: 20, suffix: "+", label: "Projects Completed", icon: Building2 },
  { value: 1000, suffix: "+", label: "Happy Families", icon: Users },
  { value: 100, suffix: "%", label: "Customer Satisfaction", icon: BadgeCheck },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 3000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // easeOut effect
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * value));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [value]);

  return (
    <div ref={ref} className="text-4xl font-bold text-[#0B1F3A]">
      {count}
      {suffix}
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="text-3xl md:text-4xl font-bold text-[#0B1F3A] mb-14"
        >
          OUR ACHIEVEMENTS
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                viewport={{ once: false }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#0B1F3A] mb-6 shadow-md">
                  <Icon className="text-white w-8 h-8" />
                </div>

                <Counter value={stat.value} suffix={stat.suffix} />

                <p className="mt-2 text-sm text-gray-600">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}