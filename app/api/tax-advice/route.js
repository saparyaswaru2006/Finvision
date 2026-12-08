import { GoogleGenAI } from "@google/genai";

export async function POST(req) {
  try {
    const { income, regime, annualTax, monthlyTax } = await req.json();

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `
You are a helpful assistant giving general India tax-saving suggestions.
User details:
- Annual income: ₹${income}
- Regime: ${regime}
- Estimated annual tax: ₹${annualTax}
- Estimated monthly tax: ₹${monthlyTax}

Give:
1) 5 practical tax-saving ideas (general, non-legal advice)
2) Which regime might be better in general terms
3) A short disclaimer: "This is not professional tax advice."
Keep it short and clear.
`;

    const result = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return Response.json({ advice: result.text });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: String(err?.message || err) }),
      { status: 500 }
    );
  }
}