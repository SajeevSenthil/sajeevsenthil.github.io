export const headline = ['From research', 'to reality.'];

export const intro =
  "I'm a final-year Computer Science (AI) student at Amrita Vishwa Vidyapeetham. I solve problems for fun, and I like AI for the same reason: there is always a “why and how does this work?” underneath.";

export const focus = [
  'Agentic AI, LLMs and RAG',
  'Applied machine learning and deep learning',
  'Backend engineering, system design, cloud and infrastructure',
];

export const notes = [
  {
    title: 'Research',
    text: "My research focuses on explainable AI, AI safety and LLM reasoning, with three papers published so far.",
  },
  {
    title: 'Beyond the code',
    text: "I've led Tensor Club, Amrita's AI club, and spoken at its workshops on LLM fine-tuning and agentic AI. Away from the screen, I'm usually reading or listening to music.",
  },
];

export type Role = {
  org: string;
  role: string;
  period: string;
  mode?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: 'Shankar & Shankar Law Firm',
    role: 'Freelance Full-Stack Developer',
    period: 'May – Jun 2026',
    mode: 'Freelance · Remote',
    points: [
      'Developed and deployed a full-stack platform on Next.js, with JWT-based authentication and role-based access control for client and administrator portals.',
      'Integrated Razorpay and external communication APIs to automate payments, appointment scheduling and client notifications across Email, WhatsApp and Messenger.',
    ],
  },
];

export const education: { title: string; school: string; period: string; logo?: string }[] = [
  {
    title: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
    school: 'Amrita Vishwa Vidyapeetham, Coimbatore',
    logo: '/amrita-logo.svg',
    period: '2023 – 2027',
  },
  {
    title: 'Higher Secondary (Class 12)',
    school: 'Velammal Bodhi Campus, Ponneri',
    logo: '/velammal-bodhi-logo.png',
    period: '2021 – 2023',
  },
  {
    title: 'Secondary School (Class 10)',
    school: 'Shri Maharishi Vidya Mandir, Dindigul',
    logo: '/smvm-logo.png',
    period: '2019 – 2021',
  },
];

/** icon = file name in public/icons */
export const skills: { group: string; items: { name: string; icon: string }[] }[] = [
  {
    group: 'Programming Languages',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'C++', icon: 'cpp' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Dart', icon: 'dart' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    group: 'AI & ML',
    items: [
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'TensorFlow Lite', icon: 'tensorflow' },
      { name: 'scikit-learn', icon: 'scikitlearn' },
      { name: 'Hugging Face', icon: 'huggingface' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'CrewAI', icon: 'crewai' },
      { name: 'Google ADK', icon: 'google' },
      { name: 'MCP', icon: 'mcp' },
    ],
  },
  {
    group: 'Frameworks & Libraries',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Django', icon: 'django' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Express', icon: 'express' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'PySpark', icon: 'spark' },
    ],
  },
  {
    group: 'Tools & Technologies',
    items: [
      { name: 'AWS', icon: 'aws' },
      { name: 'Google Cloud', icon: 'googlecloud' },
      { name: 'Azure', icon: 'azure' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'CI/CD', icon: 'githubactions' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Redis', icon: 'redis' },
      { name: 'Neo4j', icon: 'neo4j' },
      { name: 'Firestore', icon: 'firebase' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Hadoop', icon: 'hadoop' },
      { name: 'n8n', icon: 'n8n' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
];

export const clubs: {
  org: string;
  role: string;
  period: string;
  note?: string;
  logo?: string;
  logoBg?: string;
}[] = [
  { org: 'Tensor Club, the AI club of Amrita', role: 'President', period: '2024 – 2026', logo: '/tensor.png' },
  { org: 'Intel IoT Club of Amrita', role: 'AIoT Team Lead', period: '2024 – 2025', logo: '/iot.png' },
  { org: 'IETE Amrita Student Forum', role: 'Web & Logistics Team', period: '2024 – 2025', logo: '/iete.png', logoBg: '#17264d' },
  { org: 'AI-VERSE Hackathon, Anokha Tech Fest', role: 'Head Student Coordinator', period: 'Dec 2025 – Jan 2026' },
];
