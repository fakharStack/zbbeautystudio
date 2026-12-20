import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZB Beauty Studio on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-ivory shadow-md transition-transform hover:scale-105 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
