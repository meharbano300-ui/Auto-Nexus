import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const ContactModal = ({ open, onClose }: ContactModalProps) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
            transition={{ type: "spring", damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg glass rounded-lg border border-primary/20 p-8 animate-pulse-glow"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors">
              <X size={24} />
            </button>
            <h2 className="font-display text-2xl text-primary text-glow mb-6">Let's Talk</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {["Name", "Email", "Company"].map((field) => (
                <motion.div key={field} whileFocus={{ scale: 1.02 }}>
                  <label className="block text-sm text-muted-foreground mb-1 font-body">{field}</label>
                  <input
                    type={field === "Email" ? "email" : "text"}
                    className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all font-body"
                    placeholder={`Enter your ${field.toLowerCase()}`}
                  />
                </motion.div>
              ))}
              <div>
                <label className="block text-sm text-muted-foreground mb-1 font-body">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-foreground focus:border-primary focus:ring-1 focus:ring-primary/30 outline-none transition-all resize-none font-body"
                  placeholder="Tell us about your project"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px hsl(180 100% 50% / 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-primary-foreground font-display text-sm tracking-widest py-3 rounded-sm"
              >
                SEND MESSAGE
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
