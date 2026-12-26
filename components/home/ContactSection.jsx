'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Mail, Phone, MessageSquare, Video } from 'lucide-react';

export default function ContactSection() {
  const phoneNumber = '9919408817';
  const email = 'themancode7@gmail.com';

  // Animation variants for buttons
  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 },
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="rounded-2xl border border-border bg-card p-6 text-center sm:p-6 sm:p-8 md:p-12"
        >
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ready to Collaborate?
            </h2>
            <div className="mx-auto h-[3px] w-16 rounded-full bg-emerald-600" />
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Have a project in mind, or a role that fits? Send a message — I usually reply within a day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                <Button
                  size="lg"
                  className="group rounded-full bg-neutral-900 px-6 py-3 text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    Contact Me
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-6 py-3"
                >
                  <a
                    href={`https://wa.me/${phoneNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" /> WhatsApp
                  </a>
                </Button>
              </motion.div>

              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-6 py-3"
                >
                  <a href={`tel:${phoneNumber}`} className="flex items-center gap-2">
                    <Phone className="w-4 h-4" /> Call Me
                  </a>
                </Button>
              </motion.div>

              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-6 py-3"
                >
                  <a href={`mailto:${email}`} className="flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Email Me
                  </a>
                </Button>
              </motion.div>

              <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-6 py-3"
                >
                  <a
                    href={`https://meet.google.com/new?email=${email}`}
                    target="_blank"
                    rel="noopener bothreferrer"
                    className="flex items-center gap-2"
                  >
                    <Video className="w-4 h-4" /> Schedule a Meet
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}