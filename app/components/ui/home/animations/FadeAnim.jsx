'use client';
import { motion } from 'framer-motion';

export default function FadeParagraph({ 
  children, 
  className = "", 
  delay = 0 
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 24 }} // Starts slightly lower and invisible
      whileInView={{ opacity: 1, y: 0 }} // Fades in and slides up
      viewport={{ once: true, margin: "-10%" }} // Triggers when 10% of element is in view
      transition={{ 
        duration: 0.8, 
        delay: delay, 
        ease: [0.25, 0.4, 0.25, 1] // Smooth "out-quart" ease
      }}
      className={className}
    >
      {children}
    </motion.p>
  );
}