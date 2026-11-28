import AnimatedCard from "@/components/AnimatedCard";
import Reveal from "@/components/Reveal";

const services = [
  { title: "Smart Lighting", text: "Scenes, dimming and voice control for every room." },
  { title: "Security Systems", text: "CCTV, smart locks, sensors and alarms." },
  { title: "Climate Control", text: "AC and thermostat automation to save energy." },
  { title: "Smart Curtains", text: "Motorized curtains that follow your schedule." },
  { title: "Home Theater", text: "One-touch control for audio, video and lighting." },
  { title: "Energy Monitoring", text: "Track power usage and reduce your bills." },
];

export default function Services() {
  return (
    <main className="px-6 md:px-12 py-16">
      <Reveal>
        <h1 className="text-4xl font-bold mb-10">
          Our <span className="text-cyan-400">Services</span>
        </h1>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((s, i) => (
          <AnimatedCard key={s.title} delay={i * 0.1}>
            <h3 className="text-xl font-semibold mb-2 text-cyan-400">{s.title}</h3>
            <p className="text-white/70">{s.text}</p>
          </AnimatedCard>
        ))}
      </div>
    </main>
  );
}