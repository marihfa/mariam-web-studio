// Número do WhatsApp (formato internacional, só dígitos).
// Troque pelo número real: ex. "5511987654321"
export const WHATSAPP_NUMBER = "5511999999999";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT = whatsappLink(
  "Olá, Mariam! Quero um site profissional para o meu negócio. Podemos conversar?",
);
