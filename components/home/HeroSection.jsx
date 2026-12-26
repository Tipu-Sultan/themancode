"use client";

import { motion, useAnimation } from "framer-motion";
import { Github, Linkedin, Mail, Instagram, FileText } from "lucide-react"; // Added FileText for resume icon
import { Button } from "@/components/ui/button";
import ProfilePhoto from "@/components/home/ProfilePhoto";
import Link from "next/link";
import { useEffect, useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const splitTextVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const stickerVariants = {
  initial: { opacity: 0, rotate: -10, scale: 0.8 },
  animate: { opacity: 1, rotate: 0, scale: 1 },
  transition: { duration: 0.5, type: "spring", bounce: 0.4 },
};

const nameVariants = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.8, ease: "easeOut", delay: 0.2 },
};

const resumeCardVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, ease: "easeOut", delay: 0.5 },
  whileHover: { scale: 1.02, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)" },
};

export default function HeroSection() {
  const controls = useAnimation();
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const roles = ["Next.js", "Mern.js", "Web Developer", "Full-stack Developer"];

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

  const stickers = [
    {
      text: "Software Developer",
      color:
        "border border-border bg-background text-foreground",
      position: "-top-8 left-0 md:-left-6",
      rotate: "-12deg",
    },
    // { text: 'Tech Enthusiast', color: 'bg-purple-500/20 text-purple-600 dark:bg-purple-400/30 dark:text-purple-300', position: 'top-20 -right-4', rotate: '8deg' },
  ];

  useEffect(() => {
    const animateText = async () => {
      await controls?.start((i) => ({
        opacity: i === currentRoleIndex ? 1 : 0,
        y: i === currentRoleIndex ? 0 : 20,
        transition: { duration: 0.5, ease: "easeOut" },
      }));

      const timeout = setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }, 2000);

      return () => clearTimeout(timeout);
    };

    animateText();

    return () => {};
  }, [controls, currentRoleIndex, roles.length]);

  return (
    <section className="relative py-12 md:py-20 lg:py-28 bg-background overflow-hidden">

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="space-y-4 lg:space-y-6 text-center md:text-left relative"
          >
            {/* Stickers */}
            {stickers.map((sticker, index) => (
              <motion.div
                key={sticker.text}
                variants={stickerVariants}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.2 * (index + 1) }}
                className={`absolute ${sticker.position} ${sticker.color} px-3 py-1 rounded-full text-sm font-semibold shadow-md`}
                style={{ transform: `rotate(${sticker.rotate})` }}
              >
                {sticker.text}
              </motion.div>
            ))}

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              Hey, I'm{" "}
              <motion.span
                variants={nameVariants}
                initial="initial"
                animate="animate"
                className="relative inline-block"
              >
                <span className="font-extrabold text-foreground">
                  Tipu Sultan
                </span>
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-emerald-600" />
              </motion.span>
            </motion.h1>

            {/* Roles Display */}
            <div className="relative h-8 sm:h-10 md:h-12 overflow-hidden">
              {roles.map((role, index) => (
                <motion.p
                  key={role}
                  custom={index}
                  animate={controls}
                  className="absolute text-lg sm:text-xl md:text-2xl font-medium w-full"
                >
                  {role.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      variants={splitTextVariants}
                      initial="initial"
                      animate="animate"
                      className="inline-block text-muted-foreground"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.p>
              ))}
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-muted-foreground max-w-md mx-auto md:mx-0"
            >
              I build{" "}
              <span className="font-semibold text-foreground">
                modern
              </span>{" "}
              and{" "}
              <span className="font-semibold text-foreground">scalable</span>{" "}
              web apps with Next.js and the MERN stack.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                size="lg"
                className="rounded-full bg-neutral-900 px-6 text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
              >
                <Link
                  href="/projects"
                  className="flex items-center text-base sm:text-lg"
                >
                  Explore Projects
                  <span className="ml-2 group-hover:translate-x-2 transition-transform duration-200">
                    →
                  </span>
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-6 text-base sm:text-lg"
              >
                <Link href="/contact">Let's Connect</Link>
              </Button>
            </motion.div>

            {/* Resume Preview */}
            <motion.div
              variants={resumeCardVariants}
              initial="initial"
              animate="animate"
              whileHover="whileHover"
              className="mt-6 max-w-sm mx-auto md:mx-0 bg-card border border-muted/30 dark:border-muted-foreground/20 rounded-lg p-4 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <Link href="/resume" className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    My Resume
                  </h3>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                    Check out my skills and experience
                  </p>
                </div>
                <span className="text-primary text-sm font-medium hover:underline">
                  View →
                </span>
              </Link>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex flex-wrap justify-center md:justify-start gap-4 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {socials.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm transition-colors hover:bg-muted"
                  transition={{ delay: index * 0.1 }}
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                  <span className="text-sm font-medium">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto"
          >
            {/* Alive profile photo: head turns toward the cursor in 3D,
                with parallax glow/sticker and a following glare.
                See components/home/ProfilePhoto.jsx */}
            <ProfilePhoto />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
