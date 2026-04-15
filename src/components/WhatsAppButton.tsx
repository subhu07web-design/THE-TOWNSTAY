import { MessageCircle } from "lucide-react";
import { HOTEL_DETAILS } from "@/src/lib/constants";

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${HOTEL_DETAILS.phone.replace(/\D/g, '')}?text=Hello! I would like to inquire about a booking at The Townstay.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 whitespace-nowrap font-medium">
        Chat with us
      </span>
    </a>
  );
}
