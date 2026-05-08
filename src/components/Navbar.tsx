import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactModal from "./ContactModal";

const menuItems = ["Services", "Products", "About", "Work", "Careers"];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 glass"
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-4">
          {/* Logo + Menu */}
          <div className="flex items-center gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-display text-xl md:text-2xl font-bold text-primary text-glow cursor-pointer"
            >
              Auto Nexus
            </motion.div>

            <motion.button
              onClick={() => setMenuOpen(!menuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="font-display text-sm tracking-widest text-foreground border border-border px-4 py-2 rounded-sm hover:border-primary hover:text-primary transition-all duration-300"
            >
              MENU
            </motion.button>
          </div>

          {/* Let's Talk */}
          <motion.button
            onClick={() => setContactOpen(true)}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(180 100% 50% / 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="font-display text-sm tracking-widest bg-primary text-primary-foreground px-6 py-2 rounded-sm animated-border"
          >
            LET'S TALK
          </motion.button>
        </div>

        {/* Horizontal Menu Expansion */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="overflow-hidden border-t border-border"
            >
              <div className="flex flex-wrap gap-0 px-6 md:px-12">
                {menuItems.map((item, i) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 min-w-[120px] py-6 px-4 text-center font-display text-sm tracking-wider text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 border-r border-border last:border-r-0 cursor-pointer"
                  >
                    <motion.span whileHover={{ y: -3 }} className="inline-block">
                      {item}
                    </motion.span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default Navbar;
