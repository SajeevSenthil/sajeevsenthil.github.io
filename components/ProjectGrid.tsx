'use client';

import { useMemo, useState } from 'react';
import { TAGS, projects } from '@/content/projects';
import ProjectCard from './ProjectCard';

type Sort = 'curated' | 'newest' | 'oldest' | 'az';

const SORTS: { id: Sort; label: string }[] = [
  { id: 'curated', label: 'Curated' },
  { id: 'newest', label: 'Newest' },
  { id: 'oldest', label: 'Oldest' },
  { id: 'az', label: 'A–Z' },
];

// numbers follow the curated order and stay fixed whatever the filter
const numbered = projects.map((p, i) => ({ project: p, number: i + 1 }));
const tagCounts = new Map(TAGS.map((t) => [t, projects.filter((p) => p.tags.includes(t)).length]));

export default function ProjectGrid() {
  const [tag, setTag] = useState('all');
  const [sort, setSort] = useState<Sort>('curated');

  const shown = useMemo(() => {
    const filtered = tag === 'all' ? numbered : numbered.filter(({ project }) => project.tags.includes(tag));
    if (sort === 'curated') return filtered;
    return [...filtered].sort((a, b) => {
      if (sort === 'az') return a.project.title.localeCompare(b.project.title);
      const d = sort === 'newest' ? b.project.year - a.project.year : a.project.year - b.project.year;
      return d || a.number - b.number;
    });
  }, [tag, sort]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-fg/15 py-4">
        <p className="text-[0.8rem] text-fg/75">
          {shown.length} / {projects.length} projects
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Select label="Tag" value={tag} onChange={setTag}>
            <option value="all">All tags</option>
            {TAGS.map((t) => (
              <option key={t} value={t}>
                {t} ({tagCounts.get(t)})
              </option>
            ))}
          </Select>
          <Select label="Sort" value={sort} onChange={(v) => setSort(v as Sort)}>
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </Select>
          {tag !== 'all' && (
            <button onClick={() => setTag('all')} className="text-sm text-fg/75 underline-offset-4 hover:text-fg hover:underline">
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ project, number }) => (
          <ProjectCard key={project.title} project={project} number={number} />
        ))}
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative flex items-center rounded-full border border-fg/15 bg-fg/[0.03] pl-4 pr-9 transition-colors focus-within:border-fg/40 hover:border-fg/30">
      <span className="mr-2 text-[0.8rem] text-fg/75">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 cursor-pointer appearance-none bg-transparent text-sm text-fg outline-none [&>option]:bg-paper"
      >
        {children}
      </select>
      <svg aria-hidden className="pointer-events-none absolute right-3.5 h-3 w-3 text-fg/75" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="m3 4.5 3 3 3-3" />
      </svg>
    </label>
  );
}
