import React from 'react';
import type { MethodStep } from '../types';
import { ClipboardListIcon, TargetIcon, HeartHandshakeIcon, TrendingUpIcon } from './IconComponents';

const StepCard: React.FC<MethodStep> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200 text-center flex flex-col items-center">
    <div className="text-accent mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-primary-dark mb-2">{title}</h3>
    <p className="text-dark/80 leading-relaxed flex-grow">{description}</p>
  </div>
);

const Methodology: React.FC = () => {
  const steps: MethodStep[] = [
    {
      icon: <ClipboardListIcon className="w-12 h-12" />,
      title: '1. Avaliação Funcional',
      description: 'Iniciamos com uma análise comportamental detalhada para entender as funções dos comportamentos e as habilidades a serem desenvolvidas.',
    },
    {
      icon: <TargetIcon className="w-12 h-12" />,
      title: '2. Plano de Ensino (PEI)',
      description: 'Criamos um Plano de Ensino Individualizado com metas claras e mensuráveis, focado em comunicação, interação social e autonomia.',
    },
    {
      icon: <HeartHandshakeIcon className="w-12 h-12" />,
      title: '3. Intervenção Intensiva',
      description: 'Aplicamos estratégias de ensino baseadas em ABA em sessões estruturadas e ambientes naturais para promover a aprendizagem.',
    },
    {
      icon: <TrendingUpIcon className="w-12 h-12" />,
      title: '4. Análise de Dados',
      description: 'Monitoramos o progresso constantemente através de dados, ajustando o plano de ensino para garantir a evolução contínua da criança.',
    },
  ];

  return (
    <section id="metodologia" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">Nossa Abordagem Estruturada (ABA)</h2>
          <p className="text-lg text-dark/80 mt-2">Um caminho claro e baseado em ciência para o desenvolvimento.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <StepCard key={index} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;