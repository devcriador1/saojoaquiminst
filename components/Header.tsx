import React, { useState } from 'react';
import { Logo } from './Logo';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#sobre', label: 'Sobre Nós' },
    { href: '#metodologia', label: 'Método' },
    { href: '#por-que-aba', label: 'Por que ABA?' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#nosso-espaco', label: 'Nosso Espaço' },
    { href: '#equipe', label: 'Equipe' },
    { href: '#instagram', label: 'Instagram' },
    { href: '#faq', label: 'FAQ' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-light/80 backdrop-blur-lg sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <a href="#" className="block" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <Logo className="h-12 w-auto" />
        </a>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-dark hover:text-primary transition-colors duration-300 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={(e) => scrollToSection(e, '#contato')}
            className="bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Fale Conosco
          </a>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-dark focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-light shadow-lg">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-dark hover:text-primary transition-colors duration-300 py-2"
              >
                {link.label}
              </a>
            ))}
             <a
                href="#contato"
                onClick={(e) => scrollToSection(e, '#contato')}
                className="text-dark hover:text-primary transition-colors duration-300 py-2"
              >
                Contato
              </a>
            <a
              href="#contato"
              onClick={(e) => scrollToSection(e, '#contato')}
              className="bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 mt-2"
            >
              Fale Conosco
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;