"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "motion/react";
import { cn } from "@/src/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  textClassName,
  filter = true,
  duration = 0.45,
  staggerDelay = 0.045,
}: {
  words: string;
  className?: string;
  textClassName?: string;
  filter?: boolean;
  duration?: number;
  staggerDelay?: number;
}) => {
  const [scope, animate] = useAnimate();
  const shouldReduceMotion = useReducedMotion();
  const wordsArray = words.split(" ");

  useEffect(() => {
    if (!scope.current) return;

    if (shouldReduceMotion) {
      animate(
        "span",
        {
          opacity: 1,
          filter: "none",
        },
        { duration: 0 }
      );
      return;
    }

    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration || 0.45,
        delay: stagger(staggerDelay),
      }
    );
  }, [animate, duration, filter, scope, shouldReduceMotion, staggerDelay, words]);

  return (
    <div className={cn(className)}>
      <div
        className={cn(
          "text-foreground leading-relaxed",
          textClassName
        )}
      >
        <motion.div ref={scope}>
          {wordsArray.map((word, idx) => (
            <motion.span
              key={`${word}-${idx}`}
              className={cn(
                "inline",
                shouldReduceMotion ? "opacity-100" : "opacity-0"
              )}
              style={{
                filter:
                  filter && !shouldReduceMotion ? "blur(8px)" : "none",
              }}
            >
              {word}
              {idx < wordsArray.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
