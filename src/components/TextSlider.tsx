"use client";

import { useEffect, useState } from "react";

const textItems: string[] = [
  "Full-Stack Web Developer",
  "Next.js & TypeScript Developer",
  "NestJS & PostgreSQL Developer",
  "React & Node.js Developer",
];

const TextSlider = () => {
  const animHeight = 30;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % textItems.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[30px] w-full overflow-hidden flex items-center">
      <div
        className="absolute transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateY(-${currentIndex * animHeight}px)`,
        }}
      >
        {textItems.map((item, index) => (
          <p
            key={index}
            className="flex h-[30px] items-center whitespace-nowrap font-semibold tracking-wider text-[var(--color-primary)]"
          >
            {item}
          </p>
        ))}
      </div>
    </div>
  );
};

export default TextSlider;
