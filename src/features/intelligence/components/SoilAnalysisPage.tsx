import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FlaskConical, X, Calendar, FileText } from 'lucide-react';

interface SoilAnalysisPageProps {
    onBack: () => void;
}

const mockHistoryData = [
    { month: 'Jan', nitrogen: 85, phosphorus: 40, potassium: 45 },
    { month: 'Fev', nitrogen: 82, phosphorus: 38, potassium: 42 },
    { month: 'Mar', nitrogen: 70, phosphorus: 35, potassium: 40 },
    { month: 'Abr', nitrogen: 65, phosphorus: 32, potassium: 38 },
    { month: 'Mai', nitrogen: 95, phosphorus: 45, potassium: 50 }, // Fertilization
    { month: 'Jun', nitrogen: 90, phosphorus: 44, potassium: 48 },
    { month: 'Jul', nitrogen: 88, phosphorus: 42, potassium: 46 },
    { month: 'Ago', nitrogen: 85, phosphorus: 41, potassium: 45 },
    { month: 'Set', nitrogen: 100, phosphorus: 48, potassium: 55 }, // Pre-planting
    { month: 'Out', nitrogen: 95, phosphorus: 46, potassium: 52 },
    { month: 'Nov', nitrogen: 80, phosphorus: 40, potassium: 48 },
    { month: 'Dez', nitrogen: 75, phosphorus: 38, potassium: 45 },
];

export const SoilAnalysisPage: React.FC<SoilAnalysisPageProps> = ({ onBack }) => {

    const getStatus = (n: number, p: number, k: number) => {
        if (n < 75 || p < 35 || k < 40) return { label: 'Deficiente', color: 'bg-red-100 text-red-800' };
        if (n > 95 || p > 48 || k > 52) return { label: 'Alto', color: 'bg-blue-100 text-blue-800' };
        return { label: 'Adequado', color: 'bg-green-100 text-green-800' };
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-scale-up flex flex-col">

                {/* Modal Header */}
                <div className="sticky top-0 bg-[#81C784] z-10 px-6 sm:px-10 py-6 sm:py-8 text-stone-900 flex items-center justify-between">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium tracking-tight flex items-center">
                        <FlaskConical className="mr-3 sm:mr-4 text-stone-800" /> AgroUnified <span className="italic ml-1 sm:ml-2">Intelligence</span>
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
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Evolução de Nutrientes (NPK) - 12 Meses</h3>
                        <p className="text-gray-600 mb-6">
                            Monitoramento dos níveis de macronutrientes no solo ao longo do ano agrícola. Picos indicam períodos de adubação e quedas indicam consumo pela cultura.
                        </p>
                        <div className="h-[400px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={mockHistoryData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis label={{ value: 'kg/ha', angle: -90, position: 'insideLeft' }} />
                                    <Tooltip contentStyle={{ borderRadius: '8px' }} />
                                    <Legend />
                                    <Line type="monotone" dataKey="nitrogen" name="Nitrogênio (N)" stroke="#16a34a" strokeWidth={2} activeDot={{ r: 8 }} />
                                    <Line type="monotone" dataKey="phosphorus" name="Fósforo (P)" stroke="#ea580c" strokeWidth={2} />
                                    <Line type="monotone" dataKey="potassium" name="Potássio (K)" stroke="#2563eb" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                            <h4 className="font-bold text-green-800 mb-2">Importância do Nitrogênio</h4>
                            <p className="text-sm text-gray-700">
                                Essencial para o crescimento vegetativo. Baixos níveis resultam em folhas amareladas e crescimento atrofiado. Monitore mensalmente.
                            </p>
                        </div>
                        <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                            <h4 className="font-bold text-orange-800 mb-2">Ciclo do Fósforo</h4>
                            <p className="text-sm text-gray-700">
                                Vital para o desenvolvimento das raízes e maturação. Menos móvel no solo, exigindo aplicação localizada.
                            </p>
                        </div>
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                            <h4 className="font-bold text-blue-800 mb-2">Potássio e Qualidade</h4>
                            <p className="text-sm text-gray-700">
                                Melhora a resistência a doenças e a qualidade dos frutos/grãos. Níveis devem ser mantidos estáveis.
                            </p>
                        </div>
                    </div>

                    {/* History Table Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center">
                            <FileText className="text-gray-500 mr-2" size={20} />
                            <h3 className="text-lg font-bold text-gray-800">Registro de Análises Anteriores</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                                        <th className="px-6 py-3 font-semibold border-b border-gray-200">Mês Referência</th>
                                        <th className="px-6 py-3 font-semibold border-b border-gray-200">Nitrogênio (N)</th>
                                        <th className="px-6 py-3 font-semibold border-b border-gray-200">Fósforo (P)</th>
                                        <th className="px-6 py-3 font-semibold border-b border-gray-200">Potássio (K)</th>
                                        <th className="px-6 py-3 font-semibold border-b border-gray-200">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-700">
                                    {mockHistoryData.map((row, index) => {
                                        const status = getStatus(row.nitrogen, row.phosphorus, row.potassium);
                                        return (
                                            <tr key={index} className="hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0">
                                                <td className="px-6 py-4 flex items-center font-medium">
                                                    <Calendar size={16} className="mr-2 text-gray-400" />
                                                    {row.month}
                                                </td>
                                                <td className="px-6 py-4">{row.nitrogen} kg/ha</td>
                                                <td className="px-6 py-4">{row.phosphorus} kg/ha</td>
                                                <td className="px-6 py-4">{row.potassium} kg/ha</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.color}`}>
                                                        {status.label}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};
