"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Preciso de cartao de credito para comecar?",
    a: "Nao! O plano Starter e totalmente gratis por 15 dias. Voce pode testar todas as funcionalidades basicas sem precisar cadastrar nenhum cartao.",
  },
  {
    q: "Posso cancelar meu plano a qualquer momento?",
    a: "Sim, todos os planos podem ser cancelados a qualquer momento sem multas ou taxas adicionais. Seu acesso continua ate o fim do periodo ja pago.",
  },
  {
    q: "Como funciona a analise de preco com IA?",
    a: "Nossa IA analisa diversos fatores como tamanho da tatuagem, complexidade do design, regiao do corpo, tempo estimado e valores praticados no mercado da sua regiao para sugerir um preco justo e competitivo.",
  },
  {
    q: "A integracao com WhatsApp e automatica?",
    a: "Sim! Apos configurar a integracao, o sistema envia automaticamente confirmacoes de agendamento, lembretes 24h antes e mensagens de pos-atendimento. No plano Pro, voce pode personalizar todas as automacoes.",
  },
  {
    q: "Meus clientes conseguem agendar sozinhos?",
    a: "Sim! Voce pode compartilhar um link publico de agendamento. O cliente escolhe o horario disponivel, preenche as informacoes e o agendamento aparece automaticamente na sua agenda.",
  },
  {
    q: "O sistema funciona no celular?",
    a: "Com certeza! O Artattoo e 100% responsivo e funciona perfeitamente em smartphones, tablets e computadores. Voce pode gerenciar tudo de qualquer dispositivo.",
  },
  {
    q: "Posso migrar meus dados de outra plataforma?",
    a: "Sim, oferecemos suporte para importacao de dados de outras ferramentas. Nossa equipe pode ajudar na migracao para que voce nao perca nenhuma informacao importante.",
  },
  {
    q: "Os relatorios com IA sao confiaveis?",
    a: "Nossos relatorios sao baseados em dados reais do seu negocio. A IA identifica padroes, tendencias de faturamento, horarios mais rentaveis e sugere acoes concretas para aumentar seus resultados.",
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
            Tudo o que voce precisa saber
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
