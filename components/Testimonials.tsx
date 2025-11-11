
import React from 'react';
import type { Testimonial } from '../types';

const TestimonialCard: React.FC<Testimonial> = ({ quote, author, relation }) => (
  <div className="bg-primary-dark text-white p-8 rounded-lg shadow-xl relative flex flex-col h-full">
    <svg className="absolute top-4 left-4 w-12 h-12 text-primary-light opacity-20" fill="currentColor" viewBox="0 0 448 512">
      <path d="M448 296c0 66.3-53.7 120-120 120h-8c-17.7 0-32-14.3-32-32s14.3-32 32-32h8c30.9 0 56-25.1 56-56v-8c0-30.9-25.1-56-56-56H296c-66.3 0-120-53.7-120-120V64c0-35.3 28.7-64 64-64h96c66.3 0 120 53.7 120 120v112zM120 416h8c17.7 0 32 14.3 32 32s-14.3 32-32 32h-8c-30.9 0-56-25.1-56-56v-8c0-30.9 25.1-56 56-56h24c66.3 0 120 53.7 120 120V448c0 35.3-28.7 64-64 64H64c-66.3 0-120-53.7-120-120V256c0-66.3 53.7-120 120-120h96c17.7 0 32 14.3 32 32s-14.3 32-32 32H120c-30.9 0-56 25.1-56 56v8c0 66.3 53.7 120 120 120z" />
    </svg>
    <div className="flex-grow z-10 relative">
      <p className="text-lg italic mb-6">"{quote}"</p>
    </div>
    <div className="text-right z-10 relative">
      <p className="font-bold text-accent">{author}</p>
      <p className="text-sm text-light/70">{relation}</p>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      quote: 'Ver nosso filho se comunicar e interagir conosco pela primeira vez não tem preço. A dedicação da equipe do Instituto São Joaquim foi transformadora.',
      author: 'Família Almeida',
      relation: 'Pais de um paciente de 5 anos',
    },
    {
      quote: 'Aprendemos a entender melhor as necessidades da nossa filha e como ajudá-la no dia a dia. O suporte para a família fez toda a diferença.',
      author: 'Juliana R.',
      relation: 'Mãe de uma paciente de 7 anos',
    },
    {
      quote: 'A equipe é incrivelmente profissional e carinhosa. Eles celebram cada pequena conquista conosco. Encontramos um lugar seguro e eficaz para nosso filho.',
      author: 'Carlos e Fernanda P.',
      relation: 'Pais de um paciente de 4 anos',
    },
  ];

  return (
    <section id="depoimentos" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">O Que as Famílias Dizem</h2>
          <p className="text-lg text-dark/80 mt-2">Histórias reais de transformação e esperança.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;