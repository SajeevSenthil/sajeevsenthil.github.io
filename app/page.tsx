"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, Linkedin, Mail, Download, ArrowUp, Moon, Sun, Code, BookOpen, Trophy, Target, Zap, Users, Brain, Lightbulb, Award, CheckCircle } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Import components
import Spotlight from '@/components/backgrounds/Spotlight';
import GrindJourney from '@/components/GrindJourney';
import { FloatingTargetCursor } from '@/components/FloatingTargetCursor';
import { GridBackground } from '@/components/GridBackground';
import { CursorFollowAnimation } from '@/components/CursorFollowAnimation';
import ProjectsCarousel from '@/components/ProjectsCarousel';
import ExperienceSimple from '@/components/ExperienceSimple';
import TechStack from '@/components/TechStack';

const CONTACT_LINKS = [
  {
    label: 'Email',
    icon: Mail,
    href: 'mailto:sajeevs0706@gmail.com',
    aria: 'Send an email to Sajeev',
  },
  {
    label: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/sajeev-senthil-35814a2b8',
    aria: 'Connect on LinkedIn',
  },
  {
    label: 'Resume',
    icon: Download,
    href: 'https://1drv.ms/b/c/a2184a82802a3233/EV5wpeLcLfpJsifgTJAlUM8BVOR26ksDzJUn5Aj6mkjWxA?e=steTOa',
    aria: 'Download or view resume',
  },
  {
    label: 'GitHub',
    icon: Github,
    href: 'https://github.com/SajeevSenthil',
    aria: 'View Sajeev on GitHub',
  },
] as const;

// Animation wrapper component with scroll highlight effect
const AnimatedSection = ({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
      className={className}
      style={{
        background: inView ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.02) 50%, transparent 100%)' : 'transparent'
      }}
    >
      {children}
    </motion.div>
  );
};

// Theme toggle component
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <motion.button
      onClick={() => setIsDark(!isDark)}
      className="fixed top-8 right-8 z-50 p-3 bg-white dark:bg-black border-2 border-black dark:border-white rounded-full transition-colors duration-200"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-black dark:text-white" />
      ) : (
        <Moon className="h-5 w-5 text-black dark:text-white" />
      )}
    </motion.button>
  );
};

// Back to top button component
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-black dark:bg-white text-white dark:text-black rounded-full shadow-lg transition-colors duration-200 border-2 border-white dark:border-black"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// Scroll Navigation component with dots
const ScrollNavigation = () => {
  const [activeSection, setActiveSection] = useState(0);
  const sections = useMemo(() => [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'techskills', label: 'Tech Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'education', label: 'Education' },
    { id: 'connect', label: 'Connect' }
  ], []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 300;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed left-8 top-1/2 transform -translate-y-1/2 z-50">
      <div className="flex flex-col space-y-4">
        {sections.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="group relative flex items-center"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Dot */}
            <motion.div
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                activeSection === index
                  ? 'bg-black dark:bg-white border-black dark:border-white scale-125'
                  : 'bg-transparent border-gray-400 dark:border-gray-500 hover:border-black dark:hover:border-white'
              }`}
              animate={{
                scale: activeSection === index ? 1.25 : 1,
                backgroundColor: activeSection === index 
                  ? 'var(--foreground)' 
                  : 'transparent'
              }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Label - appears on hover */}
            <motion.div
              className="absolute left-6 px-3 py-1 bg-black dark:bg-white text-white dark:text-black text-sm rounded-md whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              initial={{ opacity: 0, x: -10, scale: 0.8 }}
              whileHover={{ 
                opacity: 1, 
                x: 0, 
                scale: 1 
              }}
              transition={{ duration: 0.2 }}
            >
              {section.label}
              
              {/* Arrow */}
              <div className="absolute right-full top-1/2 transform -translate-y-1/2">
                <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-black dark:border-r-white" />
              </div>
            </motion.div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

// Main page component
export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="text-black dark:text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-white dark:bg-black text-black dark:text-white overflow-x-hidden">
      <CursorFollowAnimation />
      <ThemeToggle />
      <ScrollNavigation />
      
      {/* Hero/Landing Section with Moving Target */}
      <section className="relative min-h-screen flex items-center justify-center bg-white dark:bg-black overflow-hidden" id="home">
        {/* Grid Background Animation */}
        <GridBackground />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative">
          
          {/* Moving Target with Hidden Photo - Above Name */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative z-10 mb-12"
          >
            <FloatingTargetCursor
              imageSrc="me.jpeg"
              imageAlt="Sajeev Senthil Profile Photo"
              text="AI ENGINEER"
              size={250}
            />
          </motion.div>

          {/* Main Name Display - Below Target */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="relative z-10"
          >
            {/* Small Greeting */}
            <motion.p
              className="text-lg text-gray-500 dark:text-gray-400 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
            >
              Hi I&apos;m
            </motion.p>

            {/* Main Name */}
            <motion.h1
              className="text-6xl sm:text-8xl lg:text-9xl font-bold text-black dark:text-white leading-tight mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              Sajeev Senthil
            </motion.h1>
            
            {/* Enhanced Caption with Smooth Highlight */}
            <div className="max-w-4xl mx-auto">
              <motion.div
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.6 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                <p className="text-xl text-gray-600 dark:text-gray-300 relative z-10 py-4 px-6 rounded-lg transition-all duration-300 leading-relaxed">
                  Crafting intelligence at the intersection of math, code, and systems. I don&apos;t just learn,  
                  <><br /></>I reverse engineer, dry run, and debug until the concept clicks at its core.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section
        className="relative overflow-hidden py-20 bg-white dark:bg-black"
        id="about"
      >
        <div className="pointer-events-none absolute inset-0">
          <Spotlight
            className="-top-64 left-1/2 -translate-x-1/2 md:-top-40"
            size={720}
            fade={75}
          />
          <Spotlight
            className="top-32 right-[-20%] hidden md:block"
            color="208,208,208"
            size={520}
            fade={82}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-black dark:text-white sm:text-4xl">
                About Me
              </h2>
              <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
                Driven by curiosity and the thrill of understanding how things actually work
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="max-w-4xl mx-auto">
              {/* Main About Content with Scroll Highlights */}
              <div className="space-y-8 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                
                {/* Single Combined Paragraph - Animated on scroll */}
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                >
                  <motion.div
                    className="absolute -left-4 top-0 w-1 bg-black dark:bg-white rounded-full"
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                  />
                  <p className="pl-8">
                    I am <span className="font-semibold text-black dark:text-white">Sajeev</span>, a developer driven by curiosity and the thrill of asking 
                    <span className="italic text-black dark:text-white"> &ldquo;how does it actually work?&rdquo;</span> Whether it&apos;s AI, system design, or debugging edge cases, 
                    I&apos;m in it for the depth, the grind, and the satisfaction of solving problems that matter. I read books, listen to music, and solve math for fun, because 
                    <span className="font-semibold text-black dark:text-white"> learning is not a task, it&apos;s a rhythm</span>. 
                    You&apos;ll find me grinding LeetCode like a daily puzzle, dry-running logic until it clicks, and building scalable apps that think. 
                    <span className="font-semibold text-black dark:text-white">Chill by nature, relentless by habit</span> .
                    I don&apos;t just build systems, I shape ideas into things that move, adapt, and stand tall in the real world.
                  </p>
                </motion.div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Achievements Horizontal Scrolling Section */}
      <section className="py-20 bg-white dark:bg-black" id="achievements">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.6,
                type: "spring",
                stiffness: 120,
                damping: 12
              }}
            >
              <motion.h2 
                className="text-3xl font-bold text-black dark:text-white sm:text-4xl"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.span
                  className="inline-block text-black dark:text-white"
                  whileInView={{ 
                    scale: [1, 1.05, 1],
                    textShadow: [
                      "0px 0px 0px rgba(255, 107, 53, 0)",
                      "0px 0px 20px rgba(255, 107, 53, 0.5)",
                      "0px 0px 0px rgba(255, 107, 53, 0)"
                    ]
                  }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 2, 
                    delay: 0.5,
                    repeat: 0
                  }}
                >
                  Achievements
                </motion.span>
              </motion.h2>
              <motion.p 
                className="mt-4 text-xl text-black dark:text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Hackathon victories and breakthrough moments
              </motion.p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="w-full">
              {/* User-Controlled Horizontal Scrolling Container - Centered */}
              <div className="flex justify-center">
                <div className="overflow-x-auto overflow-y-hidden scrollbar-hide max-w-screen-xl">
                  <motion.div 
                    className="flex gap-8 pb-4 px-4 min-w-max justify-center"
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100,
                      damping: 15
                    }}
                  >
                {/* Achievement Card 1 - Google Cloud Agentic AI */}
                <motion.div 
                  className="flex-shrink-0"
                  initial={{ opacity: 0, y: 50, rotateX: 15 }}
                  animate={{ 
                    opacity: 1, 
                    y: [0, -10, 0],
                    rotateX: 0
                  }}
                  transition={{ 
                    opacity: { duration: 0.8, delay: 0.2 },
                    rotateX: { duration: 0.8, delay: 0.2 },
                    y: { duration: 4, repeat: Infinity, repeatType: "loop" }
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.25)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  style={{ perspective: 1000 }}
                >
                  <div className="relative w-80 h-[600px] rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-white dark:bg-black backdrop-blur-sm flex-shrink-0">
                    {/* Clean theme-aware background */}
                    <div className="absolute inset-0 bg-white dark:bg-black" />
                    
                    {/* Floating Elements */}
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-gray-800 dark:bg-white rounded-full opacity-30"
                          animate={{
                            x: [0, 100, -50, 0],
                            y: [0, -80, 40, 0],
                            opacity: [0.3, 0.8, 0.1, 0.3],
                            scale: [1, 1.5, 0.5, 1]
                          }}
                          transition={{
                            duration: 6 + i,
                            repeat: Infinity,
                            repeatType: "loop",
                            delay: i * 0.8
                          }}
                          style={{
                            left: `${15 + i * 12}%`,
                            top: `${10 + i * 15}%`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 p-4 h-full flex flex-col">
                      {/* Photo - Top - Standardized */}
                      <motion.div 
                        className="w-full h-40 rounded-lg overflow-hidden mb-4 flex-shrink-0"
                        whileHover={{ 
                          scale: 1.08, 
                          rotate: 1,
                          boxShadow: "0 10px 30px rgba(255, 255, 255, 0.2)"
                        }}
                        transition={{ 
                          duration: 0.3,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        <Image 
                          src="agentic.jpg" 
                          alt="Google Cloud Agentic AI Hackathon Achievement"
                          width={384}
                          height={160}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div 
                          className="p-2 bg-white dark:bg-white rounded-full"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Award className="h-5 w-5 text-black dark:text-black" />
                        </motion.div>
                        <div>
                          <h3 className="text-lg font-bold text-black dark:text-white">
                            Breakthrough Award
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-xs">
                            2025 Gen AI
                          </p>
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-xl font-semibold text-black dark:text-white mb-4 leading-tight">
                        Google Cloud Agentic AI Day
                      </h4>
                      
                      {/* Description - Standardized */}
                      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-lg p-3 flex-grow">
                        <p className="text-black dark:text-white text-sm leading-relaxed">
                          Over 57,000 developers signed up, submitted 9100+ ideas, 700+ top teams were selected with 650+ professional teams and only 50+ student teams for the 30 hour in person Hackathon at Bangalore (BIEC). From that, our team <strong>Tensor Troops</strong> was the only student team in the top 15 finalists for our problem statement.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Achievement Card 2 - GenderX AI Hackathon */}
                <motion.div 
                  className="flex-shrink-0"
                  initial={{ opacity: 0, y: 50, rotateX: 15 }}
                  animate={{ 
                    opacity: 1, 
                    y: [0, -8, 0],
                    rotateX: 0
                  }}
                  transition={{ 
                    opacity: { duration: 0.8, delay: 0.4 },
                    rotateX: { duration: 0.8, delay: 0.4 },
                    y: { duration: 4.5, repeat: Infinity, repeatType: "loop" }
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: -5,
                    boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.25)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  style={{ perspective: 1000 }}
                >
                  <div className="relative w-80 h-[600px] rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-white dark:bg-black backdrop-blur-sm flex-shrink-0">
                    {/* Clean theme-aware background */}
                    <div className="absolute inset-0 bg-white dark:bg-black" />
                    
                    {/* Floating Elements */}
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-gray-800 dark:bg-white rounded-full opacity-30"
                          animate={{
                            x: [0, -80, 60, 0],
                            y: [0, 70, -30, 0],
                            opacity: [0.3, 0.7, 0.2, 0.3],
                            scale: [1, 1.2, 0.8, 1]
                          }}
                          transition={{
                            duration: 7 + i,
                            repeat: Infinity,
                            repeatType: "loop",
                            delay: i * 0.6
                          }}
                          style={{
                            left: `${10 + i * 14}%`,
                            top: `${5 + i * 18}%`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 p-4 h-full flex flex-col">
                      {/* Photo - Top - Standardized */}
                      <motion.div 
                        className="w-full h-40 rounded-lg overflow-hidden mb-4 flex-shrink-0"
                        whileHover={{ 
                          scale: 1.08, 
                          rotate: -1,
                          boxShadow: "0 10px 30px rgba(255, 255, 255, 0.2)"
                        }}
                        transition={{ 
                          duration: 0.3,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        <Image 
                          src="gender.jpg" 
                          alt="GenderX AI Hackathon Achievement"
                          width={384}
                          height={160}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div 
                          className="p-2 bg-white dark:bg-white rounded-full"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Trophy className="h-5 w-5 text-black dark:text-black" />
                        </motion.div>
                        <div>
                          <h3 className="text-lg font-bold text-black dark:text-white">
                            Second Runner Up
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-xs">
                            2024-25
                          </p>
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-xl font-semibold text-black dark:text-white mb-4 leading-tight">
                        GenderX AI Hackathon
                      </h4>
                      
                      {/* Description - Standardized */}
                      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-lg p-3 flex-grow">
                        <p className="text-black dark:text-white text-sm leading-relaxed">
                          550+ registrations, 50+ teams participated in the GenAI × Gender Tech hackathon 2024-25. Our team secured <strong>second runner up</strong> position by developing innovative AI solutions focused on gender inclusivity and empowerment through cutting-edge technology.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Achievement Card 3 - Open Source Contributions */}
                <motion.div 
                  className="flex-shrink-0"
                  initial={{ opacity: 0, y: 50, rotateX: 15 }}
                  animate={{ 
                    opacity: 1, 
                    y: [0, -12, 0],
                    rotateX: 0
                  }}
                  transition={{ 
                    opacity: { duration: 0.8, delay: 0.6 },
                    rotateX: { duration: 0.8, delay: 0.6 },
                    y: { duration: 5, repeat: Infinity, repeatType: "loop" }
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.25)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  style={{ perspective: 1000 }}
                >
                  <div className="relative w-80 h-[600px] rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-2xl bg-white dark:bg-black backdrop-blur-sm flex-shrink-0">
                    {/* Clean theme-aware background */}
                    <div className="absolute inset-0 bg-white dark:bg-black" />
                    
                    {/* Floating Elements */}
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-gray-800 dark:bg-white rounded-full opacity-30"
                          animate={{
                            x: [0, 60, -80, 0],
                            y: [0, -60, 80, 0],
                            opacity: [0.3, 0.9, 0.2, 0.3],
                            scale: [1, 1.3, 0.7, 1]
                          }}
                          transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            repeatType: "loop",
                            delay: i * 0.7
                          }}
                          style={{
                            left: `${12 + i * 13}%`,
                            top: `${8 + i * 16}%`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10 p-4 h-full flex flex-col">
                      {/* Photo - Top - Standardized */}
                      <motion.div 
                        className="w-full h-40 rounded-lg overflow-hidden mb-4 flex-shrink-0"
                        whileHover={{ 
                          scale: 1.08, 
                          rotate: 1,
                          boxShadow: "0 10px 30px rgba(255, 255, 255, 0.2)"
                        }}
                        transition={{ 
                          duration: 0.3,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        <Image 
                          src="open.png" 
                          alt="Open Source Contributions"
                          width={384}
                          height={160}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div 
                          className="p-2 bg-white dark:bg-white rounded-full"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Code className="h-5 w-5 text-black dark:text-black" />
                        </motion.div>
                        <div>
                          <h3 className="text-lg font-bold text-black dark:text-white">
                            Open Source Contributor
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-xs">
                            2025 Active
                          </p>
                        </div>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-xl font-semibold text-black dark:text-white mb-4 leading-tight">
                        Open Source Contributions
                      </h4>
                      
                      {/* Description - Standardized */}
                      <div className="bg-white dark:bg-gray-800 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-lg p-3 flex-grow">
                        <p className="text-black dark:text-white text-sm leading-relaxed">
                          Made contributions to this open-source project by implementing <strong>core algorithms in Python</strong>, with a focus on clarity and learning. Active participation in community-driven development with clean, well-documented code contributions.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
                  </motion.div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Tech Skills Section */}
      <section className="py-20" id="techskills">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection delay={0.3}>
            <TechStack />
          </AnimatedSection>
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsCarousel />

      
      {/* My Journey Section */}
      <section className="py-20 bg-white dark:bg-black" id="journey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GrindJourney />
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-white dark:bg-black" id="education">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-12 space-y-3 text-left sm:text-center">
              <p className="text-xl font-semibold uppercase tracking-[0.4em] text-neutral-700 dark:text-white/75 sm:text-2xl">
                Education
              </p>
              <p className="text-base text-neutral-600 dark:text-white/60">
                A focused journey into artificial intelligence engineering.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="flex flex-col gap-5 rounded-3xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-white/5 p-6 text-neutral-900 dark:text-white shadow-[0_35px_90px_-60px_rgba(0,0,0,0.05)] dark:shadow-[0_35px_90px_-60px_rgba(0,0,0,0.95)] sm:flex-row sm:items-center sm:gap-6 sm:p-8">
              <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border border-neutral-300 dark:border-white/20 bg-white dark:bg-white/10">
                <Image
                  src="education.jpg"
                  alt="Amrita Vishwa Vidyapeetham logo"
                  fill
                  className="object-contain object-center p-2"
                  sizes="64px"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2">
                <h3 className="text-xl font-semibold sm:text-2xl">
                  Amrita Vishwa Vidyapeetham
                </h3>
                <p className="text-sm text-neutral-600 dark:text-white/70 sm:text-base">
                  Bachelor of Technology in Artificial Intelligence Engineering
                </p>
              </div>

              <div className="self-start rounded-full border border-neutral-300 dark:border-white/20 bg-neutral-100 dark:bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-700 dark:text-white/70 sm:self-center">
                2023 – 2027
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ExperienceSimple />

      {/* Connect Section */}
      <section className="relative overflow-hidden bg-white py-16 transition-colors duration-500 dark:bg-black" id="connect">
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-12 px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                Let&apos;s Connect
              </h2>
              <p className="text-base text-neutral-600 dark:text-neutral-300">
                Reach out anytime email, LinkedIn, or GitHub all land in my inbox.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-neutral-300/80 dark:border-white/30"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, ease: "linear", repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-4 rounded-full border-2 border-neutral-200/60 dark:border-white/20"
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 15, ease: "linear", repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border border-neutral-200/40 dark:border-white/15"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 25, ease: "linear", repeat: Infinity }}
              />

              <div className="flex items-center gap-6" style={{ position: 'relative', zIndex: 9999 }}>
                {CONTACT_LINKS.map((social, index) => (
                  <button
                    key={social.label}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log('Clicking:', social.label, social.href);
                      if (social.href.startsWith('mailto:')) {
                        window.location.href = social.href;
                      } else {
                        window.open(social.href, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200/60 bg-white/90 text-neutral-900 shadow-lg hover:shadow-xl dark:border-white/15 dark:bg-white/10 dark:text-white cursor-pointer"
                    aria-label={social.aria}
                    title={social.href}
                    style={{ 
                      pointerEvents: 'auto',
                      position: 'relative',
                      zIndex: 10000,
                      isolation: 'isolate'
                    }}
                  >
                    <social.icon className="h-6 w-6" style={{ pointerEvents: 'none' }} />
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(15,23,42,0.08),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />
      </section>

      <BackToTop />
    </div>
  );
}
