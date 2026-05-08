import { motion } from "framer-motion";

const partners1 = ["NVIDIA", "OpenAI", "Meta AI", "DeepMind", "Tesla AI", "AWS"];
const partners2 = ["Azure", "Anthropic", "Cohere", "Hugging Face", "Scale AI", "Databricks"];

const TrustedPartnersSection = () => {
  return (
    <section className="relative py-32 z-10 overflow-hidden">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground"
        >
          TRUSTED <span className="text-primary text-glow">PARTNERS</span>
        </motion.h2>
      </div>

      {/* Row 1 - Left to Right */}
      <div className="mb-8 overflow-hidden">
        <div className="flex animate-marquee-left whitespace-nowrap">
          {[...partners1, ...partners1].map((partner, i) => (
            <div
              key={i}
              className="mx-4 flex-shrink-0 w-52 h-28 border border-border rounded-lg bg-surface flex items-center justify-center hover:border-primary/40 hover:bg-surface-elevated transition-all duration-300"
            >
              <span className="font-display text-sm tracking-widest text-muted-foreground">{partner}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - Right to Left */}
      <div className="overflow-hidden">
        <div className="flex animate-marquee-right whitespace-nowrap">
          {[...partners2, ...partners2].map((partner, i) => (
            <div
              key={i}
              className="mx-4 flex-shrink-0 w-52 h-28 border border-border rounded-lg bg-surface flex items-center justify-center hover:border-primary/40 hover:bg-surface-elevated transition-all duration-300"
            >
              <span className="font-display text-sm tracking-widest text-muted-foreground">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnersSection;
