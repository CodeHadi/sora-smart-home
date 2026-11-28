"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is home automation?",
    a: "Home automation lets you control lights, security, climate, curtains and entertainment from your phone, voice or wall panels, and schedule them to run automatically.",
  },
  {
    q: "Can you automate my existing home?",
    a: "Yes. Most homes can be upgraded without major renovation. We survey your space first and suggest the best solution for your wiring and budget.",
  },
  {
    q: "How long does installation take?",
    a: "It depends on the size of the project. A few rooms can be done in a day or two, while a full home can take a few days to a couple of weeks.",
  },
  {
    q: "Will it work if the internet goes down?",
    a: "Core functions such as wall switches and local scenes can keep working without internet. Remote access from outside needs a connection.",
  },
  {
    q: "Do you provide after-sales support?",
    a: "Yes. We provide training after installation and support whenever you need help with your system.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 hover:text-cyan-400 transition-colors duration-500"
              aria-expanded={isOpen}
            >
              <span className="font-semibold">{f.q}</span>
              <span className="text-2xl text-cyan-400">{isOpen ? "−" : "+"}</span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="px-6 pb-5 text-white/70 leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}