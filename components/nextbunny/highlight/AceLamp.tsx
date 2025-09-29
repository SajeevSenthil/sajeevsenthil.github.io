"use client";

import { motion } from "framer-motion";
import React from "react";

import { cn } from "@/lib/utils";

type AceLampProps = {
  children: React.ReactNode;
  className?: string;
};

const AceLamp: React.FC<AceLampProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-black/70 p-10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.1)] dark:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.75)] backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:-top-32 before:left-1/2 before:h-72 before:w-[120%] before:-translate-x-1/2 before:rounded-full before:bg-gradient-to-b before:from-neutral-400/35 before:via-neutral-300/10 before:to-transparent dark:before:from-white/35 dark:before:via-white/10 dark:before:to-transparent",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-0 h-[140%] w-[160%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(circle_at_center,_rgba(100,100,100,0.35)_0%,_rgba(100,100,100,0)_60%)] dark:bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.35)_0%,_rgba(255,255,255,0)_60%)]"
        />
        <motion.div
          animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.04, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute left-[15%] top-1/4 h-[65%] w-[55%] rounded-[100%] bg-[radial-gradient(circle_at_center,_rgba(100,100,100,0.18)_0%,_rgba(100,100,100,0)_70%)] dark:bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.18)_0%,_rgba(255,255,255,0)_70%)]"
        />
        <motion.div
          animate={{ opacity: [0.15, 0.4, 0.15], scale: [1, 1.06, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute right-[12%] top-[10%] h-[70%] w-[55%] rounded-[100%] bg-[radial-gradient(circle_at_center,_rgba(100,100,100,0.12)_0%,_rgba(100,100,100,0)_70%)] dark:bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12)_0%,_rgba(255,255,255,0)_70%)]"
        />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default AceLamp;
