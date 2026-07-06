"use client";

import { motion, useReducedMotion } from "motion/react";
import { CaretLeft, PaperPlaneRight } from "@phosphor-icons/react/dist/ssr";

type Bubble = {
  from: "business" | "customer";
  text: string;
  time: string;
};

const messages: Bubble[] = [
  {
    from: "business",
    text: "Hi Nurul, reminder for your appointment tomorrow at 2:00pm. Reply CONFIRM to keep your slot.",
    time: "5:02 PM",
  },
  { from: "customer", text: "Confirm, see you then", time: "5:04 PM" },
  {
    from: "business",
    text: "Thanks for coming by today. Mind leaving us a quick review?",
    time: "3:31 PM",
  },
];

export function ChatMock() {
  const reduce = useReducedMotion();

  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-brand-md border border-brand-navy/10 bg-white shadow-[0_20px_60px_-20px_rgba(26,26,94,0.25)]">
      <div className="flex items-center gap-3 bg-brand-navy px-4 py-3 text-white">
        <CaretLeft size={18} weight="bold" className="opacity-70" />
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-indigo text-sm font-semibold">
          N
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">Nurul Aina</p>
          <p className="text-xs text-white/60 leading-tight">
            Automated by Nadi
          </p>
        </div>
      </div>

      <div
        className="flex flex-col gap-2 px-4 py-5"
        style={{
          backgroundColor: "#F4F4FB",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(26,26,94,0.06) 1px, transparent 0)",
          backgroundSize: "16px 16px",
        }}
      >
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: i * 0.35 }}
            className={`flex ${
              m.from === "business" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-snug shadow-sm ${
                m.from === "business"
                  ? "bg-[#DCF8C6] text-brand-navy rounded-tr-sm"
                  : "bg-white text-brand-navy rounded-tl-sm"
              }`}
            >
              <p>{m.text}</p>
              <p className="mt-1 text-right text-[10px] text-brand-navy/40">
                {m.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-brand-navy/10 bg-white px-4 py-3">
        <div className="flex-1 rounded-full bg-brand-tint px-4 py-2 text-sm text-brand-navy/30">
          Message
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-indigo text-white">
          <PaperPlaneRight size={16} weight="fill" />
        </div>
      </div>
    </div>
  );
}
