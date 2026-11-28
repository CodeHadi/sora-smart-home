export const metadata = { title: "Privacy Policy | Sora Smart Home" };

const sections = [
  { h: "Information We Collect", p: "When you contact us through our website we collect the details you submit, such as your name, phone number, email address and message." },
  { h: "How We Use It", p: "We use this information only to respond to your inquiry, prepare quotes and provide our services. We do not sell your personal information." },
  { h: "Data Security", p: "We take reasonable steps to protect your information, but no method of transmission over the internet is completely secure." },
  { h: "Your Rights", p: "You can ask us to update or delete the information you have shared with us at any time." },
  { h: "Contact", p: "For privacy questions, email info@yourcompany.com." },
];

export default function Privacy() {
  return (
    <main className="px-6 md:px-12 py-16 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-3">
        Privacy <span className="text-cyan-400">Policy</span>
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