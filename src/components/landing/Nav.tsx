import { WHATSAPP_DEFAULT } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-plum/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#topo" className="font-display text-2xl tracking-tight text-cream">
          mariam<span className="text-gold">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-cream/70 md:flex">
          <a href="#servicos" className="transition-colors hover:text-cream">
            Serviços
          </a>
          <a href="#processo" className="transition-colors hover:text-cream">
            Como funciona
          </a>
          <a href="#contato" className="transition-colors hover:text-cream">
            Contato
          </a>
        </div>

        <a
          href={WHATSAPP_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-plum transition-transform hover:scale-[1.03] hover:bg-gold-soft"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
      </nav>
    </header>
  );
}
