"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profileData } from "@/constants";
import { useTypewriter } from "@/hooks/user-type-writer";

const HomeDescription = () => {
  const [hasLoaded, setHasLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const description = profileData.summary;
  const { displayedText, isComplete } = useTypewriter(description, 25);

  useEffect(() => {
    setHasLoaded(true);
  }, []);

  return (
    <motion.p
      style={{ color: "var(--color-text-sec)" }}
      className="w-auto font-normal leading-7 mb-6 min-h-30"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
    >
      {hasLoaded && !prefersReducedMotion ? (
        <>
          {displayedText.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 4, color: "var(--color-text-sec)" }}
              animate={{
                opacity: 1,
                y: 0,
                color: isComplete
                  ? "var(--color-text)"
                  : "var(--color-text-sec)",
              }}
              transition={{
                opacity: { duration: 0.15 },
                y: { duration: 0.15 },
                color: { duration: 0.4 },
              }}
            >
              {char}
            </motion.span>
          ))}

          {!isComplete && (
            <motion.span
              style={{ backgroundColor: "var(--color-primary)" }}
              className="inline-block w-[2px] h-4 ml-1 align-middle"
              animate={{ opacity: [1, 0] }}
              transition={{
                duration: 0.7,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
          )}
        </>
      ) : (
        <span style={{ color: "var(--color-text-sec)" }}>{description}</span>
      )}
    </motion.p>
  );
};

export default HomeDescription;
