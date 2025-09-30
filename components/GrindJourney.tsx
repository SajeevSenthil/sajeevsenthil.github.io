"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaTrophy } from "react-icons/fa6";
import {
  PiEyeDuotone,
  PiFlaskDuotone,
  PiNotebookDuotone,
  PiStackDuotone,
} from "react-icons/pi";
import { SiLeetcode, SiOpenai } from "react-icons/si";

import AceLamp from "@/components/nextbunny/highlight/AceLamp";

type JourneySection = {
  title: string;
  description?: string;
  bullets?: { title: string; detail: string }[];
  icon: ReactNode;
};

const journeySections: JourneySection[] = [

  {
    title: "LeetCode Practice",
    description:
      "I began solving problems on LeetCode inspired by my interest in mathematics. My journey started with recursion problems like factorial and Fibonacci, which naturally led me into dynamic programming with both top-down and bottom-up approaches. From there, I expanded into tree problems and graph algorithms, gradually building a stronger problem-solving foundation. With over 300 problems solved, I see myself as an intermediate still far from mastery, but steadily improving through persistence and practice.",
    icon: <SiLeetcode className="h-7 w-7 text-neutral-900 dark:text-white" />,
  },
  {
    title: "Research Contributions",
    description:
      "My research work has focused on advancing deep learning architectures. I proposed a novel architecture called the Multi-Branch Fused Feed Forward Neural Network, designed to enhance representation learning and improve performance across diverse tasks.",
    icon: <PiFlaskDuotone className="h-6 w-6 text-neutral-700 dark:text-white/85" />,
  },
  {
    title: "Computer Science Foundations",
    icon: <PiStackDuotone className="h-6 w-6 text-neutral-700 dark:text-white/85" />,
    bullets: [
      {
        title: "System Design",
        detail:
          "Exploring distributed systems, scalability, caching strategies, and high availability principles.",
      },
      {
        title: "Operating Systems",
        detail:
          "Gaining insights into processes, scheduling, memory management, and synchronization.",
      },
      {
        title: "Computer Networks",
        detail:
          "Learning the fundamentals of TCP/IP, routing, DNS, HTTP/2, and WebSockets for real-time systems.",
      },
      {
        title: "Databases & Data Systems",
        detail:
          "Studying SQL, indexing, NoSQL models, Firestore internals, and data streaming with Kafka.",
      },
    ],
  },
  {
    title: "Artificial Intelligence Journey",
    description:
      "My path in AI began with a simple machine learning project: predicting house prices using linear regression. From there, I moved to deep learning, working with CNNs and RNNs, and gradually explored transformers and large language models. This led me into the field of generative AI, retrieval-augmented generation, and more advanced directions like Graph RAG, AI agents, and frameworks such as LangChain. I have also worked with graph-driven AI frameworks like LangGraph, MCP and explored automation tools such as n8n within MLOps workflows. Today, I am highly interested in knowledge graphs and their role in building explainable, interconnected AI systems.",
    icon: <SiOpenai className="h-6 w-6 text-neutral-900 dark:text-white" />,
  },
  {
    title: "Hackathon Experience",
    icon: <FaTrophy className="h-6 w-6 text-neutral-700 dark:text-white/85" />,
    bullets: [
      {
        title: "GenderX AI Hackathon",
        detail:
          "Winner for designing AI-driven solutions that promote gender inclusivity.",
      },
      {
        title: "Google Cloud Agentic AI Day",
        detail:
          "Breakthrough Concept Award for pioneering a new approach to agentic AI.",
      },
    ],
  },
  {
    title: "Vision and Areas of Interest",
    description:
      "My vision is to create efficient, scalable, and accessible products that make technology meaningful in real-world contexts. I am a curious learner, focused on applying human knowledge, creativity, and engineering to shape AI into a problem-solving tool rather than a passive technology. I aim to combine knowledge graphs, intelligent systems, and strong computer science foundations to build solutions that empower developers, researchers, and end-users while addressing challenges at scale.",
    icon: <PiEyeDuotone className="h-6 w-6 text-neutral-700 dark:text-white/85" />,
  },
];

const GrindJourney = () => {
  return (
    <AceLamp className="mx-auto max-w-5xl bg-black/85 p-6 sm:p-10 md:p-14">
      <motion.div
        initial={{ opacity: 0.5, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: 0.15, duration: 0.75, ease: "easeOut" }}
        className="space-y-4 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/50">
          The grind that shaped me
        </p>
        <h2 className="bg-gradient-to-br from-neutral-900 to-neutral-700 dark:from-white dark:via-white/80 dark:to-white/50 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
          My Journey
        </h2>
      </motion.div>

      <div className="mt-12 space-y-6">
        {journeySections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.05, duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-black/90 p-6 backdrop-blur-xl shadow-[0_25px_60px_-35px_rgba(0,0,0,0.1)] dark:shadow-[0_25px_60px_-35px_rgba(0,0,0,0.75)]"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/10 dark:from-white/10 via-transparent to-transparent" />
            </div>

            <div className="relative flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center text-neutral-700 dark:text-white/80">
                {section.icon}
              </div>

              <div className="space-y-3 text-left text-neutral-900 dark:text-white">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {section.title}
                  </h3>
                  <motion.span
                    className="h-1 w-12 rounded-full bg-neutral-600 dark:bg-white/60"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.2 + index * 0.05, duration: 0.4, ease: "easeOut" }}
                  />
                </div>

                {section.description && (
                  <p className="text-sm leading-relaxed text-neutral-700 dark:text-white/80 sm:text-base">
                    {section.description}
                  </p>
                )}

                {section.bullets && (
                  <ul className="space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet.title} className="rounded-lg bg-neutral-100 dark:bg-black/40 p-3">
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                          {bullet.title}
                        </p>
                        <p className="text-sm text-neutral-700 dark:text-white/80">
                          {bullet.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="mx-auto mt-8 max-w-2xl space-y-2 rounded-lg border border-neutral-200 dark:border-white/12 bg-white dark:bg-black/80 p-3 text-neutral-900 dark:text-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] sm:p-4"
      >
        <div className="space-y-1 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">
            Problem Solving
          </p>
          <h3 className="text-lg font-semibold">LEETCODE STATS</h3>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
            className="flex-1 rounded-md border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-white/5 p-2 text-center"
          >
            <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-white/55">
              Problems Solved
            </p>
            <p className="mt-1 text-lg font-semibold text-neutral-900 dark:text-white">300+</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.36, duration: 0.5, ease: "easeOut" }}
            className="flex-1 rounded-md border border-neutral-200 dark:border-white/12 bg-neutral-50 dark:bg-white/5"
          >
            <Link
              href="https://leetcode.com/sajsentist"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full items-center justify-center gap-1 rounded-md bg-neutral-800 dark:bg-black/60 px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-neutral-700 dark:hover:bg-white/10"
            >
              <SiLeetcode className="h-3 w-3" />
              <span>Profile</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0.85, scale: 0.99 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.38 }}
          className="overflow-hidden rounded-md border border-neutral-200 dark:border-white/12 bg-white dark:bg-black/90"
        >
          <div className="relative aspect-[16/10] w-full">
            <Image
              src="leetcode.png"
              alt="LeetCode practice heatmap"
              fill
              sizes="50vw"
              className="object-contain object-center"
              priority={false}
            />
          </div>
        </motion.div>
      </motion.section>
    </AceLamp>
  );
};

export default GrindJourney;
