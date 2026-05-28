import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export function WhatsAppFAB() {
  return (
    <motion.a
      href="https://wa.me/51904453503"
      target="_blank"
      rel="noreferrer"
      aria-label="Chatea por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_15px_40px_-10px_rgba(37,211,102,0.55)]"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <MessageCircle size={24} className="relative" />
    </motion.a>
  );
}