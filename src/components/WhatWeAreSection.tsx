import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const WhatWeAreSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 0.5], [-200, 0]);
  const x2 = useTransform(scrollYProgress, [0, 0.5], [200, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} className="relative py-32 md:py-48 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div style={{ opacity }} className="text-center mb-16">
          <motion.h2
            style={{ x: x1 }}
            className="font-display text-3xl md:text-6xl lg:text-7xl font-bold text-primary text-glow mb-6"
          >
            WHAT WE ARE
          </motion.h2>
          <motion.div
            style={{ x: x2 }}
            className="max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-body">
              Auto Nexus is a cutting-edge AI automation company that transforms businesses through intelligent solutions.
              We harness the power of artificial intelligence, machine learning, and automation to create seamless digital experiences.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Innovation", desc: "Pushing boundaries with next-gen AI solutions" },
            { title: "Automation", desc: "Streamlining workflows for maximum efficiency" },
            { title: "Intelligence", desc: "Data-driven decisions powered by machine learning" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              whileHover={{ y: -10, boxShadow: "0 0 40px hsl(180 100% 50% / 0.2)" }}
              className="border border-border rounded-lg p-8 bg-surface hover:border-primary/40 transition-all duration-500"
            >
              <h3 className="font-display text-xl text-primary mb-3">{item.title}</h3>
              <p className="text-muted-foreground font-body">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeAreSection;
