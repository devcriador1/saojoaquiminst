
import React from 'react';
import type { Service } from '../types';
import { BrainIcon, UsersIcon, BookOpenIcon, MicIcon } from './IconComponents';

const ServiceCard: React.FC<Service> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col items-center text-center">
    <div className="bg-secondary-light text-secondary-dark rounded-full p-4 mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-primary-dark mb-3">{title}</h3>
    <p className="text-dark/80 leading-relaxed">{description}</p>
  </div>
);

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: <BrainIcon className="w-8 h-8" />,
      title: 'Avaliação e Diagnóstico',
      description: 'Processo detalhado para identificação e compreensão das necessidades da criança, fundamental para uma intervenção eficaz.',
    },
    {
      icon: <UsersIcon className="w-8 h-8" />,
      title: 'Terapia ABA Individualizada',
      description: 'Planos de intervenção baseados na Análise do Comportamento Aplicada para desenvolver habilidades de comunicação, sociais e de autonomia.',
    },
    {
      icon: <BookOpenIcon className="w-8 h-8" />,
      title: 'Suporte Familiar e Escolar',
      description: 'Orientação e treinamento para pais e educadores, criando um ecossistema de apoio que potencializa o desenvolvimento da criança.',
    },
    {
      icon: <MicIcon className="w-8 h-8" />,
      title: 'Fonoaudiologia e T.O.',
      description: 'Terapias de apoio focadas no desenvolvimento da linguagem, comunicação e integração sensorial.',
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">Intervenções Baseadas em Evidências</h2>
          <p className="text-lg text-dark/80 mt-2">Nossos serviços são desenhados para promover o desenvolvimento e a qualidade de vida.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;