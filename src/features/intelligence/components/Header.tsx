import React from 'react';
import { Sprout, Menu, X, ArrowLeft } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
    onNavigate: (view: ViewState) => void;
    onHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onHome }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const handleNav = (view: ViewState) => {
        onNavigate(view);
        setIsMenuOpen(false);
    };

    return (
        <header className="bg-[#81C784] text-stone-900 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                <div className="flex items-center space-x-3 z-[60]">
                    <div className="bg-[#F5F2EB] p-2 rounded-xl text-[#81C784] cursor-pointer" onClick={() => handleNav(ViewState.INPUT)}>
                        <Sprout size={24} />
                    </div>
                    <div>
                        <button
                            onClick={onHome}
                            className="bg-black/10 hover:bg-black/20 text-stone-900 text-[9px] uppercase tracking-[0.2em] px-3 py-1 rounded-full transition-all mb-1 flex items-center gap-2 w-fit border border-black/5"
                        >
                            <ArrowLeft size={10} /> Voltar ao Menu
                        </button>
                        <h1
                            className="text-lg sm:text-2xl font-serif font-medium tracking-tight cursor-pointer leading-tight"
                            onClick={() => handleNav(ViewState.INPUT)}
                        >
                            AgroUnified <span className="italic">Intelligence</span>
                        </h1>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden z-[60] p-2 text-stone-900"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-6 text-sm font-medium text-stone-800">
                    <button onClick={() => handleNav(ViewState.SOIL_DETAILS)} className="hover:text-stone-600 transition-colors">Análise de Solo</button>
                    <button onClick={() => handleNav(ViewState.CROP_DETAILS)} className="hover:text-stone-600 transition-colors">Previsão de Safra</button>
                    <button onClick={() => handleNav(ViewState.MARKET_DETAILS)} className="hover:text-stone-600 transition-colors">Mercado</button>
                    <button
                        onClick={() => handleNav(ViewState.INPUT)}
                        className="bg-stone-900 hover:bg-stone-800 text-[#81C784] px-4 py-2 rounded-lg transition-colors"
                    >
                        Nova Simulação
                    </button>
                </nav>

                {/* Mobile Nav Overlay */}
                <div className={`fixed inset-0 bg-[#81C784]/95 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-8 transition-all duration-500 ease-in-out md:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
                    <button onClick={() => handleNav(ViewState.SOIL_DETAILS)} className="text-2xl font-serif text-stone-900">Análise de Solo</button>
                    <button onClick={() => handleNav(ViewState.CROP_DETAILS)} className="text-2xl font-serif text-stone-900">Previsão de Safra</button>
                    <button onClick={() => handleNav(ViewState.MARKET_DETAILS)} className="text-2xl font-serif text-stone-900">Mercado</button>
                    <button
                        onClick={() => handleNav(ViewState.INPUT)}
                        className="bg-stone-900 text-[#81C784] px-8 py-4 rounded-2xl font-serif text-xl shadow-xl"
                    >
                        Nova Simulação
                    </button>
                </div>
            </div>
        </header>
    );
};
