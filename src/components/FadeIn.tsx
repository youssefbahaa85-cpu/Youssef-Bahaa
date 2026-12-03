import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

type SupportedTag =
  | 'div'
  | 'section'
  | 'header'
  | 'nav'
  | 'article'
  | 'span'
  | 'p'
  | 'h1'
  | 'h2'
  | 'footer';

type DynamicMotionComponent = React.ComponentType<
  HTMLMotionProps<'div'> & { children?: React.ReactNode }
>;

const motionElementCache = new Map<SupportedTag, DynamicMotionComponent>();

function getMotionElement(tag: SupportedTag): DynamicMotionComponent {
  let cached = motionElementCache.get(tag);
  if (!cached) {
    cached = motion.create(tag) as unknown as DynamicMotionComponent;
    motionElementCache.set(tag, cached);
  }
  return cached;
}

interface FadeInProps {
  children: React.ReactNode;
  as?: SupportedTag;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = getMotionElement(as);

  return (
    <MotionTag
      initial={prefersReducedMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
};
