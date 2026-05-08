import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import poweredBg from "@/assets/powered-bg.jpg";

const PoweredBySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} className="relative py-32 md:py-48 z-10 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <img src={poweredBg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-background/60" />
      </motion.div>

      <motion.div style={{ y: textY, opacity }} className="relative max-w-6xl mx-auto px-6 md:px-12 text-center">
        <h2 className="font-display text-3xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
          POWERED BY <span className="text-primary text-glow">LIVE</span>
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-16 font-body">
          Real-time AI processing that delivers insights at the speed of thought. 
          Our live automation engine operates 24/7, ensuring your business never sleeps.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { num: "99.9%", label: "Uptime" },
            { num: "500M+", label: "Processed" },
            { num: "<10ms", label: "Latency" },
            { num: "24/7", label: "Live" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="border border-border rounded-lg p-6 bg-surface/50 hover:border-primary/40 transition-all duration-500"
            >
              <div className="font-display text-2xl md:text-3xl text-primary text-glow mb-2">{stat.num}</div>
              <div className="text-sm text-muted-foreground font-body">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default PoweredBySection;
