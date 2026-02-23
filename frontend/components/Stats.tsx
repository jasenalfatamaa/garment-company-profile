import React, { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { StatItem } from '../types';

interface StatsProps {
  stats: StatItem[];
}

const StatCounter: React.FC<{ item: StatItem; index: number }> = ({ item, index }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  // Extract numeric part and non-numeric parts
  const numberMatch = item.value.match(/\d+/);
  const targetNumber = numberMatch ? parseInt(numberMatch[0]) : 0;
  
  // Split around the number to preserve prefix/suffix (e.g., "$500M" -> "$" and "M")
  const parts = item.value.split(/\d+/);
  const prefix = parts[0] || "";
  const suffix = parts.length > 1 ? parts[1] : "";

  const count = useMotionValue(0);
  const rounded = useSpring(count, { stiffness: 40, damping: 20, mass: 1 });

  useEffect(() => {
    if (inView) {
      count.set(targetNumber);
    }
  }, [inView, targetNumber, count]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toString();
      }
    });
    return unsubscribe;
  }, [rounded]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="flex flex-col items-center justify-center group w-full"
    >
      {/* Adjusted text sizes: smaller on tablet (md), larger on desktop (lg) */}
      <div className="flex items-baseline justify-center mb-3 text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tighter group-hover:scale-110 transition-transform duration-300">
        <span>{prefix}</span>
        <span ref={ref}>0</span>
        <span>{suffix}</span>
      </div>
      <span className="text-secondary text-xs md:text-sm font-bold tracking-widest uppercase mb-4 text-center">
        {item.label}
      </span>
      <div className="w-12 h-1 bg-slate-200 rounded-full group-hover:w-20 group-hover:bg-accent transition-all duration-300" />
    </motion.div>
  );
};

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <section className="bg-white py-16 md:py-20 relative overflow-hidden border-b border-gray-100">
      {/* Background Pattern (Subtle dots) */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'radial-gradient(#1e3a8a 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
      }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Added justify-items-center to fix left-alignment issue on tablet */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8 lg:gap-12 text-center justify-items-center">
          {stats.map((stat, index) => (
            <StatCounter key={stat.id} item={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;