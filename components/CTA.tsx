import React from 'react';

const CTA: React.FC = () => {
    const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="bg-secondary py-16">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-extrabold text-white mb-4">Pronto para Começar a Transformação?</h2>
                <p className="text-secondary-light text-lg mb-8 max-w-2xl mx-auto">
                    Nossa equipe está pronta para tirar suas dúvidas e agendar uma conversa inicial. Juntos, podemos construir um futuro com mais autonomia e felicidade.
                </p>
                <a
                    href="#contato"
                    onClick={scrollToContact}
                    className="bg-white text-secondary-dark font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:bg-gray-100"
                >
                    Agende uma Avaliação
                </a>
            </div>
        </section>
    );
};

export default CTA;