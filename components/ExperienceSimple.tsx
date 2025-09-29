"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar } from "lucide-react";

type Experience = {
  role: string;
  organization: string;
  subtitle: string;
  period: string;
  logoPattern: string;
};

const experiences: Experience[] = [
  {
    role: "President",
    organization: "Tensor Club",
    subtitle: "AI Club · Amrita Vishwa Vidyapeetham",
    period: "2024 – Present",
    logoPattern: "url(tensor.png)",
  },
  {
    role: "AIoT Team Lead",
    organization: "Intel IoT Club of Amrita",
    subtitle: "AI + Edge Systems Innovation",
    period: "2024 – 2025",
    logoPattern: "url(iot.png)",
  },
  {
    role: "Web & Logistics Team Member",
    organization: "IETE Amrita Students Forum",
    subtitle: "Web Development · Events · Community · ",
    period: "2024 – 2025",
    logoPattern: "url(iete.png)",
  },
];

const AnimatedSection = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const timelineVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.28,
      delayChildren: 0.2,
    },
  },
};

const timelineItemVariants = {
  initial: { opacity: 0, y: 90, scale: 0.94 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const dotVariants = {
  initial: { scale: 0.4, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

const Timeline = ({ data }: { data: Experience[] }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <motion.ul
      ref={ref}
      variants={timelineVariants}
      initial="initial"
      animate={inView ? "animate" : "initial"}
  className="relative mx-auto max-w-5xl space-y-8 before:absolute before:inset-y-6 before:left-[1.2rem] before:w-px before:bg-neutral-300 dark:before:bg-white/15 before:content-[''] sm:space-y-10 sm:before:left-[1.7rem]"
    >
      {data.map((experience) => (
        <motion.li
          key={experience.organization}
          variants={timelineItemVariants}
          className="group relative pl-[3.75rem] sm:pl-[5.25rem]"
        >
          <motion.span
            variants={dotVariants}
            className="absolute left-[0.35rem] top-8 flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 dark:border-white/25 bg-white dark:bg-black/80 shadow-[0_12px_32px_rgba(0,0,0,0.15)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:left-[0.85rem]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-600 dark:bg-white/80 transition-transform duration-500 group-hover:scale-125" />
          </motion.span>

          <motion.div
            whileHover={{ y: -10, scale: 1.01 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-gradient-to-br from-white via-neutral-50/50 to-transparent dark:from-white/10 dark:via-white/5 dark:to-transparent p-5 text-neutral-900 dark:text-white shadow-[0_20px_50px_-35px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-35px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-6"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(100,100,100,0.15),transparent_68%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_68%)]" />
            </div>

            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
              <div
                className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-lg border border-neutral-300 dark:border-white/15 bg-white dark:bg-black/60 shadow-inner"
                style={{
                  backgroundImage: experience.logoPattern,
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <span className="sr-only">{experience.organization} logo</span>
              </div>

              <div className="flex-1 space-y-2.5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <p className="text-[0.6rem] font-medium uppercase tracking-[0.38em] text-neutral-600 dark:text-white/60 sm:text-[0.68rem]">
                      {experience.role}
                    </p>
                    <h3 className="text-xl font-semibold sm:text-2xl">
                      {experience.organization}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-white/55 sm:text-sm">
                      {experience.subtitle}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-white/15 bg-neutral-100 dark:bg-white/10 px-3.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-neutral-700 dark:text-white/70 sm:text-[0.7rem]">
                    <Calendar className="h-3 w-3" />
                    <span>{experience.period}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default function ExperienceSection() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-black py-20" id="experience">
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        {/* Background blur effects removed for cleaner appearance */}
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mb-12 text-center text-neutral-900 dark:text-white">
            <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              Experience
            </h2>
          </div>
        </AnimatedSection>

        <Timeline data={experiences} />
      </div>
    </section>
  );
}
