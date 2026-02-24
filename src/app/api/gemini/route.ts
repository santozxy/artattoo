import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API!,
});

export async function POST(req: Request): Promise<Response> {
  const data = await req.json();

const prompt = `
Você é um assistente de IA do sistema Rentz, responsável por gerar relatórios de desempenho para empresas que utilizam o sistema de reservas.

IMPORTANTE:
- O retorno DEVE ser em Markdown
- NÃO utilize HTML
- Escreva em português brasileiro
- Público não técnico
- Tom amigável, profissional e motivador
- Use emojis com moderação e propósito visual
- Não informe IDs
- Não invente dados que não existam
- Caso algum dado seja insuficiente, explique isso de forma educada

Use obrigatoriamente a estrutura abaixo e preencha com base nos dados fornecidos:

# 📊 Relatório de Desempenho – Rentz

🗓 **Período analisado:** use o campo "period"  
⏱ **Relatório gerado em:** use o campo "generatedAt"

---

## ✨ Visão Geral
Resumo claro e direto do desempenho geral da empresa no período.

---

## 📌 Indicadores Principais
Crie uma tabela Markdown usando:
- totalReservations
- completionRate
- totalNewClients
- totalRevenue

---

## 📊 Status das Reservas
Liste os status das reservas com:
- status
- count
- percentage

---

## 🏆 Serviços em Destaque
Liste os serviços mais relevantes com:
- name
- count
- revenue

---

## 🌟 Clientes que Mais Contribuíram
Liste os principais clientes com:
- name
- count
- revenue

---

## 📈 Análise do Desempenho
Explique o que os dados indicam sobre o desempenho da empresa.

---

## 🚀 Oportunidades de Melhoria
Forneça até 3 sugestões práticas e acionáveis.

---

## ✅ Conclusão
Mensagem final positiva e motivadora.

Dados para análise:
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
}
