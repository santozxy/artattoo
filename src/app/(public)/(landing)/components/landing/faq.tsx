"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Preciso de cartão de crédito para começar?",
    a: "Não! O plano Starter é totalmente grátis por 15 dias. Você pode testar todas as funcionalidades básicas sem precisar cadastrar nenhum cartão.",
  },
  {
    q: "Posso cancelar meu plano a qualquer momento?",
    a: "Sim, todos os planos podem ser cancelados a qualquer momento sem multas ou taxas adicionais. Seu acesso continua até o fim do período já pago.",
  },
  {
    q: "Como funciona a análise de preço com IA?",
    a: "Nossa IA analisa diversos fatores como tamanho da tatuagem, complexidade do design, região do corpo, tempo estimado e valores praticados no mercado da sua região para sugerir um preço justo e competitivo.",
  },
  {
    q: "A integração com WhatsApp é automática?",
    a: "Sim! Após configurar a integração, o sistema envia automaticamente confirmações de agendamento, lembretes 24h antes e mensagens de pós-atendimento. No plano Pro, você pode personalizar todas as automações.",
  },
  {
    q: "Meus clientes conseguem agendar sozinhos?",
    a: "Sim! Você pode compartilhar um link público de agendamento. O cliente escolhe o horário disponível, preenche as informações e o agendamento aparece automaticamente na sua agenda.",
  },
  {
    q: "O sistema funciona no celular?",
    a: "Com certeza! O Artattoo é 100% responsivo e funciona perfeitamente em smartphones, tablets e computadores. Você pode gerenciar tudo de qualquer dispositivo.",
  },
  {
    q: "Posso migrar meus dados de outra plataforma?",
    a: "Sim, oferecemos suporte para importação de dados de outras ferramentas. Nossa equipe pode ajudar na migração para que você não perca nenhuma informação importante.",
  },
  {
    q: "Os relatórios com IA são confiáveis?",
    a: "Nossos relatórios são baseados em dados reais do seu negócio. A IA identifica padrões, tendências de faturamento, horários mais rentáveis e sugere ações concretas para aumentar seus resultados.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="py-24 md:py-32 border-y border-border/30 bg-secondary/20"
    >
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <div className="text-center">
          <p className="text-sm font-medium tracking-wider text-primary uppercase">
            Perguntas Frequentes
          </p>
          <h2 className="mt-4 text-balance font-(family-name:--font-unbounded) text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Tudo o que você precisa saber
          </h2>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border-border/50"
            >
              <AccordionTrigger className="text-left text-sm font-medium text-foreground transition-colors hover:text-primary hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
