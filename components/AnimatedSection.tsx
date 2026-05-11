"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function AnimatedSection({
  children,
  className,
  delay = 0,
  as: Tag = "section",
  id
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: any;
  id?: string;
}) {
  const MotionTag = motion(Tag);
  return (
    <MotionTag
      id={id}
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={defaultVariants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
