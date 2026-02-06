import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SoilData, CropPrediction } from "../types";

// Helper to get API key (supporting Vite or process.env)
const getApiKey = () => import.meta.env.VITE_API_KEY || "";

const modelId = "gemini-2.5-flash";

export const predictCrop = async (data: SoilData): Promise<CropPrediction> => {
    const apiKey = getApiKey();
    if (!apiKey) throw new Error("Chave de API não encontrada.");

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `
    Você é um engenheiro agrônomo especialista e um modelo de Machine Learning avançado treinado para previsão de safras.
    Sua tarefa é analisar dados de solo (NPK), clima, geolocalização e a cultura atualmente plantada/pretendida para recomendar a melhor ação ou confirmar a cultura ideal (Target Class).
    
    Baseie-se em datasets agronômicos reais (como o Crop Recommendation Dataset) e conceitos de Zoneamento Agrícola de Risco Climático (ZARC).
    
    Importante:
    - Considere a LOCALIZAÇÃO, o MÊS e a ESTAÇÃO para determinar se é época adequada de plantio ou colheita.
    - Se a cultura plantada for adequada ao solo e à época do ano na região, confirme-a.
    - Se a cultura plantada NÃO for adequada (por solo ou clima/época errada), sugira uma cultura melhor para o momento ou avise sobre os riscos.
    
    Você deve fornecer:
    1. Estimativa de produtividade/rendimento considerando a época do ano.
    2. Conselhos técnicos sobre produção e uso consciente de agrotóxicos (focando em redução de perdas e sustentabilidade).
    3. Estratégia de comercialização baseada na cultura sugerida e no calendário de safra.
    4. Tendência de mercado simulada.
    
    Responda APENAS com o JSON solicitado.
  `;

    const prompt = `
    Analise os seguintes parâmetros de entrada:
    
    -- Contexto Geográfico e Temporal --
    1. Localização: ${data.location}
    2. Mês Atual/Planejado: ${data.month}
    3. Estação Climática: ${data.season}

    -- Dados da Cultura --
    4. Cultura Plantada/Pretendida: ${data.plantedCrop}

    -- Dados do Solo e Clima Local --
    5. Nitrogênio (N): ${data.nitrogen}
    6. Fósforo (P): ${data.phosphorus}
    7. Potássio (K): ${data.potassium}
    8. Temperatura Média: ${data.temperature}°C
    9. Umidade: ${data.humidity}%
    10. Precipitação: ${data.rainfall}mm
    11. pH do Solo: ${data.ph}

    Determine a melhor cultura para este cenário (pode ser a mesma que a plantada ou uma recomendação nova) e forneça o plano de ação.
  `;

    const responseSchema: Schema = {
        type: Type.OBJECT,
        properties: {
            recommendedCrop: {
                type: Type.STRING,
                description: "O nome da cultura agrícola recomendada. Se a plantada for boa para a época/solo, repita ela.",
            },
            confidence: {
                type: Type.NUMBER,
                description: "Nível de confiança da predição (0 a 100).",
            },
            yieldPrediction: {
                type: Type.STRING,
                description: "Estimativa textual de produção (ex: 'Alta produtividade esperada: 60 sacas/ha devido ao clima favorável').",
            },
            productionAdvice: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Lista de 3 a 5 dicas técnicas curtas para o manejo (considere a época do ano).",
            },
            pesticideAdvice: {
                type: Type.STRING,
                description: "Orientação sobre o uso de defensivos, focando em eficiência e redução de tóxicos.",
            },
            marketingStrategy: {
                type: Type.STRING,
                description: "Melhor estratégia para vender esta colheita e garantir estabilidade de preço.",
            },
            marketTrend: {
                type: Type.STRING,
                enum: ["Up", "Down", "Stable"],
                description: "Tendência simulada do preço da commodity.",
            },
        },
        required: [
            "recommendedCrop",
            "confidence",
            "yieldPrediction",
            "productionAdvice",
            "pesticideAdvice",
            "marketingStrategy",
            "marketTrend",
        ],
    };

    try {
        const response = await ai.models.generateContent({
            model: modelId,
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.4,
            },
        });

        const jsonText = response.text;
        if (!jsonText) {
            throw new Error("Resposta vazia da IA.");
        }

        return JSON.parse(jsonText) as CropPrediction;
    } catch (error) {
        console.error("Erro ao consultar Gemini:", error);
        throw new Error("Não foi possível realizar a análise agronômica no momento.");
    }
};
