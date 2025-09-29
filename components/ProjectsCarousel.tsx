"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Github, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    title: "LegalLens",
    period: "2024 - Present",
    description:
      "LegalLens is an AI-powered, privacy-focused assistant for understanding legal documents, detecting risks, and supporting Indian law with multilingual insights. It provides secure uploads, real-time alerts, and seamless cloud integration for reliable contract analysis.",
    tech: ["GCP", "MCP", "Knowledge Graphs", "Blockchain", "System Design"],
    github: "https://github.com/TensorTroops/LegalLens",
    category: "Cloud",
    image: "legallens.jpg",
  },
  {
    title: "Raseed",
    period: "2025 - Present",
    description:
      "Raseed is an AI-powered multimodal assistant for managing receipts, integrating with Google Wallet, and tracking sustainable spending. Built with Flutter and Python, it leverages Vertex AI Agents for financial organization and insights.",
    tech: ["Flutter", "Python", "Vertex AI", "GCP", "FinTech"],
    github: "https://github.com/TensorTroops/Raseed",
    category: "Agentic AI",
    image: "raseed.jpg",
  },
  {
    title: "LegalSphere",
    period: "2024 - Present",
    description:
      "LegalSphere is a voice-interactive legal assistant using Retrieval-Augmented Generation (RAG) to simplify legal queries. With Sarvam AI integration, it enables natural voice-to-voice interaction, making legal guidance intuitive, accessible, and multilingual.",
    tech: ["RAG", "AI Agents", "Sarvam AI", "Voice AI", "GCP"],
    github: "https://github.com/TensorTroops/LegalSphere",
    category: "GenAI",
    image: "legalsphere.png",
  },
  {
    title: "StudyHelper",
    period: "2024",
    description:
      "StudyHelper is a multi-agent academic platform that summarizes notes, auto-generates quizzes, tracks performance, and securely stores sessions in the cloud. It adapts to user needs, making learning interactive and efficient.",
    tech: ["Supabase", "GCP", "Agents", "Cloud", "LLMs"],
    github: "https://github.com/SajeevSenthil/StudyHelper-Backend",
    category: "Full Stack",
    image: "studyhelper.png",
  },
  {
    title: "ChatApp",
    period: "2024",
    description:
      "A lightweight real-time chat application with group messaging, media sharing, and private messages via username tags. Features a minimal UI with gradient design for a simple and stress-free chat experience.",
    tech: ["WebSockets", "Firebase", "Real-time", "Node.js"],
    github: "https://github.com/SajeevSenthil/Real-Time-Chat-Application",
    category: "Networks",
    image: "chatapp.png",
  },
  {
    title: "Code Explainer",
    period: "2024",
    description:
      "This VS Code extension improves code understanding by providing pointwise LLM explanations of selected code. Explanations are saved as editable notes in a sidebar, enhancing developer productivity and refactoring.",
    tech: ["VS Code API", "LLMs", "Python", "Developer Tools"],
    github: "https://github.com/SajeevSenthil/CodeExplainer-VS-Code-Extension",
    category: "Developer Tools",
    image: "code.png",
  },
];

const GITHUB_LETTERS = ["G", "I", "T", "H", "U", "B"];

const ProjectsCarousel = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const openProject = (index: number) => setSelectedProject(index);
  const closeProject = () => setSelectedProject(null);

  const selectedProjectData =
    selectedProject !== null ? projects[selectedProject] : null;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white dark:bg-black py-16 text-neutral-900 dark:text-white"
    >
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Check my latest works
          </h2>
          <p className="max-w-2xl text-lg text-neutral-600 dark:text-gray-400">
            Tap each project to know more.
          </p>
        </div>

        <LayoutGroup>
          <motion.div
            layout
            className="grid grid-cols-1 place-items-center gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            {projects.map((project, index) => (
              <motion.button
                key={project.title}
                layoutId={`project-card-${index}`}
                type="button"
                onClick={() => openProject(index)}
                className="group relative w-full max-w-xs sm:max-w-sm focus:outline-none"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  layout
                  className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 dark:border-gray-800 bg-white dark:bg-black backdrop-blur-xl shadow-2xl transition-shadow duration-300 group-hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.1)] dark:group-hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
                >
                  <motion.div
                    className="pointer-events-none absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, rgba(100,100,100,0.08) 1px, transparent 1px), linear-gradient(180deg, rgba(100,100,100,0.08) 1px, transparent 1px)",
                      backgroundSize: "36px 36px",
                    }}
                    animate={{ backgroundPosition: ["0px 0px", "36px 36px"] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    layout
                    className="relative h-40 w-full overflow-hidden sm:h-44"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 dark:from-white/35 via-black/10 dark:via-white/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-neutral-500 dark:border-white/50 bg-neutral-100 dark:bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-900 dark:text-black">
                      {project.category}
                    </span>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 dark:border-white/20 bg-white/70 dark:bg-black/70 text-neutral-900 dark:text-white transition hover:bg-white/90 dark:hover:bg-black/90"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Github className="h-4 w-4" />
                    </motion.a>
                  </motion.div>

                  <motion.div layout className="flex flex-1 flex-col gap-5 p-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold leading-tight text-neutral-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-neutral-700 dark:text-gray-300 line-clamp-4">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 text-xs text-neutral-800 dark:text-gray-100">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neutral-400 dark:border-white/40 bg-neutral-100 dark:bg-white/10 px-3 py-1 text-[11px] text-neutral-900 dark:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="rounded-full border border-neutral-300 dark:border-white/30 bg-neutral-50 dark:bg-white/5 px-3 py-1 text-[11px] text-neutral-800 dark:text-gray-100">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence>
            {selectedProjectData && (
              <motion.div
                className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 dark:bg-black/70 p-4 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeProject}
              >
                <motion.div
                  layoutId={`project-card-${selectedProject}`}
                  className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-neutral-300 dark:border-gray-800/60 bg-white dark:bg-gray-950 shadow-2xl"
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={closeProject}
                    className="absolute right-4 top-4 z-10 rounded-full border border-neutral-300 dark:border-white/10 bg-white/60 dark:bg-black/60 p-2 text-neutral-900 dark:text-white transition hover:bg-white/90 dark:hover:bg-black/80"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <motion.div layout className="relative h-64 w-full sm:h-72">
                    <Image
                      src={selectedProjectData.image}
                      alt={selectedProjectData.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-black via-white/20 dark:via-black/20 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-neutral-400 dark:border-gray-600/40 bg-white/70 dark:bg-black/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-800 dark:text-gray-200">
                      {selectedProjectData.category}
                    </span>
                  </motion.div>

                  <motion.div layout className="flex flex-col gap-6 p-8">
                    <div className="space-y-3">
                      <h3 className="text-3xl font-semibold leading-tight text-neutral-900 dark:text-white">
                        {selectedProjectData.title}
                      </h3>
                      <p className="text-base leading-relaxed text-neutral-700 dark:text-gray-300">
                        {selectedProjectData.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedProjectData.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neutral-300 dark:border-gray-700/50 bg-neutral-100 dark:bg-gray-900/60 px-4 py-2 text-sm text-neutral-800 dark:text-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.a
                      href={selectedProjectData.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-neutral-500 dark:border-black/50 bg-neutral-800 dark:bg-black/60 px-6 py-3 text-lg font-semibold text-white dark:text-gray-200 transition hover:bg-neutral-700 dark:hover:bg-black/80"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Github className="h-5 w-5" />
                      View on GitHub
                    </motion.a>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </LayoutGroup>

        <div className="mt-20 flex flex-col items-center gap-6 text-center">
          <motion.p
            className="max-w-xl text-base text-neutral-600 dark:text-gray-200"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            Explore everything I&apos;ve built hit the GitHub button below to dive
            into the full collection.
          </motion.p>

          <motion.button
            type="button"
            onClick={() => window.open("https://github.com/SajeevSenthil", "_blank")}
            aria-label="View more work on GitHub"
            className="relative overflow-hidden rounded-full border border-neutral-400 dark:border-white/40 bg-white dark:bg-black px-10 py-4 text-lg font-semibold text-neutral-900 dark:text-white shadow-[0_25px_50px_-22px_rgba(0,0,0,0.15)] dark:shadow-[0_25px_50px_-22px_rgba(255,255,255,0.35)]"
            initial="loop"
            animate="loop"
            whileHover="hover"
            whileTap="tap"
          >
            <div className="flex items-center justify-center gap-2">
              {GITHUB_LETTERS.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  custom={index}
                  variants={{
                    loop: (i: number) => ({
                      y: [-4, 0, -2, 0],
                      transition: {
                        delay: i * 0.12,
                        duration: 1.6,
                        repeat: Infinity,
                        repeatDelay: 1.2,
                        ease: "easeInOut",
                      },
                    }),
                    hover: {
                      y: -12,
                      transition: { type: "spring", stiffness: 520, damping: 18 },
                    },
                    tap: {
                      y: 2,
                      transition: { type: "spring", stiffness: 540, damping: 22 },
                    },
                  }}
                  initial={false}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-300 dark:border-white/30 bg-white dark:bg-black text-sm font-semibold uppercase text-neutral-900 dark:text-white"
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </motion.button>

          <motion.div
            className="flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-emerald-100"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="text-neutral-500 dark:text-emerald-200/60">Less</span>
            <span className="inline-flex h-3 w-3 rounded-full bg-neutral-300 dark:bg-emerald-900" />
            <span className="inline-flex h-3 w-3 rounded-full bg-neutral-500 dark:bg-emerald-700" />
            <span className="inline-flex h-3 w-3 rounded-full bg-neutral-700 dark:bg-emerald-500" />
            <span className="inline-flex h-3 w-3 rounded-full bg-neutral-900 dark:bg-emerald-300" />
            <span className="text-neutral-700 dark:text-emerald-200">More</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCarousel;
