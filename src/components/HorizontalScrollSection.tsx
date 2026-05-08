import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import sectionBg1 from "@/assets/section-bg-1.jpg";
import workBg from "@/assets/work-bg.jpg";
import believeBg from "@/assets/believe-bg.jpg";
import poweredBg from "@/assets/powered-bg.jpg";
import fintechBg from "@/assets/fintech-bg.jpg";

const sections = [
  {
    title: "Products & Platform",
    subtitle: "AUTO NEXUS",
    desc: "Building intelligent platforms that automate complex workflows and enhance productivity across industries.",
    image: sectionBg1,
    cta: "Explore Products",
  },
  {
    title: "Data & AI",
    subtitle: "AUTO NEXUS",
    desc: "Leveraging advanced analytics and machine learning models to unlock the full potential of enterprise data.",
    image: workBg,
    cta: "Learn More",
  },
  {
    title: "Cloud Solutions",
    subtitle: "AUTO NEXUS",
    desc: "Scalable cloud infrastructure powering AI workloads with enterprise-grade security and reliability.",
    image: believeBg,
    cta: "Discover",
  },
  {
    title: "Digital Transformation",
    subtitle: "AUTO NEXUS",
    desc: "End-to-end digital transformation strategies that redefine how businesses operate and compete.",
    image: poweredBg,
    cta: "Get Started",
  },
  {
    title: "Smart Automation",
    subtitle: "AUTO NEXUS",
    desc: "Intelligent process automation that reduces costs, eliminates errors, and accelerates business outcomes.",
    image: fintechBg,
    cta: "View Solutions",
  },
];

const HorizontalScrollSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(sections.length - 1) * 100}vw`]);

  return (
    <section id="services" ref={containerRef} style={{ height: `${sections.length * 100}vh` }} className="relative z-10">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="flex h-full" style={{ x }}>
          {sections.map((section, i) => (
            <div key={i} className="min-w-[100vw] h-full relative flex items-center">
              {/* BG image with parallax */}
              <div className="absolute inset-0">
                <img src={section.image} alt="" className="w-full h-full object-cover opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
              </div>

              <div className="relative z-10 flex items-center w-full px-8 md:px-20">
                <div className="max-w-xl">
                  <motion.span
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-primary font-display text-sm tracking-widest mb-4 block"
                  >
                    {section.subtitle}
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
                  >
                    {section.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-muted-foreground text-lg mb-8 font-body"
                  >
                    {section.desc}
                  </motion.p>
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(180 100% 50% / 0.4)" }}
                    className="px-8 py-3 border border-primary text-primary font-display text-sm tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    {section.cta}
                  </motion.button>
                </div>

                {/* Right side image */}
                <div className="hidden lg:block flex-1 ml-16">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="relative w-[400px] h-[400px] ml-auto border border-primary/20 rounded-lg overflow-hidden animate-pulse-glow"
                  >
                    <img src={section.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-primary/10" />
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Section label */}
        <div className="absolute bottom-8 left-8 md:left-20 z-20">
          <span className="font-display text-xs tracking-widest text-muted-foreground">WHAT WE DO</span>
          <div className="w-16 h-[1px] bg-primary mt-2" />
        </div>
      </div>
    </section>
  );
};

export default HorizontalScrollSection;
