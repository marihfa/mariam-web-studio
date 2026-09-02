import { WHATSAPP_DEFAULT } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BrowserMockup } from "@/components/BrowserMockup";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-plum">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #8b7fd1, transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-52 left-[-10rem] h-[30rem] w-[30rem] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #e8b34a, transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div className="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-soft/40 bg-violet-soft/10 px-4 py-1.5 text-xs font-medium tracking-wide text-violet-soft uppercase">
            Web design &amp; criação de sites
          </span>

          <h1 className="mt-6 font-display text-4xl leading-[1.1] text-balance text-cream sm:text-5xl lg:text-6xl">
            Um site que{" "}
            <span className="italic text-gold">vende por você</span>, mesmo
            enquanto você trabalha.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/70">
            Eu cuido de tudo — do visual à publicação. Você só me conta sobre o
            seu negócio, e recebe um site bonito, rápido e pronto para atrair
            clientes. Sem termos técnicos, sem dor de cabeça.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={WHATSAPP_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-plum shadow-lg shadow-gold/20 transition-transform hover:scale-[1.03] hover:bg-gold-soft"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center rounded-full border border-cream/25 px-7 py-3.5 text-base font-medium text-cream transition-colors hover:border-cream/60 hover:bg-cream/5"
            >
              Ver serviços
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/50">
            <span>Entrega em até 10 dias</span>
            <span>Adaptado para celular</span>
            <span>Suporte direto comigo</span>
          </div>
        </div>

        <div className="fade-up lg:pl-6" style={{ animationDelay: "160ms" }}>
          <BrowserMockup />
        </div>
      </div>
    </section>
  );
}
