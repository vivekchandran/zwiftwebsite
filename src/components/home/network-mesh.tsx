"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

interface Node {
  x: number;
  y: number;
  r: number;
  delay: number;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function NetworkMesh({ className }: { className?: string }) {
  const nodes: Node[] = useMemo(() => {
    return Array.from({ length: 26 }).map((_, i) => ({
      x: seededRandom(i * 12.9) * 1200,
      y: seededRandom(i * 37.1 + 4) * 640,
      r: 2 + seededRandom(i * 5.3) * 2.5,
      delay: seededRandom(i * 8.7) * 4,
    }));
  }, []);

  const links = useMemo(() => {
    const result: [Node, Node][] = [];
    nodes.forEach((node, i) => {
      const next = nodes[(i + 1) % nodes.length];
      const dx = node.x - next.x;
      const dy = node.y - next.y;
      if (Math.sqrt(dx * dx + dy * dy) < 420) result.push([node, next]);
      const jump = nodes[(i + 5) % nodes.length];
      const dx2 = node.x - jump.x;
      const dy2 = node.y - jump.y;
      if (Math.sqrt(dx2 * dx2 + dy2 * dy2) < 320) result.push([node, jump]);
    });
    return result;
  }, [nodes]);

  return (
    <svg
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {links.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke="#3B82F6"
          strokeOpacity={0.18}
          strokeWidth={1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.25 }}
          transition={{ duration: 2.4, delay: i * 0.03, ease: "easeOut" }}
        />
      ))}
      {nodes.map((node, i) => (
        <g key={i}>
          <circle cx={node.x} cy={node.y} r={node.r * 6} fill="url(#nodeGlow)" opacity={0.15} />
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill="#38BDF8"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: node.delay, ease: "easeInOut" }}
          />
        </g>
      ))}
    </svg>
  );
}
