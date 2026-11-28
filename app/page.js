import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import Reveal from "@/components/Reveal";
import AnimatedCard from "@/components/AnimatedCard";
import Counter from "@/components/Counter";
import FAQ from "@/components/FAQ";

const stats = [
  { value: 200, suffix: "+", label: "Homes Automated" },
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 50, suffix: "+", label: "Smart Products" },
  { value: 24, suffix: "/7", label: "Customer Support" },
];

const services = [
  {
    icon: "💡",
    title: "Smart Lighting",
    text: "Scenes, dimming and voice control for every light, right from your phone.",
  },
  {
    icon: "🔒",
    title: "Security & Cameras",
    text: "CCTV, smart locks and alarms with live viewing from anywhere.",
  },
  {
    icon: "❄️",
    title: "Climate Control",
    text: "Schedule your AC and thermostat to stay comfortable and cut energy bills.",
  },
  {
    icon: "🪟",
    title: "Smart Curtains",
    text: "Curtains that open and close automatically by time or sunlight.",
  },
  {
    icon: "🎬",
    title: "Home Theater",
    text: "Control audio, video and lighting with a single touch.",
  },
  {
    icon: "⚡",
    title: "Energy Monitoring",
    text: "Track your power usage and reduce your electricity bill.",
  },
];

const reasons = [
  {
    title: "Custom Solutions",
    text: "A tailored plan for every home and every budget.",
  },
  {
    title: "Expert Installation",
    text: "Experienced technicians and clean, safe wiring.",
  },
  {
    title: "Easy Control",
    text: "One app, voice command or wall switch, whichever you prefer.",
  },
  {
    title: "After-Sales Support",
    text: "We stay with you after installation, whenever you need help.",
  },
];

const steps = [
  {
    n: "01",
    title: "Consultation",
    text: "We understand your needs, lifestyle and budget.",
  },
  {
    n: "02",
    title: "Design & Quote",
    text: "You get a clear plan for your home with transparent pricing.",
  },
  {
    n: "03",
    title: "Installation",
    text: "Our team installs and tests everything carefully.",
  },
  {
    n: "04",
    title: "Support",
    text: "Training and ongoing help, long after the job is done.",
  },
];

export default function Home() {
  return (
    <main>
      <HeroSlider />

      {/* STATS */}
      <section className="px-6 md:px-12 py-14 border-b border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <p className="text-4xl md:text-5xl font-bold text-cyan-400">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="text-white/70 mt-2">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-12 py-20">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Our <span className="text-cyan-400">Services</span>
          </h2>
          <p className="text-center text-white/70 max-w-xl mx-auto mb-12">
            Smart solutions for every part of your home, all in one place.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <AnimatedCard key={s.title} delay={i * 0.1}>
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-cyan-400">
                {s.title}
              </h3>
              <p className="text-white/70">{s.text}</p>
            </AnimatedCard>
          ))}
        </div>

        <Reveal className="text-center mt-14">
          <Link
            href="/services"
            className="inline-block border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black transition-colors duration-500"
          >
            View All Services
          </Link>
        </Reveal>
      </section>

      {/* WHY US */}
      <section className="px-6 md:px-12 py-20 bg-white/[0.03]">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose <span className="text-cyan-400">Sora Smart Home?</span>
          </h2>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="border-l-2 border-cyan-400 pl-5">
                <h3 className="text-lg font-semibold mb-2">{r.title}</h3>
                <p className="text-white/70">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 md:px-12 py-20">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It <span className="text-cyan-400">Works</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.15}>
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 h-full">
                <p className="text-5xl font-bold text-cyan-400/30 mb-3">
                  {s.n}
                </p>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-white/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20 bg-white/[0.03]">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Frequently Asked <span className="text-cyan-400">Questions</span>
          </h2>
        </Reveal>
        <FAQ />
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 pb-20">
        <Reveal>
          <div className="rounded-2xl border border-cyan-400/40 bg-cyan-400/10 text-center px-6 py-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to make your home{" "}
              <span className="text-cyan-400">smart?</span>
            </h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8">
              Get in touch today and book your free consultation.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-cyan-400 text-black font-semibold px-8 py-3 rounded-lg hover:bg-cyan-300 transition-colors duration-500"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
