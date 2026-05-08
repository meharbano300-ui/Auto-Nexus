import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import believeBg from "@/assets/believe-bg.jpg";

const WeBelieveSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 0.5], [-300, 0]);
  const x2 = useTransform(scrollYProgress, [0, 0.5], [300, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section ref={ref} className="relative py-32 md:py-48 z-10 overflow-hidden">
      {/* Animated BG */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img src={believeBg} alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-background/70" />
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 text-center">
        <motion.h2
          style={{ x: x1 }}
          className="font-display text-3xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8"
        >
          WE BELIEVE
        </motion.h2>

        {/* Animated Border Cube */}
        <div className="perspective-1000 mx-auto my-16">
          <motion.div
            style={{ rotate }}
            className="relative w-32 h-32 md:w-48 md:h-48 mx-auto rounded-lg"
          >
            {/* Spinning border */}
            <div className="absolute inset-0 rounded-lg animated-border">
              <div className="absolute inset-[3px] bg-surface rounded-lg flex items-center justify-center">
                <span className="font-display text-2xl md:text-4xl text-primary text-glow">AI</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.p
          style={{ x: x2 }}
          className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-body"
        >
          In the transformative power of artificial intelligence. We believe technology should amplify human potential, 
          not replace it. Every solution we build is designed to empower teams and unlock unprecedented possibilities.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="w-64 h-[2px] mx-auto mt-12 bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>
    </section>
  );
};

export default WeBelieveSection;
