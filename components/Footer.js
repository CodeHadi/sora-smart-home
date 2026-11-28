import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

// Brand colors: asli rang hover par aayega
const socials = [
  { name: "Facebook", href: "https://facebook.com/yourpage", icon: FaFacebookF, color: "#1877F2" },
  { name: "Instagram", href: "https://instagram.com/yourpage", icon: FaInstagram, color: "#E4405F" },
  { name: "LinkedIn", href: "https://linkedin.com/company/yourpage", icon: FaLinkedinIn, color: "#0A66C2" },
  { name: "WhatsApp", href: "https://wa.me/92XXXXXXXXXX", icon: FaWhatsapp, color: "#25D366" },
  { name: "YouTube", href: "https://youtube.com/@yourpage", icon: FaYoutube, color: "#FF0000" },
  { name: "X", href: "https://x.com/yourpage", icon: FaXTwitter, color: "#000000" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Smart Lighting",
  "Security & Cameras",
  "Climate Control",
  "Smart Curtains",
  "Home Theater",
  "Energy Monitoring",
];

const linkClass =
  "text-white/70 hover:text-cyan-400 transition-colors duration-[2000ms]";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#141414]">
      <div className="px-6 md:px-12 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Sora Smart Home"
              width={200}
              height={88}
              className="h-14 w-auto mb-5"
            />
          </Link>
          <p className="text-white/70 leading-relaxed mb-6 max-w-xs">
            We design and install modern home automation solutions that make
            your home smarter, safer and more comfortable.
          </p>

          {/* Social icons */}
          <div className="flex flex-wrap gap-3">
            {socials.map(({ name, href, icon: Icon, color }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                style={{
                  "--brand": color,
                  transition:
                    "color 2s ease, background-color 3s ease, border-color 3s ease, transform 0.4s ease",
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/70 text-lg hover:text-white hover:bg-[var(--brand)] hover:border-[var(--brand)] hover:-translate-y-1"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-lg font-semibold mb-5">
            Quick <span className="text-cyan-400">Links</span>
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold mb-5">
            Our <span className="text-cyan-400">Services</span>
          </h4>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s}>
                <Link href="/services" className={linkClass}>
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-5">
            Contact <span className="text-cyan-400">Us</span>
          </h4>
          <ul className="space-y-3 text-white/70">
            <li>
              <a href="tel:+92XXXXXXXXXX" className={linkClass}>
                📞 +92 3XX XXXXXXX
              </a>
            </li>
            <li>
              <a href="mailto:info@yourcompany.com" className={linkClass}>
                ✉️ info@yourcompany.com
              </a>
            </li>
            <li>📍 Karachi, Pakistan</li>
            <li>🕘 Mon - Sat: 9:00 AM - 6:00 PM</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/50">
        <p>© {new Date().getFullYear()} Sora Smart Home. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
          <Link href="/terms" className={linkClass}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}