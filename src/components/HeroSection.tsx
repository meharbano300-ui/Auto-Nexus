import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import cubeFace from "@/assets/cube-face.jpg";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cubeScale = useTransform(scrollYProgress, [0, 1], [1, 3]);
  const cubeOpacity = useTransform(scrollYProgress, [0.6, 1], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={ref} className="relative min-h-[200vh] overflow-hidden">
      {/* Animated BG Image */}
      <motion.div className="fixed inset-0 z-0" style={{ y: bgY }}>
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
      </motion.div>

      {/* Grid overlay */}
      <div className="fixed inset-0 bg-grid z-[1] pointer-events-none" />

      {/* Scan line */}
      <div className="fixed inset-0 scan-line z-[2] pointer-events-none" />

      {/* Content */}
      <div className="sticky top-0 h-screen flex items-center justify-center z-10">
        <div className="text-center">
          {/* 3D Rotating Cube */}
          <motion.div
            style={{ scale: cubeScale, opacity: cubeOpacity }}
            className="perspective-1000 mx-auto mb-8"
          >
            <div className="relative w-40 h-40 md:w-56 md:h-56 mx-auto preserve-3d animate-cube-rotate">
              {/* Cube faces */}
              {[
                "rotateY(0deg) translateZ(70px)",
                "rotateY(180deg) translateZ(70px)",
                "rotateY(90deg) translateZ(70px)",
                "rotateY(-90deg) translateZ(70px)",
                "rotateX(90deg) translateZ(70px)",
                "rotateX(-90deg) translateZ(70px)",
              ].map((transform, i) => (
                <div
                  key={i}
                  className="absolute inset-0 w-full h-full border border-primary/40 rounded-sm overflow-hidden"
                  style={{
                    transform,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <img src={cubeFace} alt="" className="w-full h-full object-cover opacity-70" />
                  <div className="absolute inset-0 bg-primary/10" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-display text-4xl md:text-7xl lg:text-8xl font-bold text-glow-strong text-primary mb-4"
          >
             AUTO NEXUS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="font-body text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto"
          >
            AI-Powered Automation & Digital Transformation
          </motion.p>

          {/* Animated border line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 1.5 }}
            className="w-64 h-[2px] mx-auto mt-8 bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
