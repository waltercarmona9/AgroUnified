import { useState, Component, ErrorInfo, ReactNode, Suspense, lazy } from 'react';
import { ShoppingBag, ArrowRight, BarChart, MessageSquare } from 'lucide-react';

// Lazy load features to isolate potential module-level crashes
const AgrobusinessFeature = lazy(() => import('./features/agrobusiness'));
const IntelligenceFeature = lazy(() => import('./features/intelligence'));
const PromptFeature = lazy(() => import('./features/prompt'));

// Simple Error Boundary to catch rendering errors
class ErrorBoundary extends Component<{ children: ReactNode, name: string }, { hasError: boolean, error: Error | null }> {
    constructor(props: { children: ReactNode, name: string }) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error(`ErrorBoundary caught an error in ${this.props.name}:`, error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="p-10 text-red-600 bg-red-50 border border-red-200 rounded-xl m-4">
                    <h2 className="text-xl font-bold">Erro no Componente: {this.props.name}</h2>
                    <p className="mt-2 text-sm font-mono">{this.state.error?.message}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                        Recarregar Aplicação
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

const LoadingFallback = () => (
    <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <div className="text-center">
            <div className="w-12 h-12 border-4 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-stone-600 font-medium">Carregando módulo...</p>
        </div>
    </div>
);

type Module = 'home' | 'agrobusiness' | 'intelligence' | 'prompt';

function App() {
    const [currentModule, setCurrentModule] = useState<Module>('home');

    console.log("App mounted/rendered. currentModule:", currentModule);

    if (currentModule === 'agrobusiness') {
        return (
            <ErrorBoundary name="AgrobusinessFeature">
                <Suspense fallback={<LoadingFallback />}>
                    <AgrobusinessFeature onHome={() => setCurrentModule('home')} />
                </Suspense>
            </ErrorBoundary>
        );
    }

    if (currentModule === 'intelligence') {
        return (
            <ErrorBoundary name="IntelligenceFeature">
                <Suspense fallback={<LoadingFallback />}>
                    <IntelligenceFeature onHome={() => setCurrentModule('home')} />
                </Suspense>
            </ErrorBoundary>
        );
    }

    if (currentModule === 'prompt') {
        return (
            <ErrorBoundary name="PromptFeature">
                <Suspense fallback={<LoadingFallback />}>
                    <PromptFeature onHome={() => setCurrentModule('home')} />
                </Suspense>
            </ErrorBoundary>
        );
    }

    return (
        <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-4 sm:p-6 md:p-10 font-sans">
            <div className="max-w-7xl w-full text-center space-y-8 md:space-y-16 py-10 md:py-20">
                <div className="space-y-4 px-4">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-stone-900 tracking-tight">AgroUnified</h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
                        A plataforma integrada para o agronegócio moderno. Inteligência preditiva, mercado e assistência virtual.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-2">
                    {/* AgroUnified Store Card */}
                    <button
                        onClick={() => setCurrentModule('agrobusiness')}
                        className="group bg-[#F5F2EB] p-6 md:p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 text-left flex flex-col h-full border border-stone-200 relative overflow-hidden"
                    >
                        <div className="bg-[#1B4D58] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-[#F5F2EB] group-hover:scale-110 transition-transform shadow-lg">
                            <ShoppingBag size={28} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif text-[#2C2A26] mb-4">AgroUnified Store</h3>
                        <p className="text-stone-600 text-base md:text-lg mb-10 flex-grow leading-relaxed">
                            Gestão de insumos, sementes e tecnologia para sua produtividade.
                        </p>
                        <div className="flex items-center text-[#2C2A26] font-semibold group-hover:gap-2 transition-all text-lg">
                            Acessar <ArrowRight size={20} className="ml-2" />
                        </div>
                    </button>

                    {/* AgroUnified Intelligence Card */}
                    <button
                        onClick={() => setCurrentModule('intelligence')}
                        className="group bg-white p-6 md:p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 text-left flex flex-col h-full border border-stone-200 relative overflow-hidden"
                    >
                        <div className="bg-[#81C784] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-stone-900 group-hover:scale-110 transition-transform shadow-lg">
                            <BarChart size={28} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif text-[#2C2A26] mb-4">AgroUnified Intelligence</h3>
                        <p className="text-stone-600 text-base md:text-lg mb-10 flex-grow leading-relaxed">
                            Análise de solo e previsão de safras baseada em Machine Learning.
                        </p>
                        <div className="flex items-center text-[#2C2A26] font-semibold group-hover:gap-2 transition-all text-lg">
                            Analisar <ArrowRight size={20} className="ml-2" />
                        </div>
                    </button>

                    {/* AgroUnified Prompt Card */}
                    <button
                        onClick={() => setCurrentModule('prompt')}
                        className="group bg-stone-900 p-6 md:p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 text-left flex flex-col h-full border border-stone-800 relative overflow-hidden sm:col-span-2 lg:col-span-1"
                    >
                        <div className="bg-[#D9CDBF] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-stone-900 group-hover:scale-110 transition-transform shadow-lg">
                            <MessageSquare size={28} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif text-[#D9CDBF] mb-4">AgroUnified Prompt</h3>
                        <p className="text-stone-400 text-base md:text-lg mb-10 flex-grow leading-relaxed">
                            Assistente virtual especializado em cotações e suporte técnico rural.
                        </p>
                        <div className="flex items-center text-[#D9CDBF] font-semibold group-hover:gap-2 transition-all text-lg">
                            Conversar <ArrowRight size={20} className="ml-2" />
                        </div>
                    </button>
                </div>

                <div className="text-center">
                    <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.3em] mb-4">
                        Powered by AgroUnified Engine
                    </p>
                    <p className="text-sm text-stone-600 font-serif tracking-wide px-4">
                        © {new Date().getFullYear()} AgroUnified Intelligence. Inovação no campo.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default App;
