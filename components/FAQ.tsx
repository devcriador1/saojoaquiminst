import React, { useState } from 'react';
import type { FAQItem } from '../types';

const AccordionItem: React.FC<{ item: FAQItem; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-primary/10">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-4 px-2 focus:outline-none"
            >
                <span className="text-lg font-medium text-primary-dark">{item.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="p-4 text-dark/80 bg-white rounded-b-md">
                    {item.answer}
                </div>
            </div>
        </div>
    );
};

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqItems: FAQItem[] = [
        {
            question: "O que é o Transtorno do Espectro Autista (TEA)?",
            answer: "O TEA é um transtorno do neurodesenvolvimento que afeta a comunicação, a interação social e o comportamento. Cada pessoa no espectro é única, com suas próprias habilidades e desafios."
        },
        {
            question: "Como funciona a Terapia ABA?",
            answer: "A Análise do Comportamento Aplicada (ABA) é uma abordagem terapêutica baseada em ciência que visa ensinar habilidades importantes através de reforço positivo e estratégias individualizadas, promovendo a autonomia e o desenvolvimento."
        },
        {
            question: "Meu filho não fala. Como o instituto pode ajudar?",
            answer: "Nossa equipe multidisciplinar, incluindo fonoaudiólogos e terapeutas ABA, trabalha para desenvolver a comunicação, seja ela verbal ou através de sistemas alternativos (comunicação aumentativa), respeitando o tempo e as necessidades de cada criança."
        },
        {
            question: "Qual a importância do diagnóstico precoce?",
            answer: "O diagnóstico precoce permite o início imediato de intervenções especializadas, o que é crucial para o desenvolvimento de habilidades sociais, de comunicação e cognitivas, impactando positivamente a qualidade de vida da criança e da família."
        }
    ];

    const handleItemClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary-dark">Perguntas Frequentes</h2>
                    <p className="text-lg text-dark/80 mt-2">Esclarecendo suas principais dúvidas sobre o autismo.</p>
                </div>
                <div className="bg-light shadow-lg rounded-lg">
                    {faqItems.map((item, index) => (
                        <AccordionItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleItemClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;