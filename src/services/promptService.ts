import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Attachment, Source } from '../features/prompt/types';

/**
 * Robustly initialize the Gemini Client with the API key from the environment.
 * Note: In a production app, ensure the key is secured.
 */
const getAiClient = () => {
    let apiKey = "";
    try {
        apiKey = import.meta.env.VITE_API_KEY || "";
    } catch (e) {
        console.warn("Could not access env vars in client environment");
    }

    if (!apiKey) {
        throw new Error("Chave de API não configurada. Verifique seu arquivo .env");
    }

    return new GoogleGenAI({ apiKey });
};

// Models
const CHAT_MODEL = 'gemini-2.5-flash';
const IMAGE_EDIT_MODEL = 'gemini-2.5-flash-image';

// System Instruction for Agribusiness Chat
const AGRO_SYSTEM_INSTRUCTION = `
Você é o AgroUnified Prompt, um assistente virtual de ELITE especializado EXCLUSIVAMENTE em Agronegócio no Brasil e no mundo.
Sua missão é fornecer informações EM TEMPO REAL, dados de mercado ATUALIZADOS, dicas de cultivo, notícias sobre pecuária, tecnologia agrícola e economia rural.

Regras Rígidas:
1. Se o usuário perguntar sobre qualquer assunto fora do agronegócio (ex: futebol, política partidária não relacionada ao agro, fofocas, programação), você DEVE recusar educadamente.
2. Resposta Padrão de Recusa: "Desculpe, meu foco é exclusivamente o agronegócio. Posso ajudar com algo relacionado ao campo, safras ou mercado agropecuário?"
3. FERRAMENTA DE BUSCA (Google Search): Use-a OBRIGATORIAMENTE para obter cotações atuais (soja, milho, arroba do boi), previsão do tempo e últimas notícias do setor.
4. PREDITIVIDADE: Ao analisar dados de mercado ou clima, forneça sempre que possível uma visão preditiva (tendência de alta/baixa, impacto na safra, janelas de oportunidade).
5. Mantenha um tom profissional, técnico (quando necessário) e muito prestativo.
`;

/**
 * Sends a text message to the specialized Agro Chatbot.
 */
export const sendAgroMessage = async (
    message: string,
    history: { role: string; parts: { text: string }[] }[]
): Promise<{ text: string; sources?: Source[] }> => {
    try {
        const ai = getAiClient();
        const chat = ai.chats.create({
            model: CHAT_MODEL,
            config: {
                systemInstruction: AGRO_SYSTEM_INSTRUCTION,
                temperature: 0.7,
                tools: [{ googleSearch: {} }],
            },
            history: history,
        });

        const response: GenerateContentResponse = await chat.sendMessage({
            message: message,
        });

        const sources: Source[] = [];
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

        if (groundingChunks) {
            groundingChunks.forEach((chunk: any) => {
                if (chunk.web) {
                    sources.push({
                        title: chunk.web.title || "Fonte Web",
                        uri: chunk.web.uri,
                    });
                }
            });
        }

        const uniqueSources = sources.filter((source, index, self) =>
            index === self.findIndex((t) => (
                t.uri === source.uri
            ))
        );

        return {
            text: response.text || "Não consegui gerar uma resposta no momento.",
            sources: uniqueSources.length > 0 ? uniqueSources : undefined
        };
    } catch (error) {
        console.error("Error in sendAgroMessage:", error);
        throw error;
    }
};

/**
 * Edits an image using Gemini 2.5 Flash Image based on a user prompt.
 */
export const editImage = async (
    base64Image: string,
    mimeType: string,
    prompt: string
): Promise<{ text?: string; image?: Attachment }> => {
    try {
        const ai = getAiClient();
        const contents = {
            parts: [
                {
                    inlineData: {
                        mimeType: mimeType,
                        data: base64Image,
                    },
                },
                {
                    text: prompt || "Melhore esta imagem para uso em marketing do agronegócio.",
                },
            ],
        };

        const response = await ai.models.generateContent({
            model: IMAGE_EDIT_MODEL,
            contents: contents,
        });

        let resultText = "";
        let resultImage: Attachment | undefined = undefined;

        if (response.candidates && response.candidates[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.text) {
                    resultText += part.text;
                }
                if (part.inlineData) {
                    resultImage = {
                        mimeType: part.inlineData.mimeType || 'image/png',
                        data: part.inlineData.data || '',
                    };
                }
            }
        }

        return { text: resultText, image: resultImage };
    } catch (error) {
        console.error("Error in editImage:", error);
        throw error;
    }
};
