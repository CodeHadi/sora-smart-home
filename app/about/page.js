import Link from "next/link";
import Reveal from "@/components/Reveal";
import AnimatedCard from "@/components/AnimatedCard";

const values = [
  { icon: "🎯", title: "Quality First", text: "We use trusted products and clean, careful workmanship on every job." },
  { icon: "🤝", title: "Honest Pricing", text: "Clear quotes with no hidden costs, so you always know what you are paying for." },
  { icon: "💡", title: "Innovation", text: "We keep up with new smart home technology so you get solutions that last." },
  { icon: "🛡️", title: "Reliability", text: "Dependable systems and support that stays with you after installation." },
];

export default function About() {
  return (
    <main>
      {/* Header */}
      <section className="px-6 md:px-12 pt-16 pb-10 text-center">
        <Reveal>
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-3">
            Who We Are
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-cyan-400">Sora Smart Home</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            We help homeowners turn ordinary houses into comfortable, secure and
            connected smart homes.
          </p>
        </Reveal>
      </section>

      {/* Story */}
      <section className="px-6 md:px-12 py-14 grid gap-10 lg:grid-cols-2 items-center">
        <Reveal>
          <h2 className="text-3xl font-bold mb-5">
            Our <span className="text-cyan-400">Story</span>
          </h2>
          <p className="text-white/70 leading-relaxed mb-4">
            Write a short story about your company here: why you started,
            what problem you wanted to solve and what makes your approach different.
          </p>
          <p className="text-white/70 leading-relaxed">
            Explain what you do for customers, from consultation and design
            to installation and support, in two or three simple sentences.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="aspect-video rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/20 to-white/5 flex items-center justify-center text-6xl">
            🏠
          </div>
        </Reveal>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 md:px-12 py-14 grid gap-6 md:grid-cols-2">
        <AnimatedCard>
          <h3 className="text-2xl font-semibold mb-3 text-cyan-400">Our Mission</h3>
          <p className="text-white/70 leading-relaxed">
            To make smart living simple and affordable by delivering reliable
            home automation tailored to every family.
          </p>
        </AnimatedCard>
        <AnimatedCard delay={0.15}>
          <h3 className="text-2xl font-semibold mb-3 text-cyan-400">Our Vision</h3>
          <p className="text-white/70 leading-relaxed">
            To be the most trusted name in smart homes, known for quality
            installation and genuine customer care.
          </p>
        </AnimatedCard>
      </section>

      {/* Values */}
      <section className="px-6 md:px-12 py-14">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our <span className="text-cyan-400">Values</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <AnimatedCard key={v.title} delay={i * 0.1}>
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-cyan-400">{v.title}</h3>
              <p className="text-white/70">{v.text}</p>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-14">
        <Reveal>
          <div className="rounded-2xl border border-cyan-400/40 bg-cyan-400/10 text-center px-6 py-12">
            <h2 className="text-3xl font-bold mb-4">
              Let&apos;s build your <span className="text-cyan-400">smart home</span>
            </h2>
            <Link
              href="/contact"
              className="inline-block bg-cyan-400 text-black font-semibold px-8 py-3 rounded-lg hover:bg-cyan-300 transition-colors duration-500"
            >
              Get a Free Consultation
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}