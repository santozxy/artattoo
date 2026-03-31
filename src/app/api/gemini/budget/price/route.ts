import {
  BudgetPriceSuggestion,
  BudgetPriceSuggestionInput,
} from "@/domains/budgets/types";
import { getBodyPlacementLabel } from "@/utils/budget";
import { serviceLabel } from "@/utils/services";
import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API!,
});

const SUPPORTED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const MAX_REFERENCE_IMAGES = 4;

async function createImagePart(url: string) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return null;
    }

    const contentType =
      response.headers.get("content-type")?.split(";")[0].trim() || "";

    if (!SUPPORTED_IMAGE_TYPES.has(contentType)) {
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    return {
      inlineData: {
        mimeType: contentType,
        data: base64,
      },
    };
  } catch {
    return null;
  }
}

function parseSuggestion(raw: string): BudgetPriceSuggestion | null {
  const sanitized = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    const parsed = JSON.parse(sanitized) as BudgetPriceSuggestion;
    const suggestedPrice =
      typeof parsed.suggestedPrice === "number" &&
      Number.isFinite(parsed.suggestedPrice) &&
      parsed.suggestedPrice > 0
        ? Number(parsed.suggestedPrice.toFixed(2))
        : null;

    const reason =
      typeof parsed.reason === "string" && parsed.reason.trim().length
        ? parsed.reason.trim()
        : "Sem justificativa disponível no momento.";

    return { suggestedPrice, reason };
  } catch {
    return null;
  }
}

function applyMarketGuard(
  suggestion: BudgetPriceSuggestion,
  currentPrice: number | null,
): BudgetPriceSuggestion {
  if (
    typeof suggestion.suggestedPrice !== "number" ||
    !Number.isFinite(suggestion.suggestedPrice) ||
    suggestion.suggestedPrice <= 0 ||
    typeof currentPrice !== "number" ||
    !Number.isFinite(currentPrice) ||
    currentPrice <= 0
  ) {
    return suggestion;
  }

  const maxAnchoredPrice = Number((currentPrice * 1.35).toFixed(2));

  if (suggestion.suggestedPrice <= maxAnchoredPrice) {
    return suggestion;
  }

  return {
    suggestedPrice: maxAnchoredPrice,
    reason: `${suggestion.reason} Ajuste aplicado com base no preço atual para manter aderência ao mercado local e evitar superestimativa.`.trim(),
  };
}

export async function POST(req: Request): Promise<Response> {
  try {
    const data = await req.json();
    const budget = data?.budget as BudgetPriceSuggestionInput | undefined;

    if (!budget) {
      return new Response(
        JSON.stringify({
          error: "Payload inválido. Esperado: { budget }",
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      );
    }

    const normalizedBudget = {
      ...budget,
      serviceLabel: serviceLabel[budget.service] || "Serviço não informado",
      bodyPlacementLabel: getBodyPlacementLabel(budget.bodyPlacement),
      marketContext: {
        city: budget.marketContext?.city || "Não informado",
        state: budget.marketContext?.state || "Não informado",
        neighborhood: budget.marketContext?.neighborhood || "Não informado",
        zipCode: budget.marketContext?.zipCode || "Não informado",
        country: budget.marketContext?.country || "Brasil",
        currency: budget.marketContext?.currency || "BRL",
      },
    };

    const referenceImages = Array.isArray(budget.referenceImages)
      ? budget.referenceImages.filter((item) => typeof item === "string")
      : [];

    const limitedReferenceImages = referenceImages.slice(
      0,
      MAX_REFERENCE_IMAGES,
    );

    const imageParts = (
      await Promise.all(
        limitedReferenceImages.map((imageUrl) => createImagePart(imageUrl)),
      )
    ).filter(
      (part): part is { inlineData: { mimeType: string; data: string } } =>
        !!part,
    );

    const prompt = `
Você é a Artattoo IA, especialista em precificação de tatuagem e piercing no mercado brasileiro.

Sua tarefa:
Analisar o orçamento recebido e sugerir um preço em reais (BRL), com uma justificativa curta e objetiva.

Regras obrigatórias:
- Responda SOMENTE em JSON válido (sem markdown, sem comentários, sem texto extra).
- Nunca use intervalo de preço: retorne apenas um preço sugerido.
- Se faltar contexto para precificar, retorne suggestedPrice como null e explique em reason.
- Não invente informações além do payload.
- A análise visual das imagens de referência deve ter peso principal na precificação.
- Julgue os campos do formulário em conjunto com as imagens: serviço, tamanho, local do corpo, descrição e preferências.
- Considere o contexto de mercado brasileiro da localização enviada (cidade/estado/bairro/CEP) para calibrar o valor.
- Priorize preço justo e competitivo para o mercado local, evitando superestimativa.
- Adote viés conservador de precificação: em cenários de dúvida, prefira valores mais acessíveis.
- Se houver preço atual informado, use como âncora e só ultrapasse muito esse valor quando a complexidade visual justificar claramente.
- Como regra, tente retornar um valor final em torno de 10% a 30% abaixo da sua estimativa inicial para aumentar competitividade no fechamento. Tenha em mente que é melhor fechar um orçamento com preço mais baixo do que perder a venda por superestimar.
- Em reason, explique quais aspectos visuais e de complexidade influenciaram o preço.
- Retorne reason em português brasileiro, em tom consultivo e claro para o tatuador.

Formato de saída obrigatório:
{
  "suggestedPrice": 0,
  "reason": "texto"
}

Orçamento para análise (JSON):
${JSON.stringify(normalizedBudget)}

Contexto de imagens:
- Quantidade de URLs recebidas: ${referenceImages.length}
- Quantidade de imagens anexadas para análise visual: ${imageParts.length}
- Localização de mercado: ${normalizedBudget.marketContext.city}/${normalizedBudget.marketContext.state}
`;

    const result = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }, ...imageParts],
        },
      ],
    });

    const parsed = parseSuggestion(result.text || "");

    if (!parsed) {
      return new Response(
        JSON.stringify({
          suggestedPrice: null,
          reason:
            "Não foi possível estruturar a sugestão de preço da IA nesta tentativa. Tente novamente em instantes.",
        }),
        { headers: { "Content-Type": "application/json" } },
      );
    }

    const guardedSuggestion = applyMarketGuard(parsed, budget.currentPrice);

    return new Response(JSON.stringify(guardedSuggestion), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error generating AI budget price suggestion:", error);
    return new Response(
      JSON.stringify({
        error: "Erro ao gerar sugestão de preço com IA.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
