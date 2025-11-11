
import React from 'react';
import type { SpaceImage } from '../types';

const OurSpace: React.FC = () => {
    const images: SpaceImage[] = [
        { src: 'https://images.unsplash.com/photo-1556742518-a8bfe6971593?q=80&w=1770&auto=format&fit=crop', alt: 'Recepção acolhedora e moderna do instituto' },
        { src: 'https://images.unsplash.com/photo-1600813422072-c0a35a4d4a3e?q=80&w=1792&auto=format&fit=crop', alt: 'Sala de terapia sensorial equipada com materiais lúdicos e seguros' },
        { src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1700&auto=format&fit=crop', alt: 'Sala de atendimento individual, um ambiente calmo e focado para terapia' },
    ];

    return (
        <section id="nosso-espaco" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary-dark">Conheça Nosso Espaço</h2>
                    <p className="text-lg text-dark/80 mt-2">Um ambiente seguro, estimulante e preparado para acolher cada criança.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {images.map((image, index) => (
                        <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer">
                            <img src={image.src} alt={image.alt} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <p className="text-white text-sm">{image.alt}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurSpace;