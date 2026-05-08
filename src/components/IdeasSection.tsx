import { motion } from "framer-motion";
import sectionBg1 from "@/assets/section-bg-1.jpg";
import believeBg from "@/assets/believe-bg.jpg";
import poweredBg from "@/assets/powered-bg.jpg";

const ideas = [
  { title: "Neural Networks", desc: "Deep learning architectures for complex problem solving", image: sectionBg1, cta: "Explore" },
  { title: "Predictive AI", desc: "Forecasting outcomes with unprecedented accuracy", image: believeBg, cta: "Learn More" },
  { title: "Edge Computing", desc: "AI processing at the edge for real-time decisions", image: poweredBg, cta: "Discover" },
  { title: "AutoML", desc: "Automated machine learning for faster deployments", image: sectionBg1, cta: "Get Started" },
];

const IdeasSection = () => {
  return (
    <section className="relative py-32 z-10 overflow-hidden">
      <div className="px-6 md:px-12 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground"
        >
          IDEAS & <span className="text-primary text-glow">INSIGHTS</span>
        </motion.h2>
      </div>

      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8 px-6 md:px-12"
          animate={{ x: [0, -600] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...ideas, ...ideas].map((idea, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, boxShadow: "0 0 40px hsl(180 100% 50% / 0.2)" }}
              className="flex-shrink-0 w-[350px] border border-border rounded-lg overflow-hidden bg-surface hover:border-primary/40 transition-all duration-500 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={idea.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-background/40" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-foreground mb-2">{idea.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 font-body">{idea.desc}</p>
                <button className="text-primary font-display text-xs tracking-widest hover:text-glow transition-all">
                  {idea.cta} →
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default IdeasSection;
