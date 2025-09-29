import { motion } from "framer-motion";
import React from "react";

import { cn } from "@/lib/utils";

type SpotlightProps = {
  className?: string;
  color?: string;
  size?: number;
  fade?: number;
};

const Spotlight: React.FC<SpotlightProps> = ({
  className,
  color = "255,255,255",
  size = 600,
  fade = 70,
}) => {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 0.75, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={cn(
        "pointer-events-none absolute select-none blur-3xl",
        className
      )}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(${color},0.35) 0%, rgba(${color},0) ${fade}%)`,
      }}
    />
  );
};

export default Spotlight;
