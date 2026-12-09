export const site = {
  name: 'Sajeev Senthil',
  location: 'Dindigul, India',
  connect: 'Every great idea starts with a connection.',
  resume: 'https://1drv.ms/b/c/a2184a82802a3233/IQB-PzDVy8SUSKMTLlBBjlRSAXENJzXurAlwQ2NyaMmgmTM?e=iUrPCb',
  description:
    'Sajeev Senthil, AI engineer: agents, retrieval systems, full-stack software and research in explainable AI, AI safety and LLM reasoning.',
};

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/feats/', label: 'Feats' },
  { href: '/research/', label: 'Research' },
] as const;

export const contacts = [
  { label: 'Email', icon: 'mail', href: 'mailto:sajeevs0706@gmail.com' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/sajeev-senthil-35814a2b8/' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/SajeevSenthil' },
  { label: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/totallynotsajeev/' },
  { label: 'CodeChef', icon: 'codechef', href: 'https://www.codechef.com/users/sajeev_senthil' },
  { label: 'Résumé', icon: 'file', href: site.resume },
] as const;
