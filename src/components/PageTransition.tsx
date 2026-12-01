"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { memo, useMemo, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -15,
    scale: 0.99,
    filter: "blur(4px)",
    transition: {
      duration: 0.3,
      ease: EASE,
    },
  },
};

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  disableScale?: boolean;
  transitionKey?: string;
}

const PageTransition = memo(function PageTransition({
  children,
  className = "",
  disableScale = false,
  transitionKey,
}: PageTransitionProps) {
  const pathname = usePathname();
  const key = useMemo(() => transitionKey || pathname, [transitionKey, pathname]);

  const variants = useMemo(() => {
    if (disableScale) {
      return {
        initial: { opacity: 0, filter: "blur(6px)" },
        animate: {
          opacity: 1,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease: EASE },
        },
        exit: {
          opacity: 0,
          filter: "blur(4px)",
          transition: { duration: 0.3, ease: EASE },
        },
      };
    }
    return pageVariants;
  }, [disableScale]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={key}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        className={`w-full min-h-[100dvh] will-change-transform will-change-opacity will-change-filter ${className}`}
        style={{ willChange: "transform, opacity, filter" }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
});

export default PageTransition;
