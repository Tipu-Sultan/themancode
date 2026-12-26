'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Link that shows a waiting spinner on the clicked card itself
 * until navigation finishes, so a click never feels ignored.
 * Prefetch stays enabled (Next.js default).
 */
export default function PendingLink({ href, className = '', children, ...props }) {
  const [pending, setPending] = useState(false);

  return (
    <Link
      href={href}
      prefetch
      aria-busy={pending}
      onClick={(e) => {
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          setPending(true);
        }
      }}
      className={`relative block ${pending ? 'pointer-events-none opacity-70' : ''} ${className}`}
      {...props}
    >
      {children}
      {pending && (
        <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 rounded-lg bg-background/60 text-sm font-medium text-foreground backdrop-blur-[1px]">
          <Loader2 className="h-5 w-5 animate-spin" />
          Wait…
        </span>
      )}
    </Link>
  );
}
