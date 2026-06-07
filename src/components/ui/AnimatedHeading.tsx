"use client";

import { motion, useInView } from "framer-motion";
import { ElementType, useRef } from "react";

interface Props {
  children: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}

export default function AnimatedHeading({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const words = children.split(" ");

  return (
    <Tag ref={ref} className={className}>
      {words.map((word: string, i: number) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ marginRight: i < words.length - 1 ? "0.3em" : undefined }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
