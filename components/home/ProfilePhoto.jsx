"use client";

/**
 * ProfilePhoto — an "alive" circular profile photo for the hero section.
 *
 * The photo gently turns toward the visitor's cursor anywhere on the page:
 *  - 3D head tilt (rotateX / rotateY) with spring smoothing, so it feels
 *    like a real head following you rather than a stiff card.
 *  - The inner image shifts a few pixels the opposite way, giving depth
 *    (the closest we can get to "eyes following" with a real photo —
 *    no cartoon eyes are drawn over the face).
 *  - A soft glare highlight follows the cursor across the photo.
 *  - The glow ring and the "Available!" sticker parallax in opposite
 *    directions, and the drop shadow moves with the tilt.
 *  - When the mouse is still (or on touch devices) it breathes/floats
 *    gently and sways on its own; on mouse-leave it springs back to centre.
 *  - Respects `prefers-reduced-motion`: no tilt, no float.
 */

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/** How far (degrees) the head may turn at the very edge of the screen. */
const MAX_TILT = 14;
/** Spring feel: soft enough to be smooth, stiff enough to stay responsive. */
const SPRING = { stiffness: 120, damping: 16, mass: 0.6 };

export default function ProfilePhoto() {
  const frameRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Normalised cursor position relative to the photo centre, each in [-1, 1].
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Springs turn raw mouse movement into smooth, lifelike motion.
  const smoothX = useSpring(pointerX, SPRING);
  const smoothY = useSpring(pointerY, SPRING);

  // Head tilt: look toward the cursor.
  const rotateY = useTransform(smoothX, [-1, 1], [-MAX_TILT, MAX_TILT]);
  const rotateX = useTransform(smoothY, [-1, 1], [MAX_TILT, -MAX_TILT]);

  // Inner image drifts slightly against the tilt for a sense of depth.
  const imageX = useTransform(smoothX, [-1, 1], [7, -7]);
  const imageY = useTransform(smoothY, [-1, 1], [7, -7]);

  // Glare highlight position (percent) follows the cursor.
  const glareX = useTransform(smoothX, [-1, 1], [22, 78]);
  const glareY = useTransform(smoothY, [-1, 1], [18, 72]);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.38), rgba(255,255,255,0) 55%)`
  );

  // Parallax layers: glow ring leans one way, sticker the other.
  const glowX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const glowY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const stickerX = useTransform(smoothX, [-1, 1], [10, -10]);
  const stickerY = useTransform(smoothY, [-1, 1], [10, -10]);

  // Shadow slides opposite the light, growing as the head turns.
  const shadow = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `${-x * 26}px ${26 + Math.abs(y) * 14}px 55px rgba(88, 28, 135, 0.38)`
  );

  useEffect(() => {
    if (reduceMotion) return undefined;

    let idleTimer = null;
    let swayFrame = null;

    // Gentle autonomous sway, used on touch devices and when the
    // mouse has been still for a while — keeps the photo "breathing".
    const startSway = () => {
      const startedAt = performance.now();
      const tick = (now) => {
        const t = (now - startedAt) / 1000;
        pointerX.set(Math.sin(t * 0.7) * 0.35);
        pointerY.set(Math.cos(t * 0.55) * 0.25);
        swayFrame = requestAnimationFrame(tick);
      };
      swayFrame = requestAnimationFrame(tick);
    };
    const stopSway = () => {
      if (swayFrame) cancelAnimationFrame(swayFrame);
      swayFrame = null;
    };

    const armIdleSway = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(startSway, 3500);
    };

    const onPointerMove = (event) => {
      const frame = frameRef.current;
      if (!frame) return;
      stopSway();
      const rect = frame.getBoundingClientRect();
      const centreX = rect.left + rect.width / 2;
      const centreY = rect.top + rect.height / 2;
      // Normalise against half the viewport so the head turns gradually
      // as the cursor travels across the whole page, not just the photo.
      const clamp = (value) => Math.max(-1, Math.min(1, value));
      pointerX.set(clamp((event.clientX - centreX) / (window.innerWidth / 2)));
      pointerY.set(clamp((event.clientY - centreY) / (window.innerHeight / 2)));
      armIdleSway();
    };

    const onPointerLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
      armIdleSway();
    };

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
      armIdleSway();
    } else {
      // Touch device: no cursor to follow, so sway on its own.
      startSway();
    }

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      clearTimeout(idleTimer);
      stopSway();
    };
  }, [pointerX, pointerY, reduceMotion]);

  return (
    <div
      ref={frameRef}
      className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96"
      style={{ perspective: 900 }}
    >
      {/* Glow ring — parallaxes behind the photo */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="absolute -inset-3 rounded-full bg-gradient-to-br from-yellow-500/25 via-pink-500/25 to-purple-500/25 dark:from-yellow-400/35 dark:via-pink-400/35 dark:to-purple-400/35 blur-xl animate-pulse"
      />

      {/* Idle float wrapper (breathing) — separate from the tilt layer */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        {/* Tilting head */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            boxShadow: shadow,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full rounded-full"
        >
          {/* Gradient ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 p-[5px]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-background">
              {/* Photo, slightly oversized so its counter-drift never
                  reveals an edge inside the circle */}
              <motion.div
                style={{ x: imageX, y: imageY }}
                className="absolute -inset-4"
              >
                <Image
                  src="/assets/myself.jpg"
                  alt="Tipu Sultan"
                  fill
                  priority
                  sizes="(max-width: 640px) 240px, (max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
                  className="rounded-full object-cover"
                />
              </motion.div>
              {/* Cursor glare */}
              <motion.div
                aria-hidden="true"
                style={{ background: glare }}
                className="absolute inset-0 rounded-full pointer-events-none"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Availability sticker — parallaxes against the photo */}
      <motion.div
        initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
        animate={{ opacity: 1, rotate: 8, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5, type: "spring", bounce: 0.4 }}
        style={{ x: stickerX, y: stickerY }}
        className="absolute -bottom-2 -right-2 bg-yellow-500/20 dark:bg-yellow-400/30 text-yellow-600 dark:text-yellow-300 px-3 py-1 rounded-lg shadow-md z-20"
      >
        <span className="text-xs font-semibold">Available!</span>
      </motion.div>
    </div>
  );
}
