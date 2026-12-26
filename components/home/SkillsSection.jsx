'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

export default function SkillsSection() {
  const skillCategories = {
    frontend: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'JavaScript', level: 85 },
      { name: 'Tailwind CSS', level: 85 },
    ],
    backend: [
      { name: 'Node.js', level: 85 },
      { name: 'Next.js API', level: 85 },
      { name: 'PHP/Laravel', level: 82 },
      { name: 'Express.js', level: 80 },
    ],
    databases: [
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 80 },
    ],
    tools: [
      { name: 'Git', level: 90 },
      { name: 'Vercel', level: 82 },
      { name: 'Docker', level: 45 },
    ],
  };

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
              02
            </span>
            <span className="h-px w-10 bg-stone-300 dark:bg-neutral-700" />
            Skills
          </p>
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              What I work with
            </h2>
            <p className="max-w-sm text-base text-stone-600 dark:text-neutral-400">
              Tools I use day to day to build and ship web apps.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skillCategories).map(([category, skills], cardIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: cardIndex * 0.08, ease: 'easeOut' }}
            >
              <Card className="h-full rounded-2xl border-stone-200 bg-white shadow-none transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-900/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:shadow-black/30">
                <CardContent className="p-6">
                  <div className="mb-6 flex items-baseline justify-between border-b border-stone-100 pb-4 dark:border-neutral-800">
                    <h3 className="text-lg font-bold capitalize tracking-tight text-neutral-900 dark:text-white">
                      {category}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {String(skills.length).padStart(2, '0')}
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {skills.map((skill) => (
                      <li key={skill.name}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                            {skill.name}
                          </span>
                          <span className="text-xs font-medium tabular-nums text-stone-600 dark:text-neutral-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          className="mt-1.5 h-1 overflow-hidden rounded-full bg-stone-100 dark:bg-neutral-800"
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={skill.name}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full rounded-full bg-emerald-600"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
