import React from 'react';

const Hero: React.FC = () => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            // Manual scroll calculation to account for fixed header
            const headerOffset = 85;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });

            // Update URL hash without jumping, safely ignoring errors in sandboxed environments
            try {
                window.history.pushState(null, '', `#${targetId}`);
            } catch (err) {
                // Ignore SecurityError in restricted environments
            }
        }
    };

    return (
        <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#D6D1C7]">

            {/* Background Image - Agricultural Field */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000"
                    alt="Campo agrícola vasto"
                    className="w-full h-full object-cover animate-[pulse_15s_ease-in-out_infinite_alternate]"
                />
                {/* Neutral dark overlay to ensure text readability */}
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center items-start text-left md:items-center md:text-center px-6 sm:px-12 md:px-20">
                <div className="animate-fade-in-up w-full md:w-auto">
                    <span className="block text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-white/90 mb-4 sm:mb-6 backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full mx-0 md:mx-auto w-fit">
                        Tecnologia para o Campo 2026
                    </span>
                    <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-normal text-white tracking-tight mb-6 sm:mb-8 drop-shadow-sm leading-[1.1]">
                        Produtividade em <span className="italic text-[#F5F2EB]">equilíbrio.</span>
                    </h1>
                    <p className="max-w-lg mx-0 md:mx-auto text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed mb-10 sm:mb-12 text-shadow-sm">
                        Tecnologia de ponta aliada à sabedoria da terra. <br className="hidden sm:block" />
                        Sementes, insumos e inteligência para sua colheita.
                    </p>

                    <a
                        href="#products"
                        onClick={(e) => handleNavClick(e, 'products')}
                        className="group relative px-10 py-4 bg-[#F5F2EB] text-[#2C2A26] rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-white transition-all duration-500 overflow-hidden shadow-lg hover:shadow-xl inline-block"
                    >
                        <span className="relative z-10 group-hover:text-[#2C2A26]">Ver Coleção</span>
                    </a>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
