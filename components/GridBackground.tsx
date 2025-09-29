"use client";

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const GridBackground = () => {
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    handleResize(); // Set initial size
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base Grid Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Light mode patterns */}
            <pattern
              id="grid-light"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="rgba(0, 0, 0, 0.25)"
                strokeWidth="1"
              />
            </pattern>
            <pattern
              id="smallgrid-light"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(0, 0, 0, 0.15)"
                strokeWidth="0.5"
              />
            </pattern>
            
            {/* Dark mode patterns */}
            <pattern
              id="grid-dark"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth="1"
              />
            </pattern>
            <pattern
              id="smallgrid-dark"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          
          {/* Light mode grids */}
          <rect className="block dark:hidden" width="100%" height="100%" fill="url(#smallgrid-light)" />
          <rect className="block dark:hidden" width="100%" height="100%" fill="url(#grid-light)" />
          
          {/* Dark mode grids */}
          <rect className="hidden dark:block" width="100%" height="100%" fill="url(#smallgrid-dark)" />
          <rect className="hidden dark:block" width="100%" height="100%" fill="url(#grid-dark)" />
        </svg>
      </div>

      {/* Animated Grid Lines */}
      <div className="absolute inset-0">
        {/* Fast horizontal sweeps */}
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={`fast-h-${i}`}
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-black/70 dark:via-white/70 to-transparent blur-sm"
            initial={{ y: -20, opacity: 0 }}
            animate={{ 
              y: ['-20px', `${windowSize.height + 20}px`],
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2,
              repeatDelay: 8
            }}
          />
        ))}

        {/* Slow vertical sweeps */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`slow-v-${i}`}
            className="absolute h-full w-0.5 bg-gradient-to-b from-transparent via-black/60 dark:via-white/60 to-transparent blur-sm"
            initial={{ x: -20, opacity: 0 }}
            animate={{ 
              x: ['-20px', `${windowSize.width + 20}px`],
              opacity: [0, 1, 1, 0]
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 4,
              repeatDelay: 5
            }}
          />
        ))}
      </div>

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0">
        {/* Large floating squares */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`square-${i}`}
            className="absolute border-black/35 dark:border-white/35 rounded-lg"
            style={{
              width: 60 + (i % 3) * 40,
              height: 60 + (i % 3) * 40,
            }}
            initial={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              opacity: 0,
              rotate: 0
            }}
            animate={{
              x: [
                Math.random() * windowSize.width,
                Math.random() * windowSize.width,
                Math.random() * windowSize.width
              ],
              y: [
                Math.random() * windowSize.height,
                Math.random() * windowSize.height,
                Math.random() * windowSize.height
              ],
              opacity: [0, 0.7, 0.4, 0],
              rotate: [0, 90, 180, 270, 360]
            }}
            transition={{
              duration: 25 + i * 3,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2
            }}
          />
        ))}

        {/* Small floating circles */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute border border-black/45 dark:border-white/45 rounded-full"
            style={{
              width: 20 + (i % 2) * 15,
              height: 20 + (i % 2) * 15,
            }}
            initial={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              opacity: 0
            }}
            animate={{
              x: [
                Math.random() * windowSize.width,
                Math.random() * windowSize.width,
                Math.random() * windowSize.width,
                Math.random() * windowSize.width
              ],
              y: [
                Math.random() * windowSize.height,
                Math.random() * windowSize.height,
                Math.random() * windowSize.height,
                Math.random() * windowSize.height
              ],
              opacity: [0, 0.8, 0.5, 0]
            }}
            transition={{
              duration: 20 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5
            }}
          />
        ))}
      </div>

      {/* Pulsing Grid Intersection Points */}
      <div className="absolute inset-0">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-2 h-2 bg-black/70 dark:bg-white/70 rounded-full blur-sm"
            style={{
              left: `${5 + (i % 4) * 25}%`,
              top: `${10 + Math.floor(i / 4) * 20}%`,
            }}
            animate={{
              scale: [1, 2, 1.5, 1],
              opacity: [0.7, 1, 0.8, 0.7],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2
            }}
          />
        ))}
      </div>

      {/* Diagonal scanning lines */}
      <div className="absolute inset-0">
        {Array.from({ length: 2 }).map((_, i) => (
          <motion.div
            key={`diagonal-${i}`}
            className="absolute bg-gradient-to-br from-transparent via-black/50 dark:via-white/50 to-transparent blur-lg"
            style={{
              width: Math.sqrt(windowSize.width ** 2 + windowSize.height ** 2),
              height: 2,
              transformOrigin: 'center',
            }}
            initial={{
              x: -windowSize.width,
              y: -windowSize.height,
              rotate: 45 + i * 90,
              opacity: 0
            }}
            animate={{
              x: [
                -windowSize.width,
                windowSize.width,
                -windowSize.width
              ],
              y: [
                -windowSize.height,
                windowSize.height,
                -windowSize.height
              ],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
              delay: i * 6,
              repeatDelay: 4
            }}
          />
        ))}
      </div>

      {/* Corner accent elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left corner */}
        <motion.div
          className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-black/60 dark:border-white/60"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Top-right corner */}
        <motion.div
          className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-black/60 dark:border-white/60"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        {/* Bottom-left corner */}
        <motion.div
          className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-black/60 dark:border-white/60"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        {/* Bottom-right corner */}
        <motion.div
          className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-black/60 dark:border-white/60"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
      </div>
    </div>
  );
};