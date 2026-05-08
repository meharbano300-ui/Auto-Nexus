import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface Cube {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

const InteractiveCubesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cubes, setCubes] = useState<Cube[]>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>();

  useEffect(() => {
    const initial: Cube[] = [];
    for (let i = 0; i < 60; i++) {
      initial.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: 0,
        vy: 0,
        size: 8 + Math.random() * 20,
      });
    }
    setCubes(initial);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    mousePos.current = { x: mx, y: my };

    setCubes((prev) =>
      prev.map((cube) => {
        const dx = cube.x - mx;
        const dy = cube.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 15) {
          const force = (15 - dist) / 15;
          return {
            ...cube,
            x: cube.x + dx * force * 0.3,
            y: cube.y + dy * force * 0.3,
          };
        }
        return cube;
      })
    );
  }, []);

  return (
    <section className="relative py-32 z-10">
      <div className="text-center mb-12 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
        >
          INTERACTIVE <span className="text-primary text-glow">EXPERIENCE</span>
        </motion.h2>
        <p className="text-muted-foreground font-body">Move your mouse over the cubes</p>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden cursor-none"
      >
        {cubes.map((cube) => (
          <motion.div
            key={cube.id}
            className="absolute border border-primary/30 bg-primary/5 rounded-sm backdrop-blur-sm"
            animate={{
              left: `${cube.x}%`,
              top: `${cube.y}%`,
            }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            style={{
              width: cube.size,
              height: cube.size,
            }}
            whileHover={{
              scale: 1.5,
              borderColor: "hsl(180 100% 50% / 0.8)",
              backgroundColor: "hsl(180 100% 50% / 0.15)",
            }}
          />
        ))}

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid pointer-events-none" />
      </div>
    </section>
  );
};

export default InteractiveCubesSection;
