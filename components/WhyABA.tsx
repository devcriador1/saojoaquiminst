import React from 'react';
import { CheckCircleIcon, SparklesIcon, TrendingUpIcon, UsersIcon } from './IconComponents';
import type { ValueItem } from '../types';

const BenefitCard: React.FC<ValueItem> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center mb-4">
            <div className="bg-secondary-light text-secondary-dark rounded-full p-3">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-primary-dark ml-4">{title}</h3>
        </div>
        <p className="text-dark/80 leading-relaxed">{description}</p>
    </div>
);

const WhyABA: React.FC = () => {
    const benefits: ValueItem[] = [
        {
            icon: <CheckCircleIcon className="w-6 h-6" />,
            title: 'Base Científica',
            description: 'A Terapia ABA é uma das poucas intervenções para autismo com eficácia comprovada por décadas de pesquisa científica.'
        },
        {
            icon: <SparklesIcon className="w-6 h-6" />,
            title: 'Planos Individualizados',
            description: 'Cada programa é 100% personalizado para as necessidades, habilidades e motivações únicas da sua criança.'
        },
        {
            icon: <TrendingUpIcon className="w-6 h-6" />,
            title: 'Resultados Mensuráveis',
            description: 'O progresso é constantemente medido com dados, permitindo ajustes precisos para garantir a evolução contínua.'
        },
        {
            icon: <UsersIcon className="w-6 h-6" />,
            title: 'Generalização de Habilidades',
            description: 'Focamos em ensinar habilidades que a criança pode usar em diferentes ambientes, como em casa, na escola e na comunidade.'
        }
    ];

    return (
        <section id="por-que-aba" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary-dark">Por Que Escolher a Terapia ABA?</h2>
                    <p className="text-lg text-dark/80 mt-2 max-w-3xl mx-auto">
                        Entenda por que a Análise do Comportamento Aplicada (ABA) é considerada o padrão-ouro no tratamento do TEA.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {benefits.map((benefit, index) => (
                        <BenefitCard key={index} {...benefit} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyABA;