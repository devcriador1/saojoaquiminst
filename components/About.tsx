
import React from 'react';
import type { ValueItem } from '../types';
import { HeartHandshakeIcon, CheckCircleIcon, UsersIcon, SparklesIcon } from './IconComponents';

const About: React.FC = () => {

  const values: ValueItem[] = [
    {
      icon: <HeartHandshakeIcon className="w-8 h-8 text-secondary" />,
      title: 'Empatia e Acolhimento',
      description: 'Cada jornada é única. Ouvimos e acolhemos cada família com respeito e carinho.'
    },
    {
      icon: <CheckCircleIcon className="w-8 h-8 text-secondary" />,
      title: 'Ética e Ciência',
      description: 'Nossas práticas são baseadas em evidências científicas e seguem os mais altos padrões éticos.'
    },
    {
      icon: <SparklesIcon className="w-8 h-8 text-secondary" />,
      title: 'Individualização',
      description: 'Criamos planos de intervenção personalizados que respeitam as necessidades de cada criança.'
    },
    {
      icon: <UsersIcon className="w-8 h-8 text-secondary" />,
      title: 'Parceria Familiar',
      description: 'Acreditamos que a família é a peça-chave do desenvolvimento. Trabalhamos juntos.'
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1583795310258-2c67b93558f3?q=80&w=1770&auto=format&fit=crop" 
              alt="Terapeuta interagindo com criança em um ambiente acolhedor" 
              className="rounded-lg shadow-2xl w-full h-auto object-cover aspect-[4/3]"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-primary-dark mb-4">Nossa Missão: Acolher, Compreender e Desenvolver</h2>
            <p className="text-dark/80 mb-4 leading-relaxed">
              No Instituto São Joaquim, vemos o potencial único que existe em cada criança. Nossa missão é oferecer um ambiente seguro e estimulante para o desenvolvimento de crianças com Transtorno do Espectro Autista (TEA), utilizando a Análise do Comportamento Aplicada (ABA) como nossa principal ferramenta.
            </p>
            <p className="text-dark/80 mb-6 leading-relaxed">
              Trabalhamos em estreita parceria com as famílias para construir pontes de comunicação, desenvolver habilidades sociais e de autonomia, e garantir que cada criança tenha a oportunidade de alcançar seu máximo potencial.
            </p>
          </div>
        </div>
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-primary-dark text-center mb-10">Nossos Valores</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="flex flex-col items-center text-center p-4">
                {value.icon}
                <h4 className="font-bold text-lg text-dark mt-4 mb-2">{value.title}</h4>
                <p className="text-dark/80 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;