"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type Feature = {
  step: string;
  title: string;
  content: string;
  image: string;
};

type T21FeatureSectionProps = {
  features: Feature[];
  title?: string;
  description?: string;
  autoPlayInterval?: number;
  imageHeight?: string;
  className?: string;
  badgeLabel?: string;
};

const fadeVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const progressVariants = {
  initial: { width: "0%" },
  animate: { width: "100%" },
};

const AUTO_PLAY_DEFAULT = 6000;

const T21FeatureSection: React.FC<T21FeatureSectionProps> = ({
  features,
  title = "Your Journey Starts Here",
  description = "Each milestone stacks on the last — watch the compounding effect unfold.",
  autoPlayInterval = AUTO_PLAY_DEFAULT,
  imageHeight = "h-[420px]",
  className,
  badgeLabel = "Chapter by chapter",
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeFeatures = useMemo(() => features.filter(Boolean), [features]);
  const hasFeatures = safeFeatures.length > 0;

  useEffect(() => {
    if (!hasFeatures) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeFeatures.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlayInterval, hasFeatures, safeFeatures.length]);

  const activeFeature = hasFeatures ? safeFeatures[activeIndex] : null;

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-black/75 p-8 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-12",
        className
      )}
    >
      <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
        <div className="space-y-6">
          <div>
            {badgeLabel && (
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/50">
                {badgeLabel}
              </p>
            )}
            <h2 className="mt-4 bg-gradient-to-br from-white via-white/80 to-white/50 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
              {title}
            </h2>
            {description && (
              <p className="mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
                {description}
              </p>
            )}
          </div>

          <div className="space-y-4">
            {safeFeatures.map((feature, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={feature.step + feature.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group relative flex w-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition",
                    isActive
                      ? "border-white/25 bg-white/10"
                      : "hover:border-white/15 hover:bg-white/8"
                  )}
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/80 text-xs font-semibold uppercase text-white">
                    {feature.step}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-semibold text-emerald-300/90">
                        {feature.title}
                      </p>
                      <span
                        className={cn(
                          "h-1 rounded-full bg-emerald-400/50 transition-all",
                          isActive ? "w-10" : "w-5 opacity-50"
                        )}
                      />
                    </div>
                    <p className="text-sm text-white/75">{feature.content}</p>
                  </div>

                  {isActive && (
                    <motion.span
                      layoutId="feature-highlight"
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-emerald-400/40"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className={cn("overflow-hidden rounded-3xl border border-white/15 bg-black/40", imageHeight)}>
            <AnimatePresence mode="wait">
              {activeFeature && (
                <motion.div
                  key={activeFeature.title}
                  variants={fadeVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeFeature.image}
                    alt={activeFeature.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <motion.h3
                      className="text-2xl font-semibold"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      {activeFeature.title}
                    </motion.h3>
                    <motion.p
                      className="mt-2 text-sm text-white/80"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      {activeFeature.content}
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {hasFeatures && (
            <div className="mt-4 flex items-center gap-3">
              {safeFeatures.map((_, index) => (
                <div key={index} className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.span
                    variants={progressVariants}
                    initial="initial"
                    animate={index === activeIndex ? "animate" : undefined}
                    transition={{ duration: autoPlayInterval / 1000, ease: "linear" }}
                    className={cn(
                      "absolute inset-0 origin-left rounded-full bg-emerald-400/80",
                      index !== activeIndex && "scale-x-0"
                    )}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default T21FeatureSection;