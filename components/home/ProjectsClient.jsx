'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

export default function ProjectsClient({ projects }) {
  const router = useRouter();
  const displayedProjects = projects?.slice(0, 3); // Limit to 6 projects

  return (
    <section className="py-14 md:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-10 md:mb-14"
        >
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500 dark:text-neutral-500">
            <span className="font-mono text-sm font-bold tracking-normal text-emerald-700 dark:text-emerald-400">
              01
            </span>
            <span className="h-px w-10 bg-stone-300 dark:bg-neutral-700" />
            Projects
          </p>
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Selected work
            </h2>
            <p className="max-w-sm text-base text-stone-600 dark:text-neutral-400">
              A few things I have built recently.
            </p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <TooltipProvider>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects?.map((project, index) => (
              <motion.div
                key={project._id}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group h-full overflow-hidden rounded-2xl border-stone-200 bg-white shadow-none transition duration-300 hover:-translate-y-1.5 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-900/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:shadow-black/30">
                  <div className="relative h-40 sm:h-48">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      priority={index < 3} // Prioritize first 3 images
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 shadow-sm dark:bg-neutral-950 dark:text-neutral-200">
                      {project.category}
                    </span>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="mb-2 text-base font-bold tracking-tight text-neutral-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400 sm:text-lg">
                      {project.title}
                    </h3>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <p className="text-xs sm:text-sm text-muted-foreground dark:text-muted-foreground mb-3 line-clamp-2 cursor-help">
                          {project.description}
                        </p>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs p-2 bg-background border shadow-lg rounded-md">
                        <p className="text-sm text-foreground">{project.description}</p>
                      </TooltipContent>
                    </Tooltip>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-stone-200 px-2.5 py-0.5 text-xs font-medium text-stone-600 dark:border-neutral-700 dark:text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <Button
                          variant="outline"
                          asChild
                          className="w-full rounded-full border-stone-300 text-sm transition hover:border-neutral-900 hover:bg-transparent dark:border-neutral-700 dark:hover:border-white dark:hover:bg-transparent"
                        >
                          <Link
                            href={project.github}
                            className="flex items-center justify-center gap-1"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on GitHub`}
                          >
                            <Github className="w-4 h-4" /> GitHub
                          </Link>
                        </Button>
                      )}
                      {project.url && (
                        <Button
                          variant="outline"
                          asChild
                          className="w-full rounded-full border-transparent bg-neutral-900 text-sm text-white transition hover:bg-emerald-700 hover:text-white dark:bg-white dark:text-neutral-900 dark:hover:bg-emerald-600 dark:hover:text-white"
                        >
                          <Link
                            href={project.url}
                            className="flex items-center justify-center gap-1"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Explore ${project.title} project`}
                          >
                            <ExternalLink className="w-4 h-4" /> Explore
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TooltipProvider>

        {/* No Projects Message or Explore More Button */}
        {displayedProjects?.length === 0 ? (
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="text-center py-8"
          >
            <p className="text-sm sm:text-base text-muted-foreground dark:text-muted-foreground">
              No projects found yet. Stay tuned!
            </p>
          </motion.div>
        ) : projects.length > 6 && (
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="text-center py-8"
          >
            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push('/projects')}
              className="rounded-full border-stone-300 bg-white px-6 py-2 text-sm font-semibold transition hover:border-emerald-700 hover:bg-white hover:text-emerald-700 dark:border-neutral-700 dark:bg-transparent dark:hover:border-emerald-500 dark:hover:bg-transparent dark:hover:text-emerald-400 md:text-base"
            >
              Explore More Projects
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}