"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const slides = [
  {
    video: "/videos/slide1.mp4",
    title: "Apna ghar banayein",
    highlight: "Smart",
    text: "Modern home automation solutions, design se install tak.",
  },
  {
    video: "/videos/slide2.mp4",
    title: "Ghar ki poori",
    highlight: "Security",
    text: "Cameras, smart locks aur alarms, kahin se bhi control.",
  },
  {
    video: "/videos/slide3.mp4",
    title: "Lights aur AC par",
    highlight: "Poora Control",
    text: "Ek touch ya awaaz se sab kuch aapke haath me.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef([]);

  // Har 7 second baad agli slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [current]);

  // Sirf active slide ki video chale, baaqi ruk jayein
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === current) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [current]);

  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);
  const next = () => setCurrent((current + 1) % slides.length);

  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <video
            ref={(el) => (videoRefs.current[i] = el)}
            src={s.video}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-[#191919]/60" />

          <motion.div
            animate={i === current ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: i === current ? 0.3 : 0 }}
            className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-5">
              {s.title} <span className="text-cyan-400">{s.highlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-8">
              {s.text}
            </p>
            <Link
              href="/contact"
              className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition-colors duration-500"
            >
              Free Consultation
            </Link>
          </motion.div>
        </div>
      ))}

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-3xl text-white/70 hover:text-cyan-400 transition-colors duration-500"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-3xl text-white/70 hover:text-cyan-400 transition-colors duration-500"
      >
        ›
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              i === current ? "w-8 bg-cyan-400" : "w-2.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}