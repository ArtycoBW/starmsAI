"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function MenuContainer({ children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="absolute inset-x-0 top-full z-40"
    >
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-3">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-soft backdrop-blur">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
