"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CursorPosition {
  x: number;
  y: number;
}

export const CursorFollowAnimation = () => {
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateCursorPosition = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', updateCursorPosition);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateCursorPosition);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Create multiple follower circles with different delays
  const followers = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    delay: i * 0.1,
    scale: 1 - i * 0.15,
    opacity: 1 - i * 0.15,
  }));

  return (
    <>
      {followers.map((follower) => (
        <motion.div
          key={follower.id}
          className="fixed pointer-events-none z-50 mix-blend-difference"
          animate={{
            x: cursorPosition.x - 12,
            y: cursorPosition.y - 12,
            scale: isVisible ? follower.scale : 0,
            opacity: isVisible ? follower.opacity : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 200 - follower.id * 20,
            damping: 20,
            mass: 0.8,
            delay: follower.delay,
          }}
        >
          <div
            className="w-6 h-6 bg-black dark:bg-white rounded-full"
            style={{
              transform: `scale(${follower.scale})`,
            }}
          />
        </motion.div>
      ))}
      
      {/* Central cursor dot */}
      <motion.div
        className="fixed pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: cursorPosition.x - 4,
          y: cursorPosition.y - 4,
          scale: isVisible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 25,
          mass: 0.5,
        }}
      >
        <div className="w-2 h-2 bg-black dark:bg-white rounded-full" />
      </motion.div>
    </>
  );
};