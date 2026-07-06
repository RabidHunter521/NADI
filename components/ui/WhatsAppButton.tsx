"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { useIndustry } from "@/components/IndustryContext";
import { ctaLabel } from "@/lib/site";

type WhatsAppButtonProps = {
  variant?: "primary" | "secondary";
  className?: string;
};

export function WhatsAppButton({
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const { whatsappHref } = useIndustry();
  const reduce = useReducedMotion();

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-transform active:scale-[0.98] whitespace-nowrap";
  const styles =
    variant === "primary"
      ? "bg-brand-indigo text-white hover:bg-brand-indigo-dark"
      : "bg-white text-brand-navy border border-brand-navy/15 hover:border-brand-navy/30";

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <motion.span
        className="flex"
        animate={
          variant === "primary" && !reduce
            ? { scale: [1, 1.12, 1] }
            : undefined
        }
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <WhatsappLogo size={20} weight="fill" />
      </motion.span>
      {ctaLabel.whatsapp}
    </a>
  );
}

export function FloatingWhatsAppButton() {
  const { whatsappHref } = useIndustry();
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: "-10% 0px 0px 0px" }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ctaLabel.whatsapp}
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-indigo text-white shadow-lg shadow-brand-indigo/30"
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {!reduce && (
            <span className="absolute inset-0 rounded-full bg-brand-indigo animate-ping opacity-30" />
          )}
          <WhatsappLogo size={26} weight="fill" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
