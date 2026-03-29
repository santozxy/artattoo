import { hasSufficientReportData } from "@/utils/reports";
import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API!,
});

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

    if (!hasSufficientReportData(data.report)) {
      return new Response(
        JSON.stringify({
          summary:
            "## Dados insuficientes\n\nNo momento não há dados suficientes para gerar um resumo inteligente confiável. Registre mais movimentações ou selecione um período com maior volume de dados.",
        }),
        { headers: { "Content-Type": "application/json" } },
      );
    }

    const prompt = `
  Você é a Artattoo IA, analista sênior de negócios especializada em estúdios de tatuagem e piercing.

  Objetivo:
  Gerar um relatório executivo bonito para apresentação, altamente legível e orientado a decisão para público não técnico.

  Regras obrigatórias de saída:
  - Responda SOMENTE em Markdown (sem HTML).
  - Escreva em português brasileiro.
  - NÃO invente dados, tendências, causas ou percentuais sem base no payload.
  - NÃO exponha IDs técnicos.
  - Use linguagem clara, profissional e objetiva.
  - Use tabelas Markdown bem formatadas sempre que solicitado.
  - Quando faltar dado, preencha com "Sem dados no período" ou "Não informado".
  - Sempre deixe explícito que o relatório foi gerado pela Artattoo IA.

  Diretrizes de apresentação:
  - Use títulos e subtítulos limpos.
  - Use separadores (---) entre blocos principais.
  - Use no máximo 1 emoji por título de seção.
  - Priorize leitura escaneável: bullets curtos e tabelas compactas.
  - Formate valores monetários em R$ e números com padrão pt-BR.

  Estrutura obrigatória (nesta ordem):

  # Relatório Inteligente de Desempenho
  > Gerado por **Artattoo IA**

  ## 1. Resumo Executivo
  - Traga 3 a 5 bullets com os principais destaques do período.

  ---

  ## 2. Painel de Indicadores
  Crie uma tabela Markdown com exatamente estas colunas:
  | Indicador | Valor | Leitura de negócio |

  Inclua no mínimo: faturamento, despesas, lucro, ticket médio, agendamentos totais, orçamentos e clientes novos.

  ---

  ## 3. Tendências do Período
  - Explique evolução mensal (picos, quedas e estabilidade).
  - Se o período selecionado for um mês, contextualize de forma breve com o restante do ano (sem inventar dados).

  ---

  ## 4. Movimentações e Status
  Crie uma tabela Markdown com exatamente estas colunas:
  | Tipo | Quantidade | Impacto financeiro | Observação |

  ---

  ## 5. Plano de Ação (próximos 30 dias)
  Crie uma tabela Markdown com exatamente estas colunas:
  | Prioridade | Ação recomendada | Impacto esperado | Esforço |

  Inclua de 4 a 6 ações, com prioridade Alta/Média/Baixa e esforço Baixo/Médio/Alto.

  ---

  ## 6. Riscos e Oportunidades
  ### Oportunidades
  - Liste pelo menos 2.

  ### Riscos
  - Liste pelo menos 2.

  ---

  ## 7. Conclusão
  - Encerramento objetivo com tom consultivo.
  - Última linha obrigatória: "**Análise elaborada por Artattoo IA.**"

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
