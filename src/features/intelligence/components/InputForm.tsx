import React from 'react';
import { SoilData } from '../../../types';
import { Droplets, Thermometer, CloudRain, FlaskConical, Sprout, MapPin, Calendar, Globe } from 'lucide-react';

interface InputFormProps {
    onSubmit: (data: SoilData) => void;
    isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = React.useState<SoilData>({
        nitrogen: 90,
        phosphorus: 42,
        potassium: 43,
        temperature: 20.8,
        humidity: 82,
        ph: 6.5,
        rainfall: 202.9,
        plantedCrop: 'Milho',
        location: '',
        month: 'Janeiro',
        season: 'Verão',
    });

    const [hemisphere, setHemisphere] = React.useState<'Sul' | 'Norte'>('Sul');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: ['nitrogen', 'phosphorus', 'potassium', 'temperature', 'humidity', 'ph', 'rainfall'].includes(name)
                ? parseFloat(value)
                : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const months = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    const seasons = ["Primavera", "Verão", "Outono", "Inverno"];

    // Automatically update season based on Month and Hemisphere
    React.useEffect(() => {
        const calculateSeason = (month: string, hemi: 'Sul' | 'Norte') => {
            const seasonsSouth: Record<string, string> = {
                "Janeiro": "Verão", "Fevereiro": "Verão", "Março": "Outono",
                "Abril": "Outono", "Maio": "Outono", "Junho": "Inverno",
                "Julho": "Inverno", "Agosto": "Inverno", "Setembro": "Primavera",
                "Outubro": "Primavera", "Novembro": "Primavera", "Dezembro": "Verão"
            };
            const seasonsNorth: Record<string, string> = {
                "Janeiro": "Inverno", "Fevereiro": "Inverno", "Março": "Primavera",
                "Abril": "Primavera", "Maio": "Primavera", "Junho": "Verão",
                "Julho": "Verão", "Agosto": "Verão", "Setembro": "Outono",
                "Outubro": "Outono", "Novembro": "Outono", "Dezembro": "Inverno"
            };
            return hemi === 'Sul' ? seasonsSouth[month] : seasonsNorth[month];
        };

        const newSeason = calculateSeason(formData.month, hemisphere);
        setFormData(prev => ({ ...prev, season: newSeason }));
    }, [formData.month, hemisphere]);

    return (
        <div className="bg-white sm:rounded-3xl shadow-xl overflow-hidden border-b sm:border border-stone-200">
            <div className="bg-[#81C784] px-4 sm:px-8 py-5 sm:py-6">
                <h2 className="text-xl sm:text-2xl font-serif text-stone-900 flex items-center tracking-tight">
                    <FlaskConical className="mr-3 text-stone-800" size={24} />
                    Análise <span className="italic ml-2 text-stone-700">Preditiva</span>
                </h2>
                <p className="text-stone-700 text-[10px] sm:text-xs uppercase tracking-[0.2em] mt-2 font-medium">Parâmetros de Solo e Clima</p>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-6">

                {/* Location & Time Section */}
                <div>
                    <h3 className="text-gray-700 font-semibold mb-3 border-l-4 border-indigo-500 pl-2">Localização e Período</h3>
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                <MapPin size={14} className="mr-1" /> Localização (Cidade/Estado)
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Ex: Rio Verde, GO"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="relative">
                                <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                    <Globe size={14} className="mr-1" /> Hemisfério
                                </label>
                                <select
                                    value={hemisphere}
                                    onChange={(e) => setHemisphere(e.target.value as 'Sul' | 'Norte')}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent bg-white"
                                >
                                    <option value="Sul">Sul (Brasil)</option>
                                    <option value="Norte">Norte (EUA/Europa)</option>
                                </select>
                            </div>
                            <div className="relative">
                                <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                    <Calendar size={14} className="mr-1" /> Mês
                                </label>
                                <select
                                    name="month"
                                    value={formData.month}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent bg-white"
                                >
                                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>
                            <div className="relative">
                                <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                    Estação (Automático)
                                </label>
                                <select
                                    name="season"
                                    value={formData.season}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent bg-gray-50 font-semibold text-gray-700"
                                >
                                    {seasons.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Crop Info Section */}
                <div>
                    <h3 className="text-gray-700 font-semibold mb-3 border-l-4 border-amber-500 pl-2">Cultura</h3>
                    <div className="relative">
                        <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                            <Sprout size={14} className="mr-1" /> Cultura Plantada / Pretendida
                        </label>
                        <input
                            type="text"
                            name="plantedCrop"
                            value={formData.plantedCrop}
                            onChange={handleChange}
                            placeholder="Ex: Milho, Soja, Café..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Nutrients Section */}
                <div>
                    <h3 className="text-gray-700 font-semibold mb-3 border-l-4 border-leaf-500 pl-2">Nutrientes (NPK)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Nitrogênio (N)</label>
                            <input
                                type="number"
                                name="nitrogen"
                                value={formData.nitrogen}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
                                required
                            />
                            <span className="absolute right-3 top-8 text-gray-400 text-xs">kg/ha</span>
                        </div>
                        <div className="relative">
                            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Fósforo (P)</label>
                            <input
                                type="number"
                                name="phosphorus"
                                value={formData.phosphorus}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
                                required
                            />
                            <span className="absolute right-3 top-8 text-gray-400 text-xs">kg/ha</span>
                        </div>
                        <div className="relative">
                            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Potássio (K)</label>
                            <input
                                type="number"
                                name="potassium"
                                value={formData.potassium}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent transition-all"
                                required
                            />
                            <span className="absolute right-3 top-8 text-gray-400 text-xs">kg/ha</span>
                        </div>
                    </div>
                </div>

                <hr className="border-gray-100" />

                {/* Climate Section */}
                <div>
                    <h3 className="text-gray-700 font-semibold mb-3 border-l-4 border-blue-500 pl-2">Clima e Solo</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                <Thermometer size={14} className="mr-1" /> Temperatura Média
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                name="temperature"
                                value={formData.temperature}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                required
                            />
                            <span className="absolute right-3 top-8 text-gray-400 text-xs">°C</span>
                        </div>

                        <div className="relative">
                            <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                <Droplets size={14} className="mr-1" /> Umidade
                            </label>
                            <input
                                type="number"
                                name="humidity"
                                value={formData.humidity}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                required
                            />
                            <span className="absolute right-3 top-8 text-gray-400 text-xs">%</span>
                        </div>

                        <div className="relative">
                            <label className="flex items-center text-xs font-medium text-gray-500 uppercase mb-1">
                                <CloudRain size={14} className="mr-1" /> Precipitação
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                name="rainfall"
                                value={formData.rainfall}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                required
                            />
                            <span className="absolute right-3 top-8 text-gray-400 text-xs">mm</span>
                        </div>

                        <div className="relative">
                            <label className="block text-xs font-medium text-gray-500 uppercase mb-1">pH do Solo</label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="14"
                                name="ph"
                                value={formData.ph}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent"
                                required
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-5 rounded-2xl font-serif text-xl shadow-xl transform transition-all hover:scale-[1.01] active:scale-[0.99]
            ${isLoading
                            ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                            : 'bg-[#81C784] text-stone-900 hover:opacity-90'
                        }`}
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processando...
                        </span>
                    ) : 'Analisar Solo e Prever Safra'}
                </button>
            </form>
        </div>
    );
};
