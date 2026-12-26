'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, LayoutDashboard, Server, Shapes, Smartphone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: LayoutDashboard,
    title: 'Web apps',
    description:
      'Full-stack web applications with Next.js and the MERN stack — from the first screen to the deployed product.',
    tags: ['Next.js', 'React.js', 'MERN stack', 'Laravel', 'PHP'],
  },
  {
    icon: Smartphone,
    title: 'Mobile apps',
    description:
      'Cross-platform mobile apps with React Native — one codebase for Android and iOS, connected to the same backend as the web app.',
    tags: ['React Native', 'Android', 'iOS'],
  },
  {
    icon: Server,
    title: 'APIs & backend',
    description:
      'Server-side logic and APIs that power the frontend, with databases designed around how the app actually uses its data.',
    tags: ['Node.js', 'Express.js', 'Laravel', 'PHP', 'MongoDB', 'MySQL'],
  },
  {
    icon: Shapes,
    title: 'UI that feels finished',
    description:
      'Clean, responsive interfaces with Tailwind CSS — layouts that hold up on mobile, and details that make a product feel polished.',
    tags: ['Tailwind CSS', 'JavaScript', 'Responsive design'],
  },
];

export default function ServicesSection() {
  return (
    <section className="py-14 md:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-10 md:mb-14"
        >
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600 dark:text-neutral-400">
            <span className="font-mono text-sm font-bold tracking-normal text-emerald-700 dark:text-emerald-400">
              03
            </span>
            <span className="h-px w-10 bg-stone-300 dark:bg-neutral-700" />
            What I do
          </p>
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Services
            </h2>
            <p className="max-w-sm text-base text-stone-600 dark:text-neutral-400">
              The kind of work I can take on, built on the stack above.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description, tags }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
            >
              <Card className="h-full rounded-2xl border-stone-200 bg-white shadow-none transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-900/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:shadow-black/30">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-6 flex items-center justify-between border-b border-stone-100 pb-4 dark:border-neutral-800">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-neutral-400">
                    {description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} tools`}>
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-stone-200 px-2.5 py-0.5 text-xs font-medium text-stone-600 dark:border-neutral-700 dark:text-neutral-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-8 text-sm text-stone-600 dark:text-neutral-400"
        >
          Have something in mind?{' '}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 font-semibold text-neutral-900 underline decoration-emerald-600 decoration-2 underline-offset-4 transition hover:text-emerald-700 dark:text-white dark:hover:text-emerald-400"
          >
            Tell me about it
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.p>
      </div>
    </section>
  );
}
