export const researchIntro =
  'My research focuses on explainable AI, AI safety and LLM reasoning: why a model gives the answer it does, when that answer can be trusted, and whether structured reasoning (chains, trees, graphs) helps it get there.';

export const researchThemes = ['Explainable AI', 'AI safety', 'LLM reasoning'];

export type Publication = {
  title: string;
  venue: string;
  publisher: string;
  year: string;
  status: 'Published' | 'Accepted';
  summary?: string;
  links?: { paper?: string; code?: string };
  /** publisher logo under /public */
  logo: string;
};

// TODO(sajeev): paper links, author lists, optionally a figure from each paper
export const scholar = 'https://scholar.google.com/citations?user=bO69AbYAAAAJ&hl=en';

export const publications: Publication[] = [
  {
    title:
      'Multi-Task Phonetic-Articulatory Representations for Cross-Lingual Speech Emotion Recognition: Interpretability Parity with a Frozen Multilingual Embedding',
    venue: '5th Int. Conf. on Speech and Language Technologies for Low-resource Languages (SPELLL 2026)',
    publisher: 'Springer CCIS',
    logo: '/icons/springer.svg',
    year: '2026',
    status: 'Published',
  },
  {
    title: 'Attention-Augmented CNN–LSTM for Bearing Fault Diagnosis Across Multiple Operating Domains',
    venue: '4th Int. Conf. on Artificial Intelligence, Computing Technologies and IoT (AICTA 2026), NIT Silchar',
    publisher: 'Springer',
    logo: '/icons/springer.svg',
    year: '2026',
    status: 'Published',
  },
  {
    title: 'Classification of RF Signal Using Deep Learning',
    venue: 'IRO Journal on Sustainable Wireless Systems 8(3), 207–220',
    publisher: 'IRO Journals',
    logo: '/icons/iro.png',
    year: '2026',
    status: 'Published',
    links: { code: 'https://github.com/SajeevSenthil/RF-signal-classification-and-communication-using-DL' },
  },
];

export type Ongoing = {
  title: string;
  summary: string;
  status: string;
  links?: { code?: string };
};

export const ongoing: Ongoing[] = [
  {
    title: 'Graph-of-Thoughts for Multi-Stage Attack Investigation',
    summary:
      'Enterprise hosts log billions of events a day, and a multi-stage attack hides across them. This work compares chain, tree and graph reasoning in LLMs for reconstructing the full kill chain from host logs.',
    status: 'Final-year research · in progress',
    links: { code: 'https://github.com/SajeevSenthil/graph-of-thoughts' },
  },
];
