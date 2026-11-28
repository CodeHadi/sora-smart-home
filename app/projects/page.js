import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

// image: public/projects/ me photo rakh kar yahan likho, jaise "/projects/villa.jpg"
// Photo na ho to gradient placeholder dikhega.
const projects = [
  { title: "Modern Villa Automation", category: "Full Home", icon: "🏡", image: "" },
  { title: "Apartment Lighting Control", category: "Lighting", icon: "💡", image: "" },
  { title: "Office Security Setup", category: "Security", icon: "🔒", image: "" },
  { title: "Home Theater Room", category: "Entertainment", icon: "🎬", image: "" },
  { title: "Smart Climate System", category: "Climate", icon: "❄️", image: "" },
  { title: "Motorized Curtains", category: "Curtains", icon: "🪟", image: "" },
];

export default function Projects() {
  return (
    <main>
      <section className="px-6 md:px-12 pt-16 pb-10 text-center">
        <Reveal>
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-3">
            Our Work
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-cyan-400">Projects</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            A look at some of the smart homes and spaces we have automated.
          </p>
        </Reveal>
      </section>

      <section className="px-6 md:px-12 pb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.1}>
            <div className="group rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-cyan-400/60 transition-colors duration-500">
              <div className="relative h-56 overflow-hidden">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-white/5 flex items-center justify-center text-6xl">
                    {p.icon}
                  </div>
                )}
              </div>
              <div className="p-5">
                <span className="text-xs uppercase tracking-widest text-cyan-400">
                  {p.category}
                </span>
                <h3 className="text-lg font-semibold mt-1">{p.title}</h3>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="px-6 md:px-12 pb-16 text-center">
        <Reveal>
          <Link
            href="/contact"
            className="inline-block bg-cyan-400 text-black font-semibold px-8 py-3 rounded-lg hover:bg-cyan-300 transition-colors duration-500"
          >
            Start Your Project
          </Link>
        </Reveal>
      </section>
    </main>
  );
}