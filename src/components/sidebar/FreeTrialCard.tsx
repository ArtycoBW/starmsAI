"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronUp, ChevronDown, Info } from "lucide-react";
import { useI18n } from "@/i18n";

export function FreeTrialCard(props: React.HTMLAttributes<HTMLDivElement>) {
  const [hovered, setHovered] = useState(false);
  const { t } = useI18n();

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute bottom-full mb-2 w-full overflow-hidden rounded-xl border border-border bg-card shadow-md"
          >
            <div className="px-4 py-3">
              <div className="mb-1 text-sm text-muted-foreground">
                {t("trial.remaining")}:{" "}
                <span className="font-semibold text-foreground">$10.00</span>
              </div>
              <div className="mb-2 flex items-center text-sm text-muted-foreground">
                {t("trial.concurrency_used")}:{" "}
                <span className="ml-1 font-semibold text-foreground">0/20</span>
                <Info className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <div className="mb-3 h-1.5 rounded-full bg-muted">
                <div
                  className="h-full w-[0%] rounded-full"
                  style={{ background: "var(--brand)" }}
                />
              </div>
              <Button
                className="w-full text-sm font-medium"
                style={{
                  background: "var(--brand)",
                  color: "var(--brand-foreground)",
                }}
              >
                {t("trial.add_payment")}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="flex cursor-default items-center justify-between rounded-md border border-border bg-card p-3 shadow-sm"
        animate={{ y: hovered ? -4 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 text-muted-foreground"
          >
            <path d="M10.75 2.5a.75.75 0 0 0-1.5 0v1.013a6.5 6.5 0 0 0-5.358 8.16l1.192 4.226a.75.75 0 0 0 .724.551h7.884a.75.75 0 0 0 .724-.55l1.192-4.227A6.5 6.5 0 0 0 10.75 3.513V2.5ZM8.5 16a1.5 1.5 0 1 1 3 0h-3Z" />
          </svg>
          {t("trial.free_trial")}
        </div>
        {hovered ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </motion.div>
    </div>
  );
}
