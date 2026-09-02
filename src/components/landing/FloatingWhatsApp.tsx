import { WHATSAPP_DEFAULT } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      className="animate-pulse-glow fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-plum shadow-xl transition-transform hover:scale-110 hover:bg-gold-soft"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
