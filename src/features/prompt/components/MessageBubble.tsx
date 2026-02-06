import React from 'react';
import { Message, Sender } from '../../../types';
import { User, Bot, AlertCircle, ExternalLink } from 'lucide-react';

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const isUser = message.sender === Sender.User;

    return (
        <div className={`flex w-full mb-4 sm:mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[92%] sm:max-w-[85%] md:max-w-[70%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-2 sm:gap-3`}>

                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-sm ${isUser ? 'bg-stone-900 text-white' : 'bg-[#D9CDBF] text-stone-900 border border-stone-200'}`}>
                    {isUser ? <User size={16} /> : <Bot size={16} />}
                </div>

                {/* Content Bubble */}
                <div className={`flex flex-col p-4 sm:p-5 rounded-2xl shadow-sm ${isUser
                    ? 'bg-white text-stone-800 rounded-tr-none border border-stone-200'
                    : 'bg-[#F5F2EB]/80 backdrop-blur-sm text-stone-800 rounded-tl-none border border-stone-200'
                    } ${message.isError ? 'border-red-200 bg-red-50 text-red-700' : ''}`}>

                    {/* Text Content */}
                    {message.text && (
                        <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">
                            {message.text}
                        </div>
                    )}

                    {/* Image Attachment (Input or Output) */}
                    {message.attachment && (
                        <div className="mt-3">
                            <img
                                src={`data:${message.attachment.mimeType};base64,${message.attachment.data}`}
                                alt="Attachment"
                                className="max-w-full rounded-md border border-gray-200 max-h-64 object-cover"
                            />
                        </div>
                    )}

                    {/* Sources (Google Grounding) */}
                    {message.sources && message.sources.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-gray-200/60">
                            <div className="flex items-center gap-1 mb-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Fontes & Dados</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {message.sources.map((source, idx) => (
                                    <a
                                        key={idx}
                                        href={source.uri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-[11px] bg-gray-50 hover:bg-blue-50 text-blue-700 border border-gray-200 px-2 py-1 rounded transition-colors max-w-full"
                                        title={source.title}
                                    >
                                        <ExternalLink size={10} />
                                        <span className="truncate max-w-[150px]">{source.title}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {message.isError && (
                        <div className="flex items-center gap-2 mt-2 text-red-600 text-xs font-medium">
                            <AlertCircle size={14} />
                            <span>Erro ao processar mensagem.</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
