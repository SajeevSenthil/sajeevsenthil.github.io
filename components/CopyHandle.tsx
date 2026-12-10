'use client';

import { useState } from 'react';

/** Icon button that copies a handle (e.g. a Discord username) and says so */
export default function CopyHandle({
  label,
  handle,
  className,
  children,
}: {
  label: string;
  handle: string;
  className: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(`${label} username`, handle);
    }
  }

  return (
    <span className="relative">
      <button type="button" onClick={copy} aria-label={`Copy ${label} username ${handle}`} title={`${label}: ${handle}`} className={className}>
        {children}
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-fg px-3 py-1 text-xs text-paper transition-opacity ${
          copied ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {copied ? `Copied ${handle}` : ''}
      </span>
    </span>
  );
}
