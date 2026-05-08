import { motion } from "framer-motion";

const footerLinks = {
  Services: ["AI Automation", "Machine Learning", "Cloud Solutions", "Data Analytics"],
  Company: ["About Us", "Careers", "Blog", "Contact"],
  Resources: ["Documentation", "API Reference", "Case Studies", "Partners"],
};

const AnimatedFooter = () => {
  return (
    <footer className="relative z-10 border-t border-border bg-surface/50">
      {/* Animated top border */}
      <div className="relative h-[2px] overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl text-primary text-glow mb-4">AUTO NEXUS</h3>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              Transforming businesses through the power of artificial intelligence and intelligent automation.
            </p>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i + 1) * 0.1 }}
            >
              <h4 className="font-display text-sm tracking-widest text-foreground mb-4">{title.toUpperCase()}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-body"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-muted-foreground font-body">
            © 2026 Auto Nexus. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <motion.a
                key={social}
                href="#"
                whileHover={{ y: -3, color: "hsl(180 100% 50%)" }}
                className="text-xs text-muted-foreground font-display tracking-widest transition-colors"
              >
                {social.toUpperCase()}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default AnimatedFooter;
