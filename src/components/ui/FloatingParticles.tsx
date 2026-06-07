"use client";

import { motion } from "framer-motion";

// 8 deterministic particles — no Math.random() to avoid hydration mismatch
const PARTICLES = [
  { id: 0, size: 4.5, left: 5.2,  dur: 13, delay: 0    },
  { id: 1, size: 6,   left: 18.7, dur: 16, delay: -4   },
  { id: 2, size: 5,   left: 34.1, dur: 11, delay: -8   },
  { id: 3, size: 7,   left: 50.6, dur: 19, delay: -14  },
  { id: 4, size: 4,   left: 63.2, dur: 14, delay: -6   },
  { id: 5, size: 5.5, left: 76.8, dur: 21, delay: -11  },
  { id: 6, size: 6.5, left: 88.4, dur: 12, delay: -3   },
  { id: 7, size: 4,   left: 42.9, dur: 17, delay: -16  },
];

export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            bottom: -10,
            backgroundColor: "#C9A84C",
            opacity: 0.2,
            willChange: "transform",
          }}
          animate={{ y: ["0px", "-110vh"] }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          }}
        />
      ))}
    </div>
  );
}
