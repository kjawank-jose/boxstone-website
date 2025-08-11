"use client";

import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <motion.div
      animate={{ 
        rotate: [0, 10, -10, 0],
        y: [0, -5, 0]
      }}
      transition={{ 
        repeat: Infinity, 
        duration: 3,
        ease: "easeInOut"
      }}
      whileHover={{ 
        scale: 1.1,
        rotate: [0, 5, -5, 0]
      }}
      className="logo-container"
    >
      <img 
        src="/images/logo.svg" 
        alt="Box Stone" 
        className="w-16 h-16"
      />
    </motion.div>
  );
}