export type Hackathon = {
  event: string;
  position: string;
  year: string;
  scale?: string;
  description: string;
  project?: string;
  image?: string;
  /** CSS object-position, when the default centre crop cuts off something important */
  imagePosition?: string;
};

export const hackathons: Hackathon[] = [
  {
    event: 'Google Agentic AI Day',
    position: 'Breakthrough Concept Award',
    year: '2025',
    scale: '50,000+ developers · 9,000+ teams · 700 finalists · Guinness World Record',
    description:
      'The hackathon set a Guinness World Record for the most participants: 50,000+ developers and 9,000+ teams, narrowed to 700 finalists for a 30-hour in-person finale at BIEC, Bengaluru. Team Tensor Troops built Raseed, a multi-agent receipt assistant, and won the Breakthrough Concept Award in its problem statement as the only student team in that track.',
    project: 'Raseed',
    image: '/google_hack.jpeg',
    imagePosition: 'center 70%',
  },
  {
    event: 'Gen AI × Gender Tech Hackathon',
    position: '3rd Place',
    year: '2024–25',
    scale: '550+ registrations · 50+ teams',
    description:
      'Built LegalSphere, a voice-first legal assistant in Indian languages that helps women understand and act on their legal rights.',
    project: 'LegalSphere',
    image: '/gender_tech_hack.jpeg',
    imagePosition: 'center 85%',
  },
  {
    event: 'Amazon ML Challenge',
    position: 'AIR 132',
    year: '2026',
    scale: '#1 team from Amrita University',
    description:
      'Multilingual business entity resolution across the US, India and France. The final submission scored best, reaching All India Rank 132 and the No. 1 spot among Amrita University teams, with 0.9881 public-leaderboard F0.5 and zero-shot matching for France.',
    project: 'Multilingual Business Entity Resolution',
    image: '/covers/amazon-ml-challenge.svg',
  },
  {
    event: 'Meta OpenEnv Hackathon',
    position: 'Finalist',
    year: '2026',
    scale: 'Top 800 of 31,000+ registered teams',
    description:
      'Team computeXOR built GraphStrike, a reinforcement-learning environment that trains LLM agents to investigate social networks and flag coordinated fake accounts.',
    project: 'GraphStrike',
    image: '/meta_hack.jpeg',
    imagePosition: 'top',
  },
];

export type Profile = {
  platform: string;
  handle: string;
  href: string;
  rating: number;
  /** star level or percentile */
  standing: string;
  solved: number;
};

// Figures read from the public profiles on 2026-12-08; update them now and then.
export const profiles: Profile[] = [
  {
    platform: 'LeetCode',
    handle: 'totallynotsajeev',
    href: 'https://leetcode.com/u/totallynotsajeev/',
    rating: 1641,
    standing: 'Top 19.6%',
    solved: 614,
  },
  {
    platform: 'CodeChef',
    handle: 'sajeev_senthil',
    href: 'https://www.codechef.com/users/sajeev_senthil',
    rating: 1594,
    standing: '2★ · Div 3',
    solved: 32,
  },
];

export type Event = {
  title: string;
  role: string;
  org: string;
  year?: string;
  description: string;
  image?: string;
};

export const events: Event[] = [
  {
    title: 'LLM Fine-Tuning Workshop',
    role: 'Speaker · LoRA & Low-Rank Adaptation',
    org: 'Tensor Club × IETE SF',
    description:
      'From transformers and attention to LoRA, QLoRA, quantisation and prompt tuning, with real-world industry case studies and interactive quizzes.',
    image: '/llm_workshop.jpeg',
  },
  {
    title: 'Agentic AI & Automation Tools Workshop',
    role: 'Speaker · What is AI, from ML to Agentic AI',
    org: 'Tensor Club',
    year: '2025',
    description:
      'How AI evolved into agentic systems: agents vs agentic AI, core architecture, multi-agent orchestration, agent protocols, and a hands-on ADK and automation session.',
    image: '/agentic_workshop.jpeg',
  },
  {
    title: 'AI-VERSE Hackathon, Anokha Tech Fest',
    role: 'Head Student Coordinator',
    org: 'Amrita Vishwa Vidyapeetham',
    year: '2026',
    description:
      'A month-long hybrid hackathon on generative AI, agentic AI and AIoT. Teams built online, then pitched on campus in the final round during Anokha 2026.',
    image: '/ai-verse.jpeg',
  },
  {
    title: 'Tensor Club Induction',
    role: 'President',
    org: 'Tensor Club',
    year: '2025',
    description:
      "The official kickoff of Amrita's AI club for the year: the office bearers introduced their vision for the club, alongside student projects and sessions with the Dean and an alum of the School of AI.",
    image: '/club_induction.jpeg',
  },
  {
    title: 'ML Challenge: LLM Performance Prediction',
    role: 'Organiser',
    org: 'Tensor Club',
    year: '2026',
    description:
      'A week-long challenge, open to all students at Amrita Coimbatore, to predict how LLMs would perform on the problems in LeetCode Weekly Contest 489, with prizes for the top three.',
    image: '/ml_challenge_contest.jpeg',
  },
];

export type Contribution = {
  repo: string;
  href: string;
  title: string;
  status?: 'Merged' | 'Open';
  year?: string;
};

// TODO(sajeev): exact PR links and status
export const openSource: Contribution[] = [
  {
    repo: 'TheAlgorithms/Python',
    href: 'https://github.com/TheAlgorithms/Python',
    title: 'Implemented core algorithms in Python, focusing on clarity and learning',
    year: '2025',
  },
  {
    repo: 'acm-avv/mjolnir.rfc',
    href: 'https://github.com/SajeevSenthil/mjolnir.rfc',
    title: 'Amrita Summer of Code 2025: WebSocket load-testing CLI (ASOC7)',
    year: '2025',
  },
];
