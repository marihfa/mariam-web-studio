import { WHATSAPP_DEFAULT } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-plum-deep py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <a href="#topo" className="font-display text-xl text-cream">
          mariam<span className="text-gold">.</span>
        </a>

        <a
          href={WHATSAPP_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-cream/70 transition-colors hover:text-gold"
        >
          +55 (11) 99999-9999
        </a>

        <p className="text-sm text-cream/40">
          © {new Date().getFullYear()} Mariam — Web design &amp; criação de
          sites
        </p>
      </div>
    </footer>
  );
}
