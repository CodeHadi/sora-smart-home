import { FaWhatsapp } from "react-icons/fa6";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/92XXXXXXXXXX?text=Hello%2C%20I%20want%20to%20know%20about%20home%20automation."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-[#25D366] text-white text-3xl shadow-lg hover:scale-110 hover:bg-[#1ebe5b] transition-all duration-500"
    >
      <FaWhatsapp />
    </a>
  );
}