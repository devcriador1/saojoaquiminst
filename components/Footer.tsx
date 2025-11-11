import React from 'react';

const Footer: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };
    
  return (
    <footer className="bg-primary-dark text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold mb-4">Instituto São Joaquim</h3>
            <p className="text-light/70">Cuidado especializado para crianças com Transtorno do Espectro Autista (TEA).</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li><a href="#sobre" onClick={(e) => scrollToSection(e, '#sobre')} className="text-light/70 hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#metodologia" onClick={(e) => scrollToSection(e, '#metodologia')} className="text-light/70 hover:text-white transition-colors">Nosso Método</a></li>
              <li><a href="#por-que-aba" onClick={(e) => scrollToSection(e, '#por-que-aba')} className="text-light/70 hover:text-white transition-colors">Por que ABA?</a></li>
              <li><a href="#servicos" onClick={(e) => scrollToSection(e, '#servicos')} className="text-light/70 hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#nosso-espaco" onClick={(e) => scrollToSection(e, '#nosso-espaco')} className="text-light/70 hover:text-white transition-colors">Nosso Espaço</a></li>
              <li><a href="#equipe" onClick={(e) => scrollToSection(e, '#equipe')} className="text-light/70 hover:text-white transition-colors">Equipe</a></li>
              <li><a href="#instagram" onClick={(e) => scrollToSection(e, '#instagram')} className="text-light/70 hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#faq" onClick={(e) => scrollToSection(e, '#faq')} className="text-light/70 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contato" onClick={(e) => scrollToSection(e, '#contato')} className="text-light/70 hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Siga-nos</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <a 
                href="https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-light/70 hover:text-white transition-colors"
                aria-label="Siga-nos no Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.585.07-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667 0 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary pt-8 text-center text-light/60">
          <p>&copy; {new Date().getFullYear()} Instituto São Joaquim. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;