const steps = [
  {
    title: "Conversa inicial",
    description:
      "A gente conversa pelo WhatsApp sobre o seu negócio, seus clientes e o que você quer alcançar. Sem compromisso.",
  },
  {
    title: "Proposta e prazo",
    description:
      "Você recebe um orçamento claro, com tudo que está incluso e a data exata de entrega. Nada de surpresas.",
  },
  {
    title: "Design e construção",
    description:
      "Crio o visual e monto o site inteiro. Você acompanha e pede ajustes até ficar do jeito que imaginou.",
  },
  {
    title: "Site no ar",
    description:
      "Publico tudo, configuro o domínio e te ensino a usar. Depois, continuo por perto para o que precisar.",
  },
];

export function Process() {
  return (
    <section id="processo" className="bg-plum py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Como funciona
          </span>
          <h2 className="mt-4 font-display text-3xl text-balance text-cream sm:text-4xl">
            Quatro passos simples, do primeiro oi até o site no ar
          </h2>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-lg text-gold">
                  {i + 1}
                </span>
                <span
                  className="hidden h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent lg:block"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-display text-xl text-cream">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cream/60">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
