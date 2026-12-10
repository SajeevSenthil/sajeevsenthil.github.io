import { contacts, site } from '@/content/site';
import CopyHandle from './CopyHandle';

const iconButton =
  'flex h-10 w-10 items-center justify-center rounded-full text-[#5f6368] transition-colors hover:bg-white hover:text-accent sm:h-11 sm:w-11';

/** Sign-off on every page: the two hands, one line, and quiet links. */
export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#eef2ff] via-[#f5f3ff] to-paper">
      <div className="mx-auto flex max-w-page flex-col items-center px-4 pb-10 pt-20 text-center sm:px-8 sm:pt-28">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent">LET&apos;S CONNECT</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/connect-hands.png"
          alt="Two hands reaching towards each other, after Michelangelo's Creation of Adam"
          width={1033}
          height={270}
          loading="lazy"
          className="mt-10 w-full max-w-3xl"
        />
        <p className="mt-10 font-display text-2xl text-fg sm:text-4xl">{site.connect}</p>

        <ul className="mt-12 flex flex-wrap justify-center gap-1 sm:gap-2">
          {contacts.map((c) => (
            <li key={c.label}>
              {c.copy ? (
                <CopyHandle label={c.label} handle={c.copy} className={iconButton}>
                  <Icon name={c.icon} />
                </CopyHandle>
              ) : (
                <a
                  href={c.href}
                  target={c.href?.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={c.label}
                  title={c.label}
                  className={iconButton}
                >
                  <Icon name={c.icon} />
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs tracking-[0.2em] text-fg/75">
          {site.name.toUpperCase()} · © 2026
        </p>
      </div>
    </footer>
  );
}

function Icon({ name }: { name: string }) {
  if (name === 'mail' || name === 'file') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {name === 'mail' ? (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </>
        ) : (
          <>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h6" />
          </>
        )}
      </svg>
    );
  }
  if (name === 'linkedin') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/icons/${name}-mono.svg`} alt="" width={20} height={20} className="h-5 w-5 opacity-90" />;
}
