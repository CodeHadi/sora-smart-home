"use client";
import { useState } from "react";
import { submitInquiry } from "@/lib/submitInquiry";
import Reveal from "@/components/Reveal";
import { FaPhone, FaEnvelope, FaLocationDot, FaClock } from "react-icons/fa6";

const info = [
  { icon: FaPhone, title: "Call Us", lines: ["+92 3XX XXXXXXX"], href: "tel:+92XXXXXXXXXX" },
  { icon: FaEnvelope, title: "Email Us", lines: ["info@yourcompany.com"], href: "mailto:info@yourcompany.com" },
  { icon: FaLocationDot, title: "Visit Us", lines: ["Office address here", "Karachi, Pakistan"] },
  { icon: FaClock, title: "Working Hours", lines: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"] },
];

const serviceOptions = [
  "Smart Lighting",
  "Security & Cameras",
  "Climate Control",
  "Smart Curtains",
  "Home Theater",
  "Energy Monitoring",
  "Full Home Automation",
  "Other",
];

const inputClass =
  "w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors duration-500";

const emptyForm = { name: "", phone: "", email: "", service: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();

    // Spam bots aksar hidden field bhar dete hain
    if (form.website) return;

    setStatus("loading");
    try {
      await submitInquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim(),
      });
      setStatus("success");
      setForm(emptyForm);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <main>
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 pb-10 text-center">
        <Reveal>
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact <span className="text-cyan-400">Us</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Have a project in mind or need a quote? Send us a message and our
            team will get back to you within 24 hours.
          </p>
        </Reveal>
      </section>

      {/* Info + Form */}
      <section className="px-6 md:px-12 pb-16 grid gap-10 lg:grid-cols-5">
        {/* Left: contact info */}
        <div className="lg:col-span-2 space-y-5">
          {info.map(({ icon: Icon, title, lines, href }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5 hover:border-cyan-400/60 transition-colors duration-500">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400 text-lg">
                  <Icon />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{title}</h3>
                  {lines.map((line) =>
                    href ? (
                      <a
                        key={line}
                        href={href}
                        className="block text-white/70 hover:text-cyan-400 transition-colors duration-500"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line} className="text-white/70">{line}</p>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Right: form */}
        <Reveal className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 space-y-5"
          >
            <h2 className="text-2xl font-semibold">Send us a message</h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="block text-sm text-white/70 mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  value={form.name}
                  onChange={update("name")}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="03XX XXXXXXX"
                  value={form.phone}
                  onChange={update("phone")}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="block text-sm text-white/70 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={update("email")}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Service Interested In</label>
                <select
                  value={form.service}
                  onChange={update("service")}
                  className={inputClass}
                >
                  <option value="" className="text-black">Select a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="text-black">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-2">Message *</label>
              <textarea
                required
                rows={5}
                maxLength={2000}
                placeholder="Tell us about your home and what you want to automate..."
                value={form.message}
                onChange={update("message")}
                className={inputClass}
              />
            </div>

            {/* Honeypot: insaan ko nazar nahi aata */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={update("website")}
              className="hidden"
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-cyan-400 text-black font-semibold py-3 rounded-lg hover:bg-cyan-300 transition-colors duration-500 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="rounded-lg bg-green-500/10 border border-green-500/40 text-green-400 px-4 py-3">
                Thank you! Your message has been sent. We will contact you soon.
              </p>
            )}
            {status === "error" && (
              <p className="rounded-lg bg-red-500/10 border border-red-500/40 text-red-400 px-4 py-3">
                Something went wrong. Please try again or call us directly.
              </p>
            )}
          </form>
        </Reveal>
      </section>

      {/* Map */}
      <section className="px-6 md:px-12 pb-10">
        <Reveal>
          <iframe
            title="Our location"
            src="https://www.google.com/maps?q=Karachi,Pakistan&output=embed"
            className="w-full h-80 md:h-96 rounded-2xl border border-white/10 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </section>
    </main>
  );
}