
import React from 'react';
import type { TeamMember } from '../types';

const TeamMemberCard: React.FC<TeamMember> = ({ imageUrl, name, role }) => (
  <div className="text-center group">
    <div className="relative w-48 h-48 mx-auto mb-4 overflow-hidden rounded-full shadow-lg">
      <img 
        src={imageUrl} 
        alt={`Foto de ${name}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </div>
    <h3 className="text-xl font-bold text-primary-dark">{name}</h3>
    <p className="text-secondary-dark">{role}</p>
  </div>
);

const Team: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop',
      name: 'Dra. Helena Costa',
      role: 'Psicóloga, Analista do Comportamento (BCBA)',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1770&auto=format&fit=crop',
      name: 'Dr. Ricardo Borges',
      role: 'Psiquiatra Infantil, Especialista em TEA',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1887&auto=format&fit=crop',
      name: 'Carla Vianna',
      role: 'Fonoaudióloga',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=1887&auto=format&fit=crop',
      name: 'Marcos Andrade',
      role: 'Terapeuta Ocupacional, Esp. em Integração Sensorial',
    },
  ];

  return (
    <section id="equipe" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">Nossa Equipe Especializada</h2>
          <p className="text-lg text-dark/80 mt-2">Profissionais dedicados e apaixonados pelo desenvolvimento infantil.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;