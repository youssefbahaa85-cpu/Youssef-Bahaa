import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<AnimatedCharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = useMemo(() => {
    const rawWords = text.split(' ');
    let runningIndex = 0;
    const totalLength = text.length;

    return rawWords.map((word, wordIdx) => {
      const chars = word.split('').map((char) => {
        const start = runningIndex / totalLength;
        const end = Math.min(1, (runningIndex + 1) / totalLength);
        runningIndex += 1;
        return { char, start, end };
      });
      // account for trailing space
      if (wordIdx < rawWords.length - 1) {
        runningIndex += 1;
      }
      return { word, chars };
    });
  }, [text]);

  if (prefersReducedMotion) {
    return (
      <p ref={containerRef} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((wordObj, wIdx) => (
        <span key={`${wordObj.word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {wordObj.chars.map((charObj, cIdx) => (
            <AnimatedChar
              key={`${wIdx}-${cIdx}`}
              char={charObj.char}
              progress={scrollYProgress}
              range={[charObj.start, charObj.end]}
            />
          ))}
          {wIdx < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </p>
  );
};
