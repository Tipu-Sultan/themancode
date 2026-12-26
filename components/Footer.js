// components/Footer.js
import { Github, Instagram, Linkedin } from "lucide-react";

const socials = [
  { href: "https://github.com/Tipu-Sultan?tab=repositories", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/tipu-sultan-47b4221b4/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://instagram.com/pathan__sultan", label: "Instagram", Icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t bg-neutral-950 text-neutral-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-base font-semibold">Tipu Sultan</p>
            <p className="mt-1 text-sm text-neutral-400">
              © {new Date().getFullYear()} Tipu Sultan. All rights reserved.
            </p>
          </div>
          <nav aria-label="Social links" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
