import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API!,
});

function hasSufficientData(report: {
  movements?: unknown[];
  kpis?: {
    revenue?: number;
    expenses?: number;
    appointmentsTotal?: number;
  };
}) {
  const movementsLength = Array.isArray(report.movements)
    ? report.movements.length
    : 0;

  const revenue = report.kpis?.revenue ?? 0;
  const expenses = report.kpis?.expenses ?? 0;
  const appointmentsTotal = report.kpis?.appointmentsTotal ?? 0;

  return (
    movementsLength >= 5 &&
    (revenue > 0 || expenses > 0 || appointmentsTotal >= 3)
  );
}

export async function POST(req: Request): Promise<Response> {
  try {
    const data = await req.json();

    if (!data?.report || !data?.identity) {
      return new Response(
        JSON.stringify({
          error: "Payload inválido. Esperado: { report, identity }",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    if (!hasSufficientData(data.report)) {
      return new Response(
        JSON.stringify({
          summary:
            "## Dados insuficientes\n\nNo momento não há dados suficientes para gerar um resumo inteligente confiável. Registre mais movimentações ou selecione um período com maior volume de dados.",
        }),
        { headers: { "Content-Type": "application/json" } },
      );
    }

    const prompt = `
Você é um analista sênior de negócios especializado em estúdios de tatuagem e piercing, escrevendo para o sistema Artattoo.

Objetivo:
Gerar um relatório executivo extremamente claro, prático e orientado a decisão para um público não técnico.

Regras obrigatórias de saída:
- Responda SOMENTE em Markdown.
- NÃO use HTML.
- Escreva em português brasileiro.
- NÃO invente dados, números, tendências ou causas sem base no payload.
- Se faltar dado relevante, declare explicitamente em "Dados insuficientes".
- NÃO exponha IDs técnicos.
- Seja específico, objetivo e acionável.

Estrutura obrigatória do conteúdo (nesta ordem):

# Relatório Inteligente de Desempenho

## 1. Resumo Executivo
- 3 a 5 bullets com os principais fatos do período.

## 2. Leitura dos Indicadores
- Explique faturamento, despesas, lucro, ticket médio, agendamentos, orçamentos e clientes.
- Inclua uma mini tabela em Markdown com: Indicador | Valor | Interpretação.

## 3. Tendências e Padrões
- Analise o comportamento mensal (picos, quedas e estabilidade).
- Se o período for mensal, compare com o contexto anual quando possível sem inventar.

## 4. Riscos e Oportunidades
- Liste no mínimo 2 riscos e 2 oportunidades concretas.

## 5. Plano de Ação Recomendado (30 dias)
- Forneça de 4 a 6 ações priorizadas.
- Formato: Ação | Impacto esperado | Esforço (baixo/médio/alto).

## 6. Dados Insuficientes (se houver)
- Liste brevemente o que faltou para uma análise mais precisa.

## 7. Conclusão
- Fechamento motivador, objetivo e profissional.

Dados de entrada para análise (JSON):
${JSON.stringify(data)}
`;

    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return new Response(
      JSON.stringify({
        summary: result.text,
      }),
      { headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Error generating Gemini report summary:", error);
    return new Response(
      JSON.stringify({
        error: "Erro ao gerar resumo com IA.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
