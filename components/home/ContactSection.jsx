'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Mail, Phone, MessageSquare, Video } from 'lucide-react';

export default function ContactSection() {
  // wa.me and tel: both need the country code.
  const phoneNumber = '919919408817';
  const email = 'themancode7@gmail.com';

  const outlineClass =
    'h-12 rounded-full border-neutral-700 bg-transparent px-6 text-base font-medium text-white transition hover:border-white hover:bg-transparent hover:text-white';

  return (
    <section className="pb-16 pt-2 md:pb-24">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl bg-neutral-950 px-6 py-12 text-white dark:border dark:border-neutral-800 dark:bg-neutral-900 sm:px-10 md:px-14 md:py-16"
        >
          {/* Quiet dot texture in the corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 text-neutral-800"
            style={{
              backgroundImage:
                'radial-gradient(currentColor 1.5px, transparent 1.5px)',
              backgroundSize: '18px 18px',
            }}
          />

          <div className="relative">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-400">
              <span className="font-mono text-sm font-bold tracking-normal text-emerald-400">
                04
              </span>
              <span className="h-px w-10 bg-neutral-700" />
              Contact
            </p>

            <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              Ready to collaborate<span className="text-emerald-500">?</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
              Have a project in mind, or a role that fits? Send a message — I
              usually reply within a day.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-full bg-emerald-600 px-7 text-base font-semibold text-white transition hover:bg-emerald-500"
              >
                <Link href="/contact">
                  Contact Me
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline" className={outlineClass}>
                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>

              <Button asChild size="lg" variant="outline" className={outlineClass}>
                <a href={`tel:+${phoneNumber}`}>
                  <Phone className="mr-2 h-4 w-4" /> Call Me
                </a>
              </Button>

              <Button asChild size="lg" variant="outline" className={outlineClass}>
                <a href={`mailto:${email}`}>
                  <Mail className="mr-2 h-4 w-4" /> Email Me
                </a>
              </Button>

              <Button asChild size="lg" variant="outline" className={outlineClass}>
                <a
                  href={`https://meet.google.com/new?email=${email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Video className="mr-2 h-4 w-4" /> Schedule a Meet
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
