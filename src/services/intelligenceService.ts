import { GoogleGenAI } from "@google/genai";
import { SoilData, CropPrediction } from "../features/intelligence/types";

export const predictCrop = async (data: SoilData): Promise<CropPrediction> => {
    let apiKey = "";
    try {
        apiKey = import.meta.env.VITE_API_KEY || "";
    } catch (e) {
        console.warn("Could not access env vars");
    }

    if (!apiKey) {
        throw new Error("Chave de API não configurada.");
    }

    const ai = new GoogleGenAI({ apiKey });
    const modelId = "gemini-2.5-flash";

    const systemInstruction = `
    Você é um engenheiro agrônomo especialista. Analise os dados de solo e clima para recomendar a melhor cultura.
    Responda APENAS com o JSON solicitado.
    `;

    const prompt = `
    Analise:
    Localização: ${data.location}, Mês: ${data.month}, Estação: ${data.season}
    Cultura: ${data.plantedCrop}, Solo: N=${data.nitrogen}, P=${data.phosphorus}, K=${data.potassium}
    Clima: Temp=${data.temperature}, Úmido=${data.humidity}, Chuva=${data.rainfall}, pH=${data.ph}
    `;

    // Define schema as a plain object to avoid import issues
    const responseSchema = {
        type: "object",
        properties: {
            recommendedCrop: { type: "string" },
            confidence: { type: "number" },
            yieldPrediction: { type: "string" },
            productionAdvice: { type: "array", items: { type: "string" } },
            pesticideAdvice: { type: "string" },
            marketingStrategy: { type: "string" },
            marketTrend: { type: "string", enum: ["Up", "Down", "Stable"] },
        },
        required: [
            "recommendedCrop", "confidence", "yieldPrediction", "productionAdvice",
            "pesticideAdvice", "marketingStrategy", "marketTrend"
        ],
    };

    try {
        const response = await ai.models.generateContent({
            model: modelId,
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema as any,
                temperature: 0.4,
            },
        });

        const jsonText = response.text;
        if (!jsonText) throw new Error("Resposta vazia da IA.");
        return JSON.parse(jsonText) as CropPrediction;
    } catch (error) {
        console.error("Erro ao consultar Gemini:", error);
        throw new Error("Erro na análise agronômica.");
    }
};
