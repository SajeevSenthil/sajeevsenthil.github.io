// Everything on the landing page that isn't pulled from the other content files.
import { hackathons, profiles } from './feats';
import { publications } from './research';

/** Round down to a tidy figure: 646 -> 600 */
const floorTo = (n: number, step: number) => Math.floor(n / step) * step;

const solved = profiles.reduce((sum, p) => sum + p.solved, 0);

/** Numbers strip under the hero; counts come from the content files, so they stay current */
export const stats = [
  { value: `${floorTo(solved, 100)}+`, label: 'problems solved on LeetCode and CodeChef' },
  { value: `${hackathons.length}`, label: 'hackathon awards and finals, including a Google award' },
  { value: `${publications.length}`, label: 'research papers published' },
  // set by Sajeev: counts work beyond the projects listed on the site
  { value: '40+', label: 'projects built and shipped' },
];

export const hero = {
  role: 'AI Engineer & Researcher',
  headline: ['Building intelligence.', 'Engineering impact.'],
  caption:
    'An AI engineer and researcher exploring intelligent systems, agentic AI, and applied machine learning, turning ideas and research into scalable, real-world products.',
};

/** titles from content/projects.ts */
export const keyProjects = ['Raseed', 'GuruSetu', 'LegalSphere'];
