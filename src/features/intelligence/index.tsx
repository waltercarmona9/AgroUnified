import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { Results } from './components/Results';
import { SoilAnalysisPage } from './components/SoilAnalysisPage';
import { CropPredictionPage } from './components/CropPredictionPage';
import { MarketPage } from './components/MarketPage';
import { SoilData, CropPrediction, ViewState } from './types';
import { predictCrop } from '../../services/intelligenceService';
import { Sprout, AlertTriangle } from 'lucide-react';

interface IntelligenceFeatureProps {
    onHome: () => void;
}

const IntelligenceFeature: React.FC<IntelligenceFeatureProps> = ({ onHome }) => {
    const [viewState, setViewState] = useState<ViewState>(ViewState.INPUT);
    const [prediction, setPrediction] = useState<CropPrediction | null>(null);
    const [inputData, setInputData] = useState<SoilData | null>(null);
    const [errorMsg, setErrorMsg] = useState<string>("");

    const handleFormSubmit = async (data: SoilData) => {
        setInputData(data);
        setViewState(ViewState.LOADING);
        setErrorMsg("");

        try {
            const result = await predictCrop(data);
            setPrediction(result);
            setViewState(ViewState.RESULT);
        } catch (error: any) {
            console.error(error);
            setErrorMsg(error.message || "Ocorreu um erro inesperado.");
            setViewState(ViewState.ERROR);
        }
    };

    const handleReset = () => {
        setViewState(ViewState.INPUT);
        setPrediction(null);
    };

    const handleNavigate = (view: ViewState) => {
        setViewState(view);
        // Note: We don't reset prediction here to keep the "state" of the main app when opening modals
        if (view === ViewState.INPUT) {
            setPrediction(null);
        }
    };

    const handleCloseModal = () => {
        // Return to the appropriate state based on whether we have a prediction or not
        if (prediction) {
            setViewState(ViewState.RESULT);
        } else {
            setViewState(ViewState.INPUT);
        }
    };

    // Determine the "Background" view state
    const isModalOpen = [ViewState.SOIL_DETAILS, ViewState.CROP_DETAILS, ViewState.MARKET_DETAILS].includes(viewState);

    // If a modal is open, we need to decide what to show in the background.
    // If we have a prediction, show RESULT. If not, show INPUT (or LOADING/ERROR).
    const backgroundState = isModalOpen
        ? (prediction ? ViewState.RESULT : ViewState.INPUT)
        : viewState;

    const renderBackgroundContent = () => {
        // If we are strictly in LOADING or ERROR state, show that.
        // Otherwise, show the split view (Form + Results/Placeholder)

        // Effectively, we always want the 2-column layout, but the content of the columns changes.

        return (
            <div className="flex flex-col lg:flex-row gap-8 justify-center">
                {/* Left Column: Form */}
                {/* If we have results, on mobile we might hide the form or stack it. On desktop we keep it.
            The original logic hid it on RESULT. Let's keep that logic for focus. 
        */}
                <div className={`w-full max-w-md mx-auto lg:mx-0 transition-all duration-500 ${backgroundState === ViewState.RESULT ? 'hidden lg:block lg:w-1/3 opacity-50 pointer-events-none grayscale' : 'lg:w-1/2'}`}>
                    <InputForm
                        onSubmit={handleFormSubmit}
                        isLoading={backgroundState === ViewState.LOADING}
                    />
                </div>

                {/* Right Column: Results or Placeholder or Error */}
                <div className="w-full lg:w-2/3 max-w-3xl mx-auto lg:mx-0">
                    {backgroundState === ViewState.ERROR && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-sm">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <AlertTriangle className="h-5 w-5 text-red-400" aria-hidden="true" />
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-800">Erro na Análise</h3>
                                    <div className="mt-2 text-sm text-red-700">
                                        <p>{errorMsg}</p>
                                        <button onClick={() => setViewState(ViewState.INPUT)} className="mt-2 font-bold underline">Tentar Novamente</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {backgroundState === ViewState.RESULT && prediction && inputData && (
                        <Results
                            prediction={prediction}
                            inputData={inputData}
                            onReset={handleReset}
                        />
                    )}

                    {(backgroundState === ViewState.INPUT || backgroundState === ViewState.LOADING) && (
                        <div className="hidden lg:flex h-full items-center justify-center bg-white/60 backdrop-blur-sm rounded-3xl border border-stone-200 p-12 text-center min-h-[400px] shadow-sm">
                            <div>
                                <div className="bg-[#F5F2EB] p-6 rounded-2xl inline-flex mb-6 shadow-inner">
                                    <Sprout size={48} className="text-emerald-900" />
                                </div>
                                <h3 className="text-2xl font-serif text-stone-800 tracking-tight">
                                    {backgroundState === ViewState.LOADING ? 'Processando...' : 'Aguardando Dados'}
                                </h3>
                                <p className="text-stone-500 mt-4 max-w-xs mx-auto leading-relaxed font-light">
                                    {backgroundState === ViewState.LOADING
                                        ? 'Nossa IA está analisando as melhores opções para sua safra.'
                                        : 'Preencha o formulário ao lado para gerar sua análise de safra personalizada.'}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col bg-stone-100 font-sans text-stone-900 relative">
            <Header onNavigate={handleNavigate} onHome={onHome} />

            <main className="flex-grow px-4 py-8 sm:px-6 lg:px-8 z-0">
                <div className="max-w-7xl mx-auto">

                    {/* Welcome / Hero Section */}
                    {backgroundState === ViewState.INPUT && !prediction && (
                        <div className="mb-16 text-center max-w-4xl mx-auto animate-fade-in-up">
                            <h2 className="text-4xl md:text-6xl font-serif text-stone-900 mb-6 leading-tight">
                                Produza Mais, <span className="italic">Lucre Mais.</span>
                            </h2>
                            <p className="text-xl text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
                                Utilize nossa inteligência artificial baseada em dados para determinar a cultura ideal para seu solo, reduzir o uso de agrotóxicos e vender no momento certo.
                            </p>
                        </div>
                    )}

                    {renderBackgroundContent()}

                </div>
            </main>

            <footer className="bg-[#EBE7DE] py-16 border-t border-stone-200">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.3em] mb-4">
                        Powered by AgroUnified Engine
                    </p>
                    <p className="text-sm text-stone-600 font-serif tracking-wide px-4">
                        © {new Date().getFullYear()} AgroUnified Intelligence. Inovação no campo.
                    </p>
                </div>
            </footer>

            {/* Modals */}
            {viewState === ViewState.SOIL_DETAILS && (
                <SoilAnalysisPage onBack={handleCloseModal} />
            )}
            {viewState === ViewState.CROP_DETAILS && (
                <CropPredictionPage onBack={handleCloseModal} />
            )}
            {viewState === ViewState.MARKET_DETAILS && (
                <MarketPage onBack={handleCloseModal} />
            )}

        </div>
    );
};

export default IntelligenceFeature;
