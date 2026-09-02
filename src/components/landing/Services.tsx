const services = [
  {
    title: "Site institucional",
    description:
      "A vitrine do seu negócio na internet: quem você é, o que oferece e como te encontrar. Passa confiança para quem pesquisa seu nome no Google.",
    items: ["Até 5 páginas", "Formulário de contato", "Google Maps e redes sociais"],
    icon: (
      <path d="M3 9h18M9 21V9M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
    ),
  },
  {
    title: "Loja online",
    description:
      "Venda seus produtos direto pela internet, com pagamento e entrega organizados. Você controla tudo por um painel simples, sem precisar de programador.",
    items: ["Catálogo de produtos", "Pagamento com Pix e cartão", "Painel fácil de usar"],
    icon: (
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6ZM3 6h18M16 10a4 4 0 1 1-8 0" />
    ),
  },
  {
    title: "Landing page",
    description:
      "Uma página única e direta, feita para uma campanha ou serviço específico. Ideal para transformar anúncios em conversas no WhatsApp.",
    items: ["Foco em conversão", "Textos persuasivos", "Pronta em poucos dias"],
    icon: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />,
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Serviços
          </span>
          <h2 className="mt-4 font-display text-3xl text-balance text-foreground sm:text-4xl">
            Escolha o tipo de site que o seu negócio precisa
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Não sabe qual é o ideal? Me chame no WhatsApp e eu te ajudo a
            decidir em cinco minutos de conversa.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  {s.icon}
                </svg>
              </span>

              <h3 className="mt-6 font-display text-2xl text-card-foreground">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-card-foreground"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-gold"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
