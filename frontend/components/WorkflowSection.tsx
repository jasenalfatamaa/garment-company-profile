import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Palette, ClipboardList, Factory, CheckCircle2, Truck } from 'lucide-react';
import { WorkflowStep } from '../types';

interface WorkflowProps {
  workflow: WorkflowStep[];
}

const WorkflowSection: React.FC<WorkflowProps> = ({ workflow }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress within this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the progress bar
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="process" ref={containerRef} className="relative h-auto md:h-[300vh] bg-background">
      <div className="relative md:sticky md:top-0 h-auto md:h-screen flex flex-col justify-center items-center overflow-visible md:overflow-hidden py-20 md:py-10">
        
        {/* Header */}
        <div className="text-center z-20 px-6 mb-12 md:mb-16 shrink-0 md:pb-10">
           <motion.div 
             initial={{ opacity: 0, y: -20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
             <span className="text-accent font-bold tracking-widest text-sm uppercase">Our Process</span>
             <h2 className="text-3xl md:text-5xl font-bold text-primary mt-2">Alur Kerja Profesional</h2>
             <p className="text-secondary mt-4 max-w-2xl mx-auto">
               Sistem produksi terintegrasi untuk menjamin ketepatan waktu dan kualitas terbaik.
             </p>
           </motion.div>
        </div>

        {/* Timeline Container */}
        <div className="max-w-6xl mx-auto w-full px-4 md:px-6 relative shrink-0">
          
          {/* Connecting Lines (Desktop) */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2 rounded-full z-0" />
          
          {/* Foreground Line (Active - Progress) - Desktop */}
          <motion.div 
            className="hidden md:block absolute top-10 left-0 h-1 bg-accent -translate-y-1/2 rounded-full origin-left z-0"
            style={{ 
              scaleX,
              right: '0' 
            }}
          />

          {/* Vertical Line (Mobile) - Background */}
          {/* Changed top-8 to -top-10 and bottom-20 to -bottom-10 to extend the line beyond the first/last steps */}
          <div className="md:hidden absolute -top-10 -bottom-10 left-1/2 w-1.5 bg-gray-200 -translate-x-1/2 z-0" />
          
          {/* Vertical Line (Mobile) - Active Progress */}
          <motion.div 
            className="md:hidden absolute -top-10 -bottom-10 left-1/2 -ml-[2.5px] w-1.5 bg-accent -translate-x-1/2 z-0 origin-top"
            style={{ 
              scaleY: scaleX // Reusing the spring physics for vertical scaling
            }}
          />

          {/* Steps */}
          {/* Adjusted gap on mobile to gap-32 (128px) - Reduced from gap-80 but spacious enough */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-32 md:gap-4">
            {workflow.map((step, index) => {
              const startRange = (index * 0.2) + 0.1; 
              const endRange = startRange + 0.05; 

              return (
                <WorkflowNode 
                  key={step.id} 
                  index={index}
                  step={step} 
                  totalSteps={workflow.length}
                  progress={scrollYProgress} 
                  range={[startRange, endRange]} 
                />
              );
            })}
          </div>

        </div>

        {/* Scroll Hint (Bottom) - Desktop Only */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0.9, 1], [1, 0]) }}
          className="hidden md:block absolute bottom-10 left-0 right-0 text-center text-secondary text-sm animate-bounce"
        >
          Scroll ke bawah untuk melihat proses
        </motion.div>
      </div>
    </section>
  );
};

// Isolated Component for individual nodes
const WorkflowNode: React.FC<{ 
  step: WorkflowStep, 
  index: number,
  totalSteps: number,
  progress: any, 
  range: [number, number] 
}> = ({ step, index, totalSteps, progress, range }) => {
  
  const [start, end] = range;
  const scale = useTransform(progress, [0, start, end], [1, 1, 1.35]);
  const backgroundColor = useTransform(progress, [0, start, end], ["#ffffff", "#ffffff", "#1e3a8a"]); // White to Navy
  const borderColor = useTransform(progress, [0, start, end], ["#e2e8f0", "#e2e8f0", "#f59e0b"]); // Gray-200 to Amber
  const textColor = useTransform(progress, [0, start, end], ["#94a3b8", "#94a3b8", "#ffffff"]); // Slate-400 to White
  const iconColor = useTransform(progress, [0, start, end], ["#94a3b8", "#94a3b8", "#f59e0b"]); // Slate-400 to Amber

  const opacity = useTransform(progress, [0, start, end], [0.5, 0.5, 1]);
  const y = useTransform(progress, [0, start, end], [10, 10, 0]);

  // Logic for alternating text position (Zigzag)
  // Even index (0, 2, 4): Text on RIGHT
  // Odd index (1, 3): Text on LEFT
  const isEven = index % 2 === 0;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Palette': return Palette;
      case 'ClipboardList': return ClipboardList;
      case 'Factory': return Factory;
      case 'CheckCircle2': return CheckCircle2;
      case 'Truck': return Truck;
      default: return Factory;
    }
  };

  const IconComponent = getIcon(step.iconName);
  
  return (
    <div className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center group bg-transparent relative z-10 w-full">
      
      {/* MOBILE: LEFT Text Container (Visible only on ODD indices) */}
      <div className={`md:hidden flex-1 flex justify-end pr-6 pt-2 ${!isEven ? 'block' : 'invisible'}`}>
         {!isEven && (
            <motion.div 
              initial={{ opacity: 0.5, y: 10 }}
              style={{ opacity, y }}
              className="text-right"
            >
               <h3 className="text-primary font-bold text-lg mb-1">{step.title}</h3>
               <p className="text-secondary text-xs leading-relaxed max-w-[150px] ml-auto">
                 {step.desc}
               </p>
            </motion.div>
         )}
      </div>

      {/* CENTER: Circle Wrapper */}
      <div className="shrink-0 relative flex justify-center z-10">
        <motion.div
          style={{ 
            scale,
            backgroundColor,
            borderColor,
          }}
          className="w-16 h-16 md:w-20 md:h-20 rounded-full border-[3px] md:border-[5px] flex flex-col items-center justify-center relative z-10 shadow-xl transition-shadow duration-500 bg-white"
        >
          {/* Number */}
          <motion.span 
            style={{ color: textColor }}
            className="text-lg md:text-lg font-bold font-sans mb-0 md:mb-1 leading-none"
          >
            0{index + 1}
          </motion.span>
          
          {/* Icon */}
          <motion.div style={{ color: iconColor }}>
             <IconComponent className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
          </motion.div>

          {/* Dot (Desktop only) */}
          <motion.div 
              style={{ backgroundColor: iconColor }}
              className="hidden md:block w-1 h-1 rounded-full mt-1"
          />
        </motion.div>
      </div>

      {/* MOBILE: RIGHT Text Container (Visible only on EVEN indices) */}
      <div className={`md:hidden flex-1 flex justify-start pl-6 pt-2 ${isEven ? 'block' : 'invisible'}`}>
         {isEven && (
            <motion.div 
              initial={{ opacity: 0.5, y: 10 }}
              style={{ opacity, y }}
              className="text-left"
            >
               <h3 className="text-primary font-bold text-lg mb-1">{step.title}</h3>
               <p className="text-secondary text-xs leading-relaxed max-w-[150px]">
                 {step.desc}
               </p>
            </motion.div>
         )}
      </div>

      {/* DESKTOP: Bottom Text Content */}
      <motion.div 
        initial={{ opacity: 0.5, y: 10 }}
        style={{ 
          opacity,
          y
        }}
        className="hidden md:block pt-6"
      >
        <h3 className="text-primary font-bold text-xl mb-3">{step.title}</h3>
        <p className="text-secondary text-sm leading-relaxed max-w-xs mx-auto">
          {step.desc}
        </p>
      </motion.div>
    </div>
  );
};

export default WorkflowSection;