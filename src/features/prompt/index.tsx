import React, { useState, useEffect, useRef } from 'react';
import { Message, Sender, Attachment, Source } from './types';
import { sendAgroMessage, editImage } from '../../services/promptService';
import { MessageBubble } from './components/MessageBubble';
import { ChatInput } from './components/ChatInput';
import { Sprout, Leaf, ArrowLeft } from 'lucide-react';

// Helper to convert File to Base64
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            // Remove Data URL prefix (e.g., "data:image/jpeg;base64,")
            const base64 = result.split(',')[1];
            resolve(base64);
        };
        reader.onerror = error => reject(error);
    });
};

interface PromptFeatureProps {
    onHome: () => void;
}

const PromptFeature: React.FC<PromptFeatureProps> = ({ onHome }) => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            text: 'Bem-vindo à AgroUnified Prompt. Estou aqui para ajudar você com informações atualizadas e preditivas sobre o Agronegócio ou editar imagens rurais. Como posso ajudar hoje?',
            sender: Sender.Bot,
            timestamp: new Date(),
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (text: string, imageFile?: File) => {
        const newMessageId = Date.now().toString();
        let userAttachment: Attachment | undefined = undefined;
        let base64ImageStr = '';

        setIsLoading(true);

        try {
            // 1. Handle Image Upload Preparation
            if (imageFile) {
                base64ImageStr = await fileToBase64(imageFile);
                userAttachment = {
                    mimeType: imageFile.type,
                    data: base64ImageStr,
                };
            }

            // 2. Add User Message to State
            const userMessage: Message = {
                id: newMessageId,
                text: text,
                sender: Sender.User,
                timestamp: new Date(),
                attachment: userAttachment,
            };
            setMessages(prev => [...prev, userMessage]);

            // 3. Determine Mode: Image Edit vs Text Chat
            let botResponseText = '';
            let botResponseImage: Attachment | undefined = undefined;
            let botResponseSources: Source[] | undefined = undefined;

            if (imageFile) {
                // --- IMAGE EDIT MODE (Gemini 2.5 Flash Image) ---
                // Note: Edit Image does not use Search Grounding in this implementation
                const result = await editImage(base64ImageStr, imageFile.type, text);
                botResponseText = result.text || "Aqui está a imagem processada.";
                botResponseImage = result.image;
            } else {
                // --- AGRO CHAT MODE (Gemini 2.5 Flash with Search Grounding) ---
                // Construct history for context
                const history = messages
                    .filter(m => !m.attachment) // Filter out image messages for text-only history to save tokens/confusion
                    .map(m => ({
                        role: m.sender === Sender.User ? 'user' : 'model',
                        parts: [{ text: m.text }],
                    }));

                // Updated service call returns object with text and sources
                const response = await sendAgroMessage(text, history);
                botResponseText = response.text;
                botResponseSources = response.sources;
            }

            // 4. Add Bot Response
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: botResponseText,
                sender: Sender.Bot,
                timestamp: new Date(),
                attachment: botResponseImage,
                sources: botResponseSources,
            };

            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error("App Error:", error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: "Desculpe, ocorreu um erro ao processar sua solicitação. Tente novamente.",
                sender: Sender.Bot,
                timestamp: new Date(),
                isError: true,
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-stone-100">
            {/* Header */}
            <header className="flex items-center justify-between px-8 py-5 bg-stone-900 text-[#F5F2EB] shadow-md sticky top-0 z-10 transition-all">
                <div className="flex items-center gap-4">
                    <div className="bg-[#F5F2EB] p-2.5 rounded-xl text-stone-900">
                        <Leaf size={24} />
                    </div>
                    <div>
                        <button
                            onClick={onHome}
                            className="bg-white/10 hover:bg-white/20 text-[#F5F2EB] text-[9px] uppercase tracking-[0.2em] px-3 py-1 rounded-full transition-all mb-1.5 flex items-center gap-2 w-fit border border-white/10"
                        >
                            <ArrowLeft size={10} /> Voltar ao Menu
                        </button>
                        <h1 className="text-xl sm:text-2xl font-serif font-medium tracking-tight leading-tight">AgroUnified <span className="italic text-stone-400">Prompt</span></h1>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-3 text-xs text-stone-400 font-medium uppercase tracking-widest">
                    <Sprout size={16} className="text-emerald-500" />
                    <span>Dados de Mercado em Tempo Real</span>
                </div>
            </header>

            {/* Chat Area */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
                <div className="max-w-4xl mx-auto">
                    {messages.map((msg) => (
                        <MessageBubble key={msg.id} message={msg} />
                    ))}

                    {/* Welcome Overlay if only one message */}
                    {messages.length === 1 && (
                        <div className="text-center py-20 animate-fade-in-up">
                            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6 px-4">
                                Como podemos ajudar sua <span className="italic">produtividade</span> hoje?
                            </h2>
                            <p className="text-stone-500 max-w-xl mx-auto font-light leading-relaxed px-6">
                                O **AgroUnified Prompt** oferece assistência técnica, cotações em tempo real e edição inteligente de imagens rurais.
                            </p>
                        </div>
                    )}

                    {isLoading && (
                        <div className="flex justify-start mb-6 w-full">
                            <div className="flex items-center gap-3 bg-white p-5 rounded-2xl rounded-tl-none border border-stone-100 shadow-sm">
                                <div className="flex space-x-1.5">
                                    <div className="w-2.5 h-2.5 bg-stone-900 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                                    <div className="w-2.5 h-2.5 bg-stone-900 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2.5 h-2.5 bg-stone-900 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                                <span className="text-xs text-stone-400 font-serif italic ml-2">AgroUnified is thinking...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </main>

            {/* Input Area */}
            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
    );
};

export default PromptFeature;
