"use client";

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

interface FloatingTargetCursorProps {
  imageSrc: string;
  imageAlt: string;
  text?: string;
  size?: number;
}

export const FloatingTargetCursor = ({ 
  imageSrc, 
  imageAlt, 
  text = "SEE MORE", 
  size = 200 
}: FloatingTargetCursorProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Static Target Container */}
      <motion.div
        className="relative cursor-pointer"
        style={{ width: size, height: size }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Rotating text circle */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <svg
            width={size}
            height={size}
            className="absolute inset-0"
            viewBox={`0 0 ${size} ${size}`}
          >
            <defs>
              <path
                id="textcircle"
                d={`M ${size/2} ${size/2} m -${size/2 - 30} 0 a ${size/2 - 30} ${size/2 - 30} 0 1 1 ${(size/2 - 30) * 2} 0 a ${size/2 - 30} ${size/2 - 30} 0 1 1 -${(size/2 - 30) * 2} 0`}
              />
            </defs>
            <text className="fill-black dark:fill-white text-sm font-bold tracking-[0.3em] uppercase">
              <textPath href="#textcircle" startOffset="0%">
                {text.split('').join(' • ')} • 
              </textPath>
            </text>
          </svg>
        </motion.div>

        {/* Outer circle border - always visible */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-black/50 dark:border-white/80"
          animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Multiple concentric target circles */}
        <motion.div
          className="absolute inset-6 rounded-full border border-black/30 dark:border-white/60"
          animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        />

        <motion.div
          className="absolute inset-12 rounded-full border border-black/25 dark:border-white/50"
          animate={isHovered ? { scale: 1.15 } : { scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        />

        <motion.div
          className="absolute inset-18 rounded-full border border-black/20 dark:border-white/40"
          animate={isHovered ? { scale: 1.2 } : { scale: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        />

        {/* Center image - always visible with enhanced hover */}
        <motion.div
          className="absolute inset-12 sm:inset-14 md:inset-16 rounded-full overflow-hidden border-4 border-black/80 dark:border-white/80 shadow-2xl"
          initial={{ opacity: 1, scale: 1 }}
          animate={isHovered ? { 
            opacity: 1, 
            scale: 1.1,
          } : { 
            opacity: 0.9, 
            scale: 1,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 150px, (max-width: 1200px) 200px, 250px"
          />
        </motion.div>

        {/* Center crosshair - always visible but more prominent on hover */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          animate={isHovered ? { 
            opacity: 1,
            scale: 1.3 
          } : { 
            opacity: 0.7,
            scale: 1 
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Horizontal line */}
          <motion.div
            className="absolute bg-black dark:bg-white"
            animate={isHovered ? { 
              width: 50, 
              height: 3 
            } : { 
              width: 30, 
              height: 2 
            }}
            transition={{ duration: 0.3 }}
          />
          {/* Vertical line */}
          <motion.div
            className="absolute bg-black dark:bg-white"
            animate={isHovered ? { 
              height: 50, 
              width: 3 
            } : { 
              height: 30, 
              width: 2 
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Animated pulse rings on hover */}
        {isHovered && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-black/50 dark:border-white/70"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-black/30 dark:border-white/50"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
            />
          </>
        )}

        {/* Floating particles around the target */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-black/60 dark:bg-white/80 rounded-full"
            style={{
              left: `${50 + Math.cos((i * 60) * Math.PI / 180) * (size/2 + 20)}px`,
              top: `${50 + Math.sin((i * 60) * Math.PI / 180) * (size/2 + 20)}px`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.6, 1, 0.6],
              x: [0, Math.cos((i * 60) * Math.PI / 180) * 10, 0],
              y: [0, Math.sin((i * 60) * Math.PI / 180) * 10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2
            }}
          />
        ))}
      </motion.div>

      {/* Enhanced floating cursor follower */}
      <motion.div
        className="fixed border-2 border-black dark:border-white rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          width: isHovered ? 24 : 16,
          height: isHovered ? 24 : 16,
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          opacity: isHovered ? 1 : 0.6
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28
        }}
      />
    </div>
  );
};