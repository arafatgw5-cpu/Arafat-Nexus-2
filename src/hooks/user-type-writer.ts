import { useState, useEffect } from "react";

export function useTypewriter(
  text: string,
  speed = 50
): { displayedText: string; isComplete: boolean } {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setIsComplete(false);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i <= text.length) {
        setDisplayedText(text.slice(0, i));
      }
      if (i >= text.length) {
        clearInterval(timer);
        setIsComplete(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayedText, isComplete };
}
