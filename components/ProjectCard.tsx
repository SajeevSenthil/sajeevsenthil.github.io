import { slug, type Project } from '@/content/projects';
import Figure from './Figure';

export default function ProjectCard({ project, number }: { project: Project; number: number }) {
  const { title, year, tags, description, points, tech, links, image, imageBg, award } = project;

  return (
    <article
      id={slug(title)}
      className="group flex h-full scroll-mt-28 flex-col rounded-lg border border-fg/15 bg-white p-3 transition-colors duration-500 hover:border-accent/30 hover:bg-gradient-to-br hover:from-[#f5f3ff] hover:to-white target:border-accent"
    >
      <Figure src={image} background={imageBg} alt={`${title} preview`} title={title} caption={tags[0]} number={number} />

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.35rem] leading-none text-fg">{title}</h3>
          <span className="shrink-0 text-[0.8rem] text-fg/75">{year}</span>
        </div>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} className="rounded-full border border-fg/15 px-2.5 py-0.5 text-[0.8rem] text-fg/75">
              {t}
            </li>
          ))}
        </ul>

        {award && <p className="mt-3 text-sm font-semibold text-accent">{award}</p>}

        <p className="mt-4 text-[0.95rem] leading-snug text-fg/90">{description}</p>

        {points.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-[0.88rem] leading-snug text-fg/75">
            {points.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span aria-hidden className="text-fg/75">
                  –
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          {tech.length > 0 && (
            <p className="border-t border-fg/15 pt-3 text-[0.8rem] leading-relaxed text-fg/75">
              {tech.join(' · ')}
            </p>
          )}
          {links && (
            <div className="mt-3 flex gap-5 text-sm">
              {links.github && <CardLink href={links.github}>GitHub</CardLink>}
              {links.live && <CardLink href={links.live}>Live</CardLink>}
              {links.paper && <CardLink href={links.paper}>Paper</CardLink>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function CardLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline text-fg/90 hover:text-fg">
      {children} ↗
    </a>
  );
}
