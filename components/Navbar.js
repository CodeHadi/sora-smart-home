"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll par header chota ho
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`sticky top-0 z-50 backdrop-blur border-b border-white/10 transition-all duration-500 ${
        scrolled
          ? "bg-[#191919]/95 shadow-lg shadow-black/40"
          : "bg-[#191919]/80"
      }`}
    >
      <nav
        className={`flex items-center justify-between px-4 md:px-8 transition-all duration-500 ${
          scrolled ? "h-16 md:h-[72px]" : "h-20 md:h-24"
        }`}
      >
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
          <Link href="/" onClick={() => setOpen(false)}>
            <Image
              src="/logo.png"
              alt="Sora Smart Home"
              width={240}
              height={105}
              priority
              className={`w-auto transition-all duration-500 ${
                scrolled ? "h-10 md:h-12" : "h-14 md:h-[72px]"
              }`}
            />
          </Link>
        </motion.div>

       {/* Desktop menu */}
<ul className="hidden md:flex items-center gap-8">
  {links.map((l, i) => {
    const active = pathname === l.href;
    return (
      <motion.li
        key={l.href}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
      >
        <Link
          href={l.href}
          className={`group relative inline-block pb-1 text-lg transition-colors duration-[2000ms] hover:text-cyan-400 ${
            active ? "text-cyan-400" : "text-white/80"
          }`}
        >
          {l.label}

          {/* Hover underline */}
          <span className="absolute left-0 -bottom-0.5 h-0.5 w-full origin-left scale-x-0 rounded-full bg-cyan-400 transition-transform duration-500 ease-out group-hover:scale-x-100" />
        </Link>
      </motion.li>
    );
  })}
</ul>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="hidden md:block"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/contact"
              className="inline-block bg-cyan-400 text-black text-lg font-semibold px-5 py-2.5 rounded-lg hover:bg-cyan-300 transition-colors duration-[2000ms]"
            >
              Free Consultation
            </Link>
          </motion.div>
        </motion.div>

        {/* Mobile button */}
        <button
          className="md:hidden text-2xl text-white w-10 h-10 flex items-center justify-center"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <motion.span
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {open ? "✕" : "☰"}
          </motion.span>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden overflow-hidden flex flex-col px-6 border-t border-white/10 bg-[#191919]"
          >
            {links.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-lg transition-colors duration-500 hover:text-cyan-400 ${
                    pathname === l.href ? "text-cyan-400" : "text-white/80"
                  }`}
                >
                  {l.label}
                </Link>
              </motion.li>
            ))}
            <li className="py-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block text-center bg-cyan-400 text-black font-semibold py-3 rounded-lg"
              >
                Free Consultation
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}