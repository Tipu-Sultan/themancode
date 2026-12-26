"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  "All",
  "Full-Stack Development",
  "Web Development",
  "Frontend",
  "AI/ML",
  "Mobile",
];

// Projects arrive from the server (app/projects/page.js, ISR-cached).
// There is deliberately no client refetch: the old SWR call hit a
// non-existent /api/projects route (404 on every visit) and made the
// page wait on a waterfall for data it already had.
export default function ProjectsPage({ projects }) {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const all = projects || [];
  const filteredProjects =
    selectedCategory === "All"
      ? all
      : all.filter(
          (project) =>
            project.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <section className="bg-[#FAF9F6] py-12 dark:bg-neutral-950 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {pathname !== "/" && (
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2 text-stone-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              Back
            </Button>
          </div>
        )}

        <div className="mb-8 text-center md:mb-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            My Projects
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-stone-600 dark:text-neutral-400">
            Web and mobile apps I have built with Next.js, React Native,
            Laravel and the MERN stack.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              aria-pressed={selectedCategory === category}
              className="rounded-full px-4 py-1 text-sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <Card
              key={project._id}
              className="group overflow-hidden rounded-2xl border-stone-200 bg-white shadow-none transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="relative h-40 w-full sm:h-48">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    priority={index === 0}
                    loading={index === 0 ? undefined : "lazy"}
                  />
                ) : null}
                <span className="absolute right-3 top-3 rounded-full bg-neutral-900/85 px-2.5 py-1 text-xs font-medium text-white">
                  {project.category}
                </span>
              </div>
              <CardContent className="p-5">
                <h2 className="mb-2 text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                  {project.title}
                </h2>
                <p className="mb-3 line-clamp-2 text-sm text-stone-600 dark:text-neutral-400">
                  {project.description}
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {(project.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-stone-200 px-2.5 py-0.5 text-xs font-medium text-stone-600 dark:border-neutral-700 dark:text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {project.github && (
                    <Button variant="outline" asChild className="w-full rounded-full text-sm">
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="flex items-center justify-center gap-1"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                      </Link>
                    </Button>
                  )}
                  {project.url && (
                    <Button asChild className="w-full rounded-full bg-neutral-900 text-sm text-white hover:bg-emerald-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-emerald-600 dark:hover:text-white">
                      <Link
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Explore ${project.title} project`}
                        className="flex items-center justify-center gap-1"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" /> Explore
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="py-8 text-center text-base text-stone-600 dark:text-neutral-400">
            No projects found in this category yet. Stay tuned!
          </p>
        )}
      </div>
    </section>
  );
}
