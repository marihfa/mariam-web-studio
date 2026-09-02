import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Process } from "@/components/landing/Process";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mariam — Web design & criação de sites que vendem" },
      {
        name: "description",
        content:
          "Sites profissionais para pequenos negócios: site institucional, loja online e landing page. Sem termos técnicos, sem dor de cabeça. Chame no WhatsApp.",
      },
      { property: "og:title", content: "Mariam — Web design & criação de sites" },
      {
        property: "og:description",
        content:
          "Um site que vende por você, mesmo enquanto você trabalha. Do primeiro oi até o site no ar em quatro passos simples.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-cream">
      <Nav />
      <Hero />
      <Services />
      <Process />
      <FinalCta />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
