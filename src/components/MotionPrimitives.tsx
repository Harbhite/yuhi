import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Landmark } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_PHYSICS = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

/**
 * Scroll-linked reading depth hairline rule anchored at the very top of interior pages
 */
export function PaperProgressRule({ visible = true }: { visible?: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C5A059] z-[60] pointer-events-none"
    />
  );
}

/**
 * Smooth entrance animation using GSAP ScrollTrigger for sections below the fold
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Tactile spring-driven magnetic button micro-interaction
 */
export function MagneticButton({
  children,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    x.set(dx);
    y.set(dy);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/**
 * Resilient editorial artwork frame with automatic paper-border cropping & styled fallback
 */
export function ArchivalFrameImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  cropScale = 'scale-[1.07]',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  cropScale?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#f2f2f2] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${cropScale} transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#C5A059]/14 via-[#F9F8F4] to-[#003366]/8">
          <Landmark className="w-6 h-6 text-[#C5A059] mb-2" strokeWidth={1.4} />
          <span className="text-sm font-medium text-[#003366]">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Smooth multipage transition container for Framer Motion AnimatePresence
 */
export function PageTransitionWrapper({
  pageKey,
  children,
}: {
  pageKey: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      key={pageKey}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
      className="min-h-[80vh]"
    >
      {children}
    </motion.div>
  );
}
