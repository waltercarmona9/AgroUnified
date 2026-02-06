import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="bg-[#EBE7DE]">

            {/* Introduction / Story */}
            <div className="py-16 md:py-24 px-4 sm:px-8 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-12 md:gap-32">
                <div className="md:w-1/3">
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-[#2C2A26] leading-tight">
                        Nascido da terra, <br className="hidden sm:block" /> cultivado com inteligência.
                    </h2>
                </div>
                <div className="md:w-2/3 max-w-2xl">
                    <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
                        A AgroUnified Store foi fundada com uma missão clara: levar a tecnologia mais avançada para o coração da produção agrícola, respeitando os ciclos da natureza.
                    </p>
                    <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
                        Em um mundo que exige produtividade sustentável, selecionamos os melhores insumos e desenvolvemos soluções tecnológicas que aumentam a rentabilidade do produtor sem comprometer o futuro do solo.
                    </p>
                    <img
                        src="https://images.unsplash.com/photo-1523348830342-dce1febd2ca3?auto=format&fit=crop&q=80&w=1200"
                        alt="Trabalho no campo"
                        className="w-full h-[250px] sm:h-[400px] object-cover grayscale contrast-[1.1] brightness-105 mt-8 sm:mt-12"
                    />
                    <p className="text-sm font-medium uppercase tracking-widest text-[#A8A29E] mt-4">
                        Centro de Distribuição AgroUnified Store
                    </p>
                </div>
            </div>

            {/* Philosophy Blocks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
                <div className="order-2 lg:order-1 relative h-[500px] lg:h-auto overflow-hidden group">
                    <img
                        src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=1200"
                        alt="Sementes e Vegetais"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                    />
                </div>
                <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#D6D1C7]">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5D5A53] mb-6">Qualidade</span>
                    <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#2C2A26] leading-tight">
                        Insumos de <br /> alto desempenho.
                    </h3>
                    <p className="text-lg text-[#5D5A53] font-light leading-relaxed mb-12 max-w-md">
                        Trabalhamos apenas com sementes certificadas e fertilizantes de liberação controlada que garantem uma lavoura uniforme e saudável desde a germinação até a colheita.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
                <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#2C2A26] text-[#F5F2EB]">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-6">Tecnologia</span>
                    <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#F5F2EB] leading-tight">
                        Gestão de precisão.
                    </h3>
                    <p className="text-lg text-[#A8A29E] font-light leading-relaxed mb-12 max-w-md">
                        Nossos sensores e drones fornecem os dados necessários para transformar sua propriedade em uma fazenda inteligente, otimizando recursos e maximizando resultados.
                    </p>
                </div>
                <div className="relative h-[500px] lg:h-auto overflow-hidden group">
                    <img
                        src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1200"
                        alt="Monitoramento agrícola"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 brightness-90"
                    />
                </div>
            </div>
        </section>
    );
};

export default About;
