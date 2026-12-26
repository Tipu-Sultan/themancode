"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ProfilePhoto from "@/components/home/ProfilePhoto";

const roles = [
  "Next.js apps",
  "React Native apps",
  "Laravel & PHP apps",
  "MERN stack apps",
];

const socials = [
  {
    icon: Github,
    href: "https://github.com/Tipu-Sultan?tab=repositories",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/tipu-sultan-47b4221b4/",
    label: "LinkedIn",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/pathan__sultan/",
    label: "Instagram",
  },
  {
    icon: Mail,
    href: "mailto:teepukhan729@gmail.com",
    label: "Email",
  },
];

const stack = ["Next.js", "React Native", "Laravel", "PHP", "Node.js", "MongoDB"];

const rise = {
  initial: { opacity: 0, y: 24 },
  animate: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: "easeOut" },
  }),
};

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setRoleIndex((prev) => (prev + 1) % roles.length),
      2400
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-stone-200/80 dark:border-neutral-800">
      {/* Quiet dot texture, top-left — pattern, not a gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-10 h-44 w-44 text-stone-300 dark:text-neutral-800"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1.5px, transparent 1.5px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="container relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Copy — second on mobile so the photo leads, first on desktop */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <motion.p
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0}
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600 dark:text-neutral-400"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Full-stack developer
              <span className="hidden h-px w-10 bg-stone-300 dark:bg-neutral-700 sm:block" />
            </motion.p>

            <motion.h1
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0.08}
              className="mt-5 text-5xl font-extrabold leading-[0.98] tracking-[-0.03em] text-neutral-900 dark:text-white sm:text-6xl lg:text-7xl"
            >
              Tipu
              <br />
              Sultan<span className="text-emerald-600">.</span>
            </motion.h1>

            <motion.p
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0.16}
              className="mt-6 flex flex-wrap items-baseline justify-center gap-x-2 text-xl font-medium text-neutral-700 dark:text-neutral-200 sm:text-2xl md:justify-start"
            >
              Building
              <span className="relative inline-block min-w-[11ch] text-left font-semibold text-emerald-700 dark:text-emerald-400">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="inline-block whitespace-nowrap"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.p>

            <motion.p
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0.22}
              className="mx-auto mt-4 max-w-md text-base leading-relaxed text-stone-600 dark:text-neutral-400 sm:text-lg md:mx-0"
            >
              I build{" "}
              <span className="font-semibold text-neutral-900 dark:text-white">
                modern
              </span>{" "}
              and{" "}
              <span className="font-semibold text-neutral-900 dark:text-white">
                scalable
              </span>{" "}
              web and mobile apps with Next.js, React Native, Laravel and
              the MERN stack.
            </motion.p>

            <motion.div
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0.3}
              className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-full bg-emerald-700 px-7 text-base font-semibold text-white shadow-sm transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Link href="/projects">
                  Explore Projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-stone-300 bg-white px-7 text-base font-semibold text-neutral-900 transition hover:border-neutral-900 hover:bg-white dark:border-neutral-700 dark:bg-transparent dark:text-white dark:hover:border-white dark:hover:bg-transparent"
              >
                <Link href="/contact">Let&apos;s Connect</Link>
              </Button>
            </motion.div>

            {/* Socials + resume, one quiet row */}
            <motion.div
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0.38}
              className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:justify-start"
            >
              <div className="flex items-center gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-neutral-700 transition hover:-translate-y-0.5 hover:border-emerald-700 hover:text-emerald-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <span
                aria-hidden="true"
                className="hidden h-6 w-px bg-stone-300 dark:bg-neutral-700 sm:block"
              />
              <Link
                href="/resume"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 underline decoration-emerald-600 decoration-2 underline-offset-4 transition hover:text-emerald-700 dark:text-white dark:hover:text-emerald-400"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View my resume
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Core stack — real tools, no invented numbers */}
            <motion.div
              variants={rise}
              initial="initial"
              animate="animate"
              custom={0.46}
              className="mt-10 border-t border-stone-200 pt-6 dark:border-neutral-800"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-600 dark:text-neutral-400">
                Core stack
              </p>
              <ul className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
                {stack.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-sm font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Photo — first on mobile, right on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative order-1 mx-auto px-4 pb-6 pt-4 md:order-2"
          >
            {/* Offset solid ring behind the photo */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-[42%] -translate-y-[58%] rounded-full border-2 border-emerald-600/40 dark:border-emerald-500/30 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96"
            />
            {/* Dot pattern, bottom-right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 right-0 h-32 w-32 text-stone-300 dark:text-neutral-800"
              style={{
                backgroundImage:
                  "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                backgroundSize: "16px 16px",
              }}
            />
            {/* Small solid accent */}
            <div
              aria-hidden="true"
              className="absolute left-2 top-6 h-3.5 w-3.5 rounded-full bg-emerald-600"
            />
            {/* Alive profile photo: head turns toward the cursor in 3D.
                See components/home/ProfilePhoto.jsx */}
            <div className="relative">
              <ProfilePhoto />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
