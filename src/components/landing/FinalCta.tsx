import { WHATSAPP_DEFAULT } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function FinalCta() {
  return (
    <section id="contato" className="bg-cream py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-plum px-8 py-16 text-center sm:px-16">
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ background: "radial-gradient(circle, #8b7fd1, transparent 65%)" }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #e8b34a, transparent 65%)" }}
            aria-hidden="true"
          />

          <div className="relative">
            <h2 className="font-display text-3xl text-balance text-cream sm:text-4xl lg:text-5xl">
              Seu concorrente já está no Google.{" "}
              <span className="italic text-gold">E você?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-cream/70">
              Me mande uma mensagem agora. Em poucos minutos você já sabe
              quanto custa e quando seu site fica pronto.
            </p>
            <a
              href={WHATSAPP_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-pulse-glow mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-10 py-5 text-lg font-semibold text-plum transition-transform hover:scale-[1.04] hover:bg-gold-soft"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Falar com a Mariam agora
            </a>
            <p className="mt-5 text-sm text-cream/50">
              Resposta rápida · Sem compromisso · Orçamento gratuito
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
