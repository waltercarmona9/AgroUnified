import React from 'react';
import { CropPrediction, SoilData } from '../../../types';
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, Minus, ShieldCheck, ShoppingBag, Sprout } from 'lucide-react';

interface ResultsProps {
    prediction: CropPrediction;
    inputData: SoilData;
    onReset: () => void;
}

export const Results: React.FC<ResultsProps> = ({ prediction, inputData, onReset }) => {

    const nutrientData = [
        { name: 'Nitrogênio', value: inputData.nitrogen, standard: 100 },
        { name: 'Fósforo', value: inputData.phosphorus, standard: 50 },
        { name: 'Potássio', value: inputData.potassium, standard: 50 },
    ];

    const renderTrendIcon = () => {
        switch (prediction.marketTrend) {
            case 'Up': return <TrendingUp className="text-green-500" />;
            case 'Down': return <TrendingDown className="text-red-500" />;
            default: return <Minus className="text-gray-500" />;
        }
    };

    const radialData = [
        {
            name: 'Confiança',
            uv: prediction.confidence,
            fill: '#16a34a',
        },
    ];

    return (
        <div className="space-y-6 animate-fade-in-up">
            {/* Main Recommendation Card */}
            <div className="bg-white rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
                <div className="p-8 md:p-10">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                        <div>
                            <p className="text-xs text-stone-500 uppercase font-bold tracking-[0.2em] mb-2">Cultura Recomendada</p>
                            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 tracking-tight">{prediction.recommendedCrop}</h2>
                        </div>
                        <div className="mt-4 md:mt-0 flex items-center bg-stone-50 rounded-2xl px-5 py-3 border border-stone-200">
                            <div className="w-16 h-16 relative mr-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="100%" barSize={6} data={radialData} startAngle={90} endAngle={-270}>
                                        <RadialBar background dataKey="uv" cornerRadius={10} />
                                    </RadialBarChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-emerald-900">
                                    {prediction.confidence}%
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] text-stone-500 uppercase tracking-wider font-bold">Confiança IA</p>
                                <p className="text-sm font-medium text-emerald-900">AgroUnified Engine</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-[#F5F2EB] p-6 rounded-2xl border border-stone-200 shadow-sm">
                            <h3 className="font-serif text-xl text-stone-800 mb-3 flex items-center">
                                <Sprout className="mr-3 text-emerald-800" size={22} /> Previsão de Safra
                            </h3>
                            <p className="text-stone-600 text-sm md:text-base leading-relaxed font-light">
                                {prediction.yieldPrediction}
                            </p>
                        </div>
                        <div className="bg-stone-900 p-6 rounded-2xl border border-stone-800 shadow-sm text-stone-100">
                            <h3 className="font-serif text-xl text-[#F5F2EB] mb-3 flex items-center">
                                <ShoppingBag className="mr-3 text-[#D9CDBF]" size={22} /> Mercado & Tendência
                            </h3>
                            <div className="flex items-start justify-between">
                                <p className="text-stone-400 text-sm md:text-base leading-relaxed flex-1 mr-4 font-light">
                                    {prediction.marketingStrategy}
                                </p>
                                <div className="bg-stone-800 p-3 rounded-xl border border-stone-700 flex flex-col items-center justify-center min-w-[70px]">
                                    <span className="text-[10px] text-stone-500 uppercase tracking-tighter mb-1 select-none">Trend</span>
                                    {renderTrendIcon()}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed Advice Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Technical Advice */}
                <div className="bg-white rounded-3xl shadow-lg p-8 border border-stone-100 flex flex-col">
                    <h3 className="text-xl font-serif text-stone-900 mb-6">Manejo de Precisão</h3>
                    <ul className="space-y-4 flex-1">
                        {prediction.productionAdvice.map((advice, idx) => (
                            <li key={idx} className="flex items-start group">
                                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-stone-100 text-stone-900 flex items-center justify-center text-xs font-bold mr-4 mt-0.5 group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                                    {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="text-stone-600 text-sm leading-relaxed">{advice}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Pesticide & Input Viz */}
                <div className="bg-white rounded-3xl shadow-lg p-8 border border-stone-100 flex flex-col">
                    <div className="mb-8">
                        <h3 className="text-xl font-serif text-stone-900 mb-4 flex items-center">
                            <ShieldCheck className="text-emerald-700 mr-2" size={24} />
                            Análise de Impacto
                        </h3>
                        <p className="text-sm text-stone-600 bg-stone-50 p-4 rounded-2xl border border-stone-100 leading-relaxed italic">
                            {prediction.pesticideAdvice}
                        </p>
                    </div>

                    <div className="flex-1 min-h-[200px]">
                        <p className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em] mb-4">Balanço de Nutrientes (Status Atual)</p>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={nutrientData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 10, fill: '#78716c' }} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="value" fill="#064e3b" radius={[0, 6, 6, 0]} barSize={16} name="Nível Atual" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            <button
                onClick={onReset}
                className="w-full py-4 bg-stone-900 text-white font-serif text-lg rounded-2xl hover:bg-stone-800 transition-all duration-300 shadow-xl shadow-stone-200"
            >
                Iniciar Nova Simulação AgroUnified
            </button>
        </div>
    );
};
