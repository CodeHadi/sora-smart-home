"use client";
import { motion } from "framer-motion";

export default function AnimatedCard({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white/5 border border-white/10 hover:border-cyan-400/60 rounded-xl p-6"
    >
      {children}
    </motion.div>
  );
}