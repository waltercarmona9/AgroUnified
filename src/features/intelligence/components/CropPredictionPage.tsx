import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Sprout, X, RefreshCw, Leaf, ShieldCheck, Layers } from 'lucide-react';

interface CropPredictionPageProps {
    onBack: () => void;
}

const mockPredictionData = [
    { year: '2025', milho: 158, soja: 70, trigo: 50 },
    { year: '2026', milho: 162, soja: 72, trigo: 52 },
    { year: '2027', milho: 155, soja: 68, trigo: 48 }, // Variação climática prevista (ex: La Niña)
    { year: '2028', milho: 168, soja: 75, trigo: 54 },
    { year: '2029', milho: 172, soja: 78, trigo: 56 },
];

export const CropPredictionPage: React.FC<CropPredictionPageProps> = ({ onBack }) => {
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-scale-up flex flex-col">

                {/* Modal Header */}
                <div className="sticky top-0 bg-[#81C784] z-10 px-6 sm:px-10 py-6 sm:py-8 text-stone-900 flex items-center justify-between">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium tracking-tight flex items-center">
                        <Sprout className="mr-3 sm:mr-4 text-stone-800" /> AgroUnified <span className="italic ml-1 sm:ml-2">Intelligence</span>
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
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Projeção de Produtividade (Próximos 5 Anos)</h3>
                        <p className="text-gray-600 mb-6">
                            Estimativa de rendimento (sacas/ha) para as culturas predominantes na região.
                            O modelo considera tendências climáticas de longo prazo e avanços tecnológicos esperados.
                        </p>
                        <div className="h-[400px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={mockPredictionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="year" />
                                    <YAxis label={{ value: 'Sacas/ha', angle: -90, position: 'insideLeft' }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                        cursor={{ fill: '#f0fdf4' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="milho" name="Milho" fill="#eab308" radius={[4, 4, 0, 0]} animationDuration={1500} />
                                    <Bar dataKey="soja" name="Soja" fill="#16a34a" radius={[4, 4, 0, 0]} animationDuration={1500} />
                                    <Bar dataKey="trigo" name="Trigo" fill="#d97706" radius={[4, 4, 0, 0]} animationDuration={1500} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Metodologia de Previsão</h3>
                        <div className="prose text-gray-600 max-w-none">
                            <p className="mb-4">
                                Nossa inteligência artificial cruza dados históricos de produtividade com as condições atuais do seu solo (NPK, pH) e as previsões climáticas de longo prazo.
                            </p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>Machine Learning:</strong> Algoritmos treinados em datasets de agronomia detectam padrões complexos entre nutrientes e rendimento.</li>
                                <li><strong>ZARC:</strong> Respeitamos o Zoneamento Agrícola de Risco Climático para sugerir janelas de plantio seguras.</li>
                                <li><strong>Monitoramento Contínuo:</strong> O modelo se ajusta conforme novos dados de clima são inseridos durante a safra.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Sustainable Practices Section */}
                    <div className="pt-4">
                        <h3 className="text-2xl font-bold text-leaf-900 mb-6 flex items-center border-l-4 border-leaf-500 pl-3">
                            Práticas Sustentáveis Recomendadas
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Card 1: Rotação */}
                            <div className="bg-green-50 p-6 rounded-xl border border-green-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-green-800">
                                    <RefreshCw className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Rotação de Culturas</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Alterne espécies (ex: Soja no verão, Milho ou Trigo no inverno) para quebrar ciclos de pragas, doenças e plantas daninhas. A rotação também diversifica o sistema radicular, melhorando a estrutura física do solo e a ciclagem de nutrientes.
                                </p>
                            </div>

                            {/* Card 2: Bioinsumos */}
                            <div className="bg-teal-50 p-6 rounded-xl border border-teal-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-teal-800">
                                    <Leaf className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Uso de Bioinsumos</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Priorize o uso de agentes biológicos (como <i>Trichoderma</i> ou <i>Bacillus</i>) para controle de pragas e inoculantes para fixação biológica de nitrogênio. Isso reduz a dependência de fertilizantes sintéticos e preserva a microvida do solo.
                                </p>
                            </div>

                            {/* Card 3: Plantio Direto */}
                            <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-amber-800">
                                    <Layers className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Plantio Direto na Palha</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Mantenha o solo sempre coberto com palhada. Essa prática protege contra erosão hídrica e eólica, reduz a temperatura do solo, mantém a umidade por mais tempo e aumenta o teor de matéria orgânica a longo prazo.
                                </p>
                            </div>

                            {/* Card 4: MIP */}
                            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center mb-3 text-blue-800">
                                    <ShieldCheck className="mr-3" size={24} />
                                    <h4 className="font-bold text-lg">Manejo Integrado (MIP)</h4>
                                </div>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Adote o monitoramento constante da lavoura. Aplique defensivos apenas quando a população de pragas atingir o nível de dano econômico, preservando os inimigos naturais e reduzindo custos e impacto ambiental.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
