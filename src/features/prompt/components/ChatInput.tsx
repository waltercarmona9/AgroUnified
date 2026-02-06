import React, { useState, useRef, KeyboardEvent } from 'react';
import { ArrowRight, Image as ImageIcon, X } from 'lucide-react';

interface ChatInputProps {
    onSendMessage: (text: string, imageFile?: File) => void;
    disabled: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, disabled }) => {
    const [text, setText] = useState('');
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSend = () => {
        if ((!text.trim() && !selectedImage) || disabled) return;

        onSendMessage(text, selectedImage || undefined);
        setText('');
        setSelectedImage(null);

        // Reset height
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedImage(e.target.files[0]);
        }
    };

    const removeImage = () => {
        setSelectedImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    // Auto-resize textarea
    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setText(e.target.value);
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
        }
    };

    return (
        <div className="bg-white p-4 border-t border-gray-200 relative">
            {/* Image Preview above input */}
            {selectedImage && (
                <div className="absolute bottom-full left-0 m-4 mb-2 p-2 bg-white shadow-lg rounded-lg border border-gray-200 flex items-center gap-3 animate-fade-in-up">
                    <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden relative">
                        <img
                            src={URL.createObjectURL(selectedImage)}
                            alt="Preview"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-medium text-gray-700 truncate max-w-[150px]">{selectedImage.name}</span>
                        <span className="text-[10px] text-blue-600 font-semibold">Modo Edição de Imagem Ativo</span>
                    </div>
                    <button onClick={removeImage} className="p-1 hover:bg-gray-100 rounded-full text-gray-500">
                        <X size={16} />
                    </button>
                </div>
            )}

            <div className="max-w-3xl mx-auto flex items-end gap-2 border border-gray-300 bg-white p-2 rounded-lg focus-within:ring-2 focus-within:ring-agro-accent transition-shadow">
                {/* File Upload Button */}
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className={`p-2 rounded-full transition-colors mb-1 ${selectedImage ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                    title="Adicionar imagem para edição"
                    disabled={disabled}
                >
                    <ImageIcon size={20} />
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleFileSelect}
                />

                {/* Text Input */}
                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={handleInput}
                    onKeyDown={handleKeyDown}
                    placeholder={selectedImage ? "Descreva como editar esta imagem..." : "Pergunte qualquer coisa sobre o agro..."}
                    className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-2 px-1 max-h-32 text-gray-700 placeholder-gray-400 text-sm md:text-base"
                    rows={1}
                    disabled={disabled}
                />

                {/* Send Button */}
                <button
                    onClick={handleSend}
                    disabled={disabled || (!text.trim() && !selectedImage)}
                    className={`p-3 rounded-lg transition-all mb-0.5 ${disabled || (!text.trim() && !selectedImage)
                        ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                        : 'bg-stone-900 hover:bg-stone-800 text-white shadow-xl'
                        }`}
                >
                    <ArrowRight size={20} />
                </button>
            </div>

            <div className="text-center mt-3">
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.3em] mb-2 leading-tight">
                    Powered by AgroUnified Engine
                </p>
                <p className="text-[11px] text-stone-500 font-serif tracking-wide leading-tight">
                    © 2026 AgroUnified Intelligence. Inovação no campo.
                </p>
            </div>
        </div>
    );
};
