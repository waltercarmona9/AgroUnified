import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ShoppingBag, X, TrendingUp, Globe, Users, Landmark } from 'lucide-react';

interface MarketPageProps {
    onBack: () => void;
}

const mockPriceData = [
    { month: 'Jan', soja: 130, milho: 60, cafe: 1000 },
    { month: 'Fev', soja: 132, milho: 62, cafe: 1050 },
    { month: 'Mar', soja: 135, milho: 58, cafe: 1100 },
    { month: 'Abr', soja: 140, milho: 55, cafe: 1150 }, // Harvest pressure on Corn
    { month: 'Mai', soja: 138, milho: 54, cafe: 1120 },
    { month: 'Jun', soja: 142, milho: 56, cafe: 1180 },
    { month: 'Jul', soja: 145, milho: 60, cafe: 1200 },
    { month: 'Ago', soja: 148, milho: 65, cafe: 1250 },
    { month: 'Set', soja: 150, milho: 68, cafe: 1300 },
    { month: 'Out', soja: 155, milho: 70, cafe: 1280 },
    { month: 'Nov', soja: 152, milho: 72, cafe: 1320 },
    { month: 'Dez', soja: 160, milho: 75, cafe: 1350 },
];

export const MarketPage: React.FC<MarketPageProps> = ({ onBack }) => {
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-scale-up flex flex-col">

                {/* Modal Header */}
                <div className="sticky top-0 bg-[#81C784] z-10 px-6 sm:px-10 py-6 sm:py-8 text-stone-900 flex items-center justify-between">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium tracking-tight flex items-center">
                        <ShoppingBag className="mr-3 sm:mr-4 text-stone-800" /> AgroUnified <span className="italic ml-1 sm:ml-2 text-stone-700">Intelligence</span>
                    </h2>
                    <button
                        onClick={onBack}
                        className="p-3 hover:bg-black/5 rounded-xl transition-all text-stone-700 hover:text-stone-900"
                        aria-label="Fechar"
                    >
                        <X size={28} />
                    </button>
                </div>

                {/* Modal Content */}
                <div className="p-4 sm:p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-green-500">
                            <p className="text-gray-500 text-sm font-bold uppercase">Soja (Saca 60kg)</p>
                            <div className="flex items-baseline space-x-2 mt-2">
                                <h3 className="text-3xl font-extrabold text-gray-900">R$ 160,00</h3>
                                <span className="text-green-600 font-bold flex items-center text-sm"><TrendingUp size={14} className="mr-1" /> +5.2%</span>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-yellow-500">
                            <p className="text-gray-500 text-sm font-bold uppercase">Milho (Saca 60kg)</p>
                            <div className="flex items-baseline space-x-2 mt-2">
                                <h3 className="text-3xl font-extrabold text-gray-900">R$ 75,00</h3>
                                <span className="text-green-600 font-bold flex items-center text-sm"><TrendingUp size={14} className="mr-1" /> +2.1%</span>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow border-l-4 border-red-800">
                            <p className="text-gray-500 text-sm font-bold uppercase">Café (Saca 60kg)</p>
                            <div className="flex items-baseline space-x-2 mt-2">
                                <h3 className="text-3xl font-extrabold text-gray-900">R$ 1.350,00</h3>
                                <span className="text-green-600 font-bold flex items-center text-sm"><TrendingUp size={14} className="mr-1" /> +8.4%</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Evolução de Preços (Últimos 12 Meses)</h3>
                        <p className="text-gray-600 mb-6">
                            Acompanhe a volatilidade do mercado para decidir o melhor momento de travar preços ou vender sua produção física.
                        </p>
                        <div className="h-[400px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={mockPriceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorSoja" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#16a34a" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorMilho" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#eab308" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#eab308" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <Tooltip contentStyle={{ borderRadius: '8px' }} />
                                    <Legend />
                                    <Area type="monotone" dataKey="soja" name="Soja (R$)" stroke="#16a34a" fillOpacity={1} fill="url(#colorSoja)" />
                                    <Area type="monotone" dataKey="milho" name="Milho (R$)" stroke="#eab308" fillOpacity={1} fill="url(#colorMilho)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Market Factors Section */}
                    <div>
                        <h3 className="text-2xl font-bold text-leaf-900 mb-6 flex items-center border-l-4 border-indigo-500 pl-3">
                            Fatores de Influência no Mercado
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Factor 1: Global Harvest */}
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-indigo-800">
                                    <Globe className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Safra Global</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    A oferta mundial é o principal driver de preços. Quebras de safra em grandes produtores (como EUA, Brasil e Argentina) devido a eventos climáticos reduzem a oferta e pressionam as cotações para cima. Inversamente, super-safras tendem a derrubar os preços.
                                </p>
                            </div>

                            {/* Factor 2: Demand */}
                            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-purple-800">
                                    <Users className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Demanda Internacional</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    O apetite de grandes importadores, especialmente a China, e o consumo interno para a produção de ração animal e biocombustíveis (etanol/biodiesel) ditam o ritmo de escoamento. O crescimento econômico global aumenta a demanda por alimentos e energia.
                                </p>
                            </div>

                            {/* Factor 3: Politics & Geopolitics */}
                            <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-amber-800">
                                    <Landmark className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Política e Geopolítica</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Além do câmbio e tarifas, <strong>viéses políticos atuais</strong> e instabilidades geopolíticas (como conflitos regionais e sanções) geram volatilidade abrupta. Decisões governamentais protecionistas ou ideológicas podem alterar cadeias de suprimento e preços, ignorando fundamentos clássicos de oferta e demanda.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
