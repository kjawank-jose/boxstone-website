"use client";

import { motion } from 'framer-motion';

type TechBadgeProps = {
  name: string;
};

export default function TechBadge({ name }: TechBadgeProps) {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 10px 15px rgba(0, 0, 0, 0.1)"
      }}
      whileTap={{ scale: 0.95 }}
      className="bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-200"
    >
      <span className="font-mono text-sm text-gray-800 dark:text-gray-200">{name}</span>
    </motion.div>
  );
}