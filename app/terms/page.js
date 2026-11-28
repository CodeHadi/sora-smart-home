export const metadata = { title: "Terms of Service | Sora Smart Home" };

const sections = [
  { h: "Use of This Website", p: "The information on this website is for general purposes. We may update content at any time without notice." },
  { h: "Quotes and Services", p: "Prices and timelines are confirmed in a written quote. Final scope and cost depend on a site survey." },
  { h: "Warranty and Support", p: "Warranty and support terms depend on the products installed and will be shared with your quote." },
  { h: "Limitation of Liability", p: "We are not liable for losses arising from the use of this website or from events outside our reasonable control." },
  { h: "Contact", p: "For questions about these terms, email info@yourcompany.com." },
];

export default function Terms() {
  return (
    <main className="px-6 md:px-12 py-16 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-3">
        Terms of <span className="text-cyan-400">Service</span>
      </h1>
      <p className="text-white/50 mb-10">Last updated: {new Date().getFullYear()}</p>
      {sections.map((s) => (
        <div key={s.h} className="mb-8">
          <h2 className="text-xl font-semibold text-cyan-400 mb-2">{s.h}</h2>
          <p className="text-white/70 leading-relaxed">{s.p}</p>
        </div>
      ))}
    </main>
  );
}