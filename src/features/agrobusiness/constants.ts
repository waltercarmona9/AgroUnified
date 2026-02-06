/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle, Review } from '../../types';

export const PRODUCTS: Product[] = [
    {
        id: 'p1',
        name: 'Semente Soja Ouro',
        tagline: 'Germinação garantida.',
        description: 'Sementes de soja de alta produtividade com tratamento industrial completo e germinação superior a 95%.',
        longDescription: 'Nossas sementes Soja Ouro são selecionadas rigorosamente para garantir a máxima produtividade em diferentes tipos de solo. Com tecnologia de ponta no tratamento industrial (TSI), oferecem proteção contra fungos e pragas iniciais, permitindo um arranque vigoroso da lavoura. Ideal para produtores que buscam eficiência e rentabilidade desde o plantio.',
        price: 180,
        category: 'Sementes',
        imageUrl: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&q=80&w=1000'
        ],
        features: ['Germinação > 95%', 'Tratamento TSI', 'Alta tolerância a pragas']
    },
    {
        id: 'p2',
        name: 'Fertilizante NPK Turbo',
        tagline: 'Nutrição equilibrada.',
        description: 'Formulação NPK 10-10-10 balanceada com micronutrientes para crescimento acelerado de culturas.',
        longDescription: 'O Fertilizante NPK Turbo é a solução definitiva para a nutrição de sua lavoura. Com grânulos de alta solubilidade e liberação controlada, garante que a planta receba os nutrientes essenciais no momento certo. Enriquecido com Boro, Zinco e Manganês para uma saúde vegetal completa.',
        price: 250,
        category: 'Insumos',
        imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1000'
        ],
        features: ['Fácil Aplicação', 'Liberação Controlada', 'Micronutrientes Inclusos']
    },
    {
        id: 'p3',
        name: 'AgroDrone Vision',
        tagline: 'Olhos no campo.',
        description: 'Drone de alta precisão para mapeamento NDVI e identificação de anomalias na lavoura via sensores térmicos.',
        longDescription: 'Leve a gestão de sua fazenda para o próximo nível com o AgroDrone Vision. Equipado com câmeras multiespectrais, permite a geração de mapas NDVI em tempo real para identificar falhas de plantio, estresse hídrico e focos de pragas antes que se tornem um problema crítico.',
        price: 15400,
        category: 'Tecnologia',
        imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1000'
        ],
        features: ['Mapeamento NDVI', 'Autonomia de 40min', 'Sensores Térmicos']
    },
    {
        id: 'p4',
        name: 'Sensor SoloSmart',
        tagline: 'Dados em tempo real.',
        description: 'Sensor IoT para monitoramento de umidade, temperatura e condutividade elétrica do solo via conexão LoRaWAN.',
        longDescription: 'O SoloSmart fornece os dados decisivos para sua irrigação. Enterrado diretamente no campo, transmite via rádio de longo alcance as condições exatas do solo, permitindo uma economia de até 30% no uso de água e energia elétrica, além de evitar o estresse hídrico das plantas.',
        price: 450,
        category: 'Tecnologia',
        imageUrl: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&q=80&w=1000'
        ],
        features: ['Conexão LoRaWAN', 'Bateria Longa Duração', 'À prova d\'água']
    },
    {
        id: 'p5',
        name: 'Defensivo BioControl',
        tagline: 'Segurança natural.',
        description: 'Agente biológico para controle de pragas, livre de químicos pesados e seguro para o meio ambiente.',
        longDescription: 'BioControl utiliza microorganismos naturais para combater as principais pragas que atacam sua colheita. Diferente dos agrotóxicos convencionais, não deixa resíduos químicos e preserva os inimigos naturais e polinizadores, garantindo uma produção mais sustentável e certificada.',
        price: 320,
        category: 'Insumos',
        imageUrl: 'https://images.unsplash.com/photo-1628352081506-83c43143df6a?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1628352081506-83c43143df6a?auto=format&fit=crop&q=80&w=1000'
        ],
        features: ['Resíduo Zero', 'Certificado Orgânico', 'Ação Seletiva']
    },
    {
        id: 'p6',
        name: 'Trator Compacto AgriX',
        tagline: 'Força em tamanho ideal.',
        description: 'Trator versátil de 50cv para hortifrutigranjeiros e pequenas propriedades, com baixo consumo de combustível.',
        longDescription: 'O AgriX é o parceiro ideal para o pequeno e médio produtor. Projetado para máxima manobrabilidade em espaços reduzidos como pomares e estufas, oferece a potência necessária para o preparo do solo e transporte, com sistemas hidráulicos avançados e cabine ergonômica.',
        price: 85000,
        category: 'Máquinas',
        imageUrl: 'https://images.unsplash.com/photo-1594411133543-85f09627798b?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1594411133543-85f09627798b?auto=format&fit=crop&q=80&w=1000'
        ],
        features: ['Baixo Consumo', 'Transmissão Sincronizada', 'Design Compacto']
    }
];

export const INITIAL_REVIEWS: Review[] = [
    {
        id: 'r1',
        productId: 'p1',
        userName: 'João Ferreira',
        rating: 5,
        comment: 'Excelente taxa de germinação. Tive um arranque de safra muito uniforme e vigoroso.',
        date: '10 Jan 2026'
    },
    {
        id: 'r2',
        productId: 'p3',
        userName: 'Ricardo Silva',
        rating: 5,
        comment: 'O drone é fenomenal. Consigo identificar reboleiras de pragas que antes passavam despercebidas.',
        date: '15 Jan 2026'
    }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "O Futuro da Agricultura de Precisão",
        date: "05 de Fevereiro, 2026",
        excerpt: "Como o uso de dados e IA está transformando pequenas fazendas em negócios de alta rentabilidade.",
        image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
                "A tecnologia digital não é mais exclusividade dos grandes latifúndios. Hoje, sensores acessíveis e drones de mapeamento permitem que qualquer produtor tome decisões baseadas em fatos, não apenas em intuição."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "Monitorar a saúde da planta folha por folha agora é uma realidade tátil. Ao integrar dados de solo e clima, conseguimos otimizar cada gota de água e cada grama de fertilizante."
            )
        )
    }
];

export const BRAND_NAME = 'AgroUnified Store';
export const PRIMARY_COLOR = 'emerald-900';
export const ACCENT_COLOR = 'emerald-600';
