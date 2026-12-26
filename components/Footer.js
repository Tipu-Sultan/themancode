// components/Footer.js
import Link from "next/link";
import { Github, Instagram, Linkedin } from "lucide-react";

const socials = [
  { href: "https://github.com/Tipu-Sultan?tab=repositories", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/tipu-sultan-47b4221b4/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://instagram.com/pathan__sultan", label: "Instagram", Icon: Instagram },
];

const pages = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-neutral-800 bg-neutral-950 text-neutral-100">
      {/*
        Bottom padding clears the fixed mobile bottom nav (lg:hidden, ~72px)
        plus the device safe-area, so no footer content sits underneath it.
        On lg the nav is gone, so normal padding returns.
      */}
      <div className="container mx-auto max-w-7xl px-4 pb-[calc(8rem+env(safe-area-inset-bottom))] pt-12 sm:px-6 lg:px-8 lg:pb-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-2xl font-extrabold tracking-tight">
              Tipu<span className="text-emerald-500">.</span>Sultan
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-400">
              Full-stack developer building modern, scalable web apps with
              Next.js and the MERN stack.
            </p>
          </div>

          <nav aria-label="Footer" className="flex gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                Pages
              </p>
              <ul className="mt-3 space-y-2.5">
                {pages.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-neutral-300 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                Elsewhere
              </p>
              <ul className="mt-3 space-y-2.5">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-neutral-800 pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tipu Sultan. All rights reserved.</p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
