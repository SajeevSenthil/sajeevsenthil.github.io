import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ProjectGrid from '@/components/ProjectGrid';

export const metadata: Metadata = { title: 'Projects' };

export default function Projects() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-16 sm:px-8 sm:py-24">
      <PageHeader title="Projects" subtitle="A catalogue of things built and shipped." />
      <ProjectGrid />
    </div>
  );
}
