
import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

interface SplashScreenProps {
  onProceed: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onProceed }) => {
  const [animationFinished, setAnimationFinished] = useState(false);

  /**
   * LOGO PATHS DEFINITION
   * ViewBox: 0 0 300 240.
   */
  
  // 1. Left leg: Aggressive lean to the right.
  const leftLeg = "M 60 190 Q 80 190 135 40"; 
  
  // 2. Crossbar (Mid Stroke): Angled UPWARDS from left to right.
  const crossbar = "M 55 145 L 210 110";

  // 3. Right leg: Straight descent with a graceful U-turn base.
  const rightLeg = "M 135 40 L 145 160 C 145 205 190 205 240 140"; 

  const dragY = useMotionValue(0);
  const opacity = useTransform(dragY, [0, -150], [1, 0]);
  const scale = useTransform(dragY, [0, -150], [1, 0.9]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.y < -100) {
      onProceed();
    }
  };

  return (
    <motion.div 
      style={{ opacity, scale }}
      drag="y"
      dragConstraints={{ bottom: 0, top: -200 }}
      onDragEnd={handleDragEnd}
      className="flex flex-col items-center justify-center h-full bg-[#070707] text-white overflow-hidden cursor-grab active:cursor-grabbing"
    >
      <div className="relative flex items-center justify-center w-full h-[400px]">
        {/* Deep centered radial glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.4, 0.25], scale: [0.5, 1.2, 1] }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute w-80 h-80 bg-emerald-500/10 blur-[120px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />

        <svg
          width="340"
          height="280"
          viewBox="0 0 300 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          <defs>
            {/* Mask for Left Leg: Creates a hole for the crossbar to pass through */}
            <mask id="leftStrokeGap">
              <rect x="0" y="0" width="300" height="240" fill="white" />
              {/* Intersection approx (91, 141). Rect is slightly larger than stroke for a clear gap. */}
              <g transform="rotate(-13, 91, 141)">
                <rect x="83" y="136" width="16" height="10" fill="black" />
              </g>
            </mask>

            {/* Mask for Crossbar: Creates a hole on the right for the right leg to pass through */}
            <mask id="crossbarGap">
              <rect x="0" y="0" width="300" height="240" fill="white" />
              {/* Right intersection approx (142, 125). Rotated to match the right leg angle. */}
              <g transform="rotate(85, 142, 125)">
                <rect x="134" y="119" width="16" height="12" fill="black" />
              </g>
            </mask>
          </defs>

          {/* Layer 1: Crossbar (BOTTOM - with a gap for the right leg) */}
          <motion.path
            d={crossbar}
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            mask="url(#crossbarGap)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              delay: 1.2,
              duration: 1.0,
              ease: "easeOut"
            }}
            style={{ filter: "drop-shadow(0px 0px 15px rgba(16, 185, 129, 0.4))" }}
          />

          {/* Layer 2: Left Leg (MIDDLE - with a gap for the crossbar) */}
          <motion.path
            d={leftLeg}
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            mask="url(#leftStrokeGap)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.7,
              ease: "easeOut"
            }}
            style={{ filter: "drop-shadow(0px 0px 15px rgba(16, 185, 129, 0.4))" }}
          />

          {/* Layer 3: Right Leg (TOP - solid, passing through the crossbar gap) */}
          <motion.path
            d={rightLeg}
            stroke="#10b981"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            onAnimationComplete={() => setAnimationFinished(true)}
            transition={{
              delay: 0.6,
              duration: 1.6,
              ease: "easeInOut"
            }}
            style={{ filter: "drop-shadow(0px 0px 15px rgba(16, 185, 129, 0.4))" }}
          />
        </svg>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center z-20 -mt-10"
      >
        <h1 className="text-4xl font-black tracking-[1em] uppercase text-white/95 text-center ml-[1em]">
          ATLAS
        </h1>
        <p className="mt-4 text-[10px] font-black uppercase tracking-[0.7em] text-emerald-500/30">
          Indian Transit Intelligence
        </p>
      </motion.div>

      {/* Swipe up instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={animationFinished ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-16 flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronUp size={32} className="text-emerald-500/80" />
        </motion.div>
        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-600">
          Scroll up to begin
        </span>
      </motion.div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_90%)]" />
      </div>
    </motion.div>
  );
};

export default SplashScreen;
