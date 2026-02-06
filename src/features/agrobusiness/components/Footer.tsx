import React, { useState } from 'react';

interface FooterProps {
    onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
    const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');
    const [email, setEmail] = useState('');

    const handleSubscribe = () => {
        if (!email) return;
        setSubscribeStatus('loading');
        setTimeout(() => {
            setSubscribeStatus('success');
            setEmail('');
        }, 1500);
    };

    return (
        <footer className="bg-[#EBE7DE] pt-24 pb-12 px-6 text-[#5D5A53]">
            <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">

                <div className="md:col-span-4">
                    <h4 className="text-2xl font-serif text-[#2C2A26] mb-6">AgroUnified Store</h4>
                    <p className="max-w-xs font-light leading-relaxed">
                        Inovação e sustentabilidade para a produtividade no campo.
                        Nascido da terra, cultivado com inteligência.
                    </p>
                </div>

                <div className="md:col-span-2">
                    <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Loja</h4>
                    <ul className="space-y-4 font-light">
                        <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Todos os Insumos</a></li>
                        <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Destaques</a></li>
                        <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Sementes</a></li>
                        <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Tecnologia</a></li>
                    </ul>
                </div>

                <div className="md:col-span-2">
                    <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Empresa</h4>
                    <ul className="space-y-4 font-light">
                        <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Nossa História</a></li>
                        <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Sustentabilidade</a></li>
                        <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Revista</a></li>
                    </ul>
                </div>

                <div className="md:col-span-4">
                    <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Newsletter</h4>
                    <div className="flex flex-col gap-4">
                        <input
                            type="email"
                            placeholder="email@exemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
                            className="bg-transparent border-b border-[#A8A29E] py-2 text-lg outline-none focus:border-[#2C2A26] transition-colors placeholder-[#A8A29E]/70 text-[#2C2A26] disabled:opacity-50"
                        />
                        <button
                            onClick={handleSubscribe}
                            disabled={subscribeStatus !== 'idle' || !email}
                            className="self-start text-sm font-medium uppercase tracking-widest mt-2 hover:text-[#2C2A26] disabled:cursor-default disabled:hover:text-[#5D5A53] disabled:opacity-50 transition-opacity"
                        >
                            {subscribeStatus === 'idle' && 'Inscrever-se'}
                            {subscribeStatus === 'loading' && 'Inscrevendo...'}
                            {subscribeStatus === 'success' && 'Inscrito'}
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-[1800px] mx-auto mt-20 pt-12 border-t border-[#D6D1C7] text-center">
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.3em] mb-4">
                    Powered by AgroUnified Engine
                </p>
                <p className="text-sm text-stone-600 font-serif tracking-wide px-4">
                    © {new Date().getFullYear()} AgroUnified Intelligence. Inovação no campo.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
