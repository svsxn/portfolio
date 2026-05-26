"use client";

import { motion, type Variants } from "framer-motion";
import {
  type ComponentPropsWithoutRef,
  createElement,
  type ElementType,
  type ReactNode,
} from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  delay?: number;
  scale?: boolean;
  onScroll?: boolean;
  amount?: number;
};

type FadeInItemProps<TElement extends ElementType> = {
  as?: TElement;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<TElement>, "as" | "children" | "className">;

const fadeUpItem: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function createContainerVariants(stagger: boolean, delay: number): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger ? 0.08 : 0,
      },
    },
  };
}

export function FadeIn({
  children,
  className,
  stagger = false,
  delay = 0,
  scale = false,
  onScroll = false,
  amount = 0.2,
}: FadeInProps) {
  if (scale) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 18 }}
        {...(onScroll
          ? {
              whileInView: { opacity: 1, scale: 1, y: 0 },
              viewport: {
                once: true,
                amount,
                margin: "0px 0px -10% 0px",
              },
            }
          : {
              animate: { opacity: 1, scale: 1, y: 0 },
            })}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
          delay,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      {...(onScroll
        ? {
            whileInView: "visible",
            viewport: {
              once: true,
              amount,
              margin: "0px 0px -10% 0px",
            },
          }
        : {
            animate: "visible",
          })}
      variants={createContainerVariants(stagger, delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInItem<TElement extends ElementType = "div">({
  as,
  children,
  className,
  ...props
}: FadeInItemProps<TElement>) {
  const Component = motion.create(as ?? "div") as ElementType;

  return createElement(
    Component,
    {
      variants: fadeUpItem,
      className,
      ...props,
    },
    children,
  );
}
