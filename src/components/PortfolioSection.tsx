import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import workBg from "@/assets/work-bg.jpg";
import googleBg from "@/assets/google-bg.jpg";
import microsoftBg from "@/assets/microsoft-bg.jpg";
import healthBg from "@/assets/health-bg.jpg";
import fintechBg from "@/assets/fintech-bg.jpg";
import ecommerceBg from "@/assets/ecommerce-bg.jpg";

const projects = [
  { name: "WORK", subtitle: "AI Workflow Automation", image: workBg, desc: "Revolutionizing enterprise workflows with intelligent automation" },
  { name: "GOOGLE", subtitle: "Cloud AI Partnership", image: googleBg, desc: "Partnering with Google Cloud for scalable AI solutions" },
  { name: "MICROSOFT", subtitle: "Azure AI Integration", image: microsoftBg, desc: "Deep integration with Microsoft's AI ecosystem" },
  { name: "UNC HEALTH", subtitle: "Healthcare AI", image: healthBg, desc: "Transforming patient care through predictive analytics" },
  { name: "FINTECH", subtitle: "Financial Intelligence", image: fintechBg, desc: "AI-driven financial analysis and risk management" },
  { name: "E-COMMERCE", subtitle: "Smart Retail", image: ecommerceBg, desc: "Personalized shopping experiences powered by ML" },
];

const PortfolioItem = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const textX = useTransform(scrollYProgress, [0, 0.5], [index % 2 === 0 ? -100 : 100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div
      ref={ref}
      className="relative h-screen flex items-center overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img src={project.image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
      </motion.div>

      <motion.div
        style={{ x: textX, opacity }}
        className="relative z-10 px-8 md:px-20 max-w-3xl"
      >
        <span className="font-display text-sm tracking-widest text-primary text-glow mb-4 block">{project.subtitle}</span>
        <h3 className="font-display text-4xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4">{project.name}</h3>
        <p className="text-lg text-muted-foreground mb-8 font-body">{project.desc}</p>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(180 100% 50% / 0.3)" }}
          className="px-8 py-3 border border-primary text-primary font-display text-sm tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          VIEW CASE STUDY
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

const PortfolioSection = () => {
  return (
    <section id="work" className="relative z-10">
      {projects.map((project, i) => (
        <PortfolioItem key={project.name} project={project} index={i} />
      ))}
    </section>
  );
};

export default PortfolioSection;
