
import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon } from './IconComponents';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Enviando...');
    // Simulating form submission
    setTimeout(() => {
      setStatus('Mensagem enviada com sucesso!');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <section id="contato" className="py-20 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark">Entre em Contato</h2>
          <p className="text-lg text-dark/80 mt-2">Estamos prontos para acolher sua família. Agende uma conversa inicial.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-12 bg-white p-8 md:p-12 rounded-lg shadow-2xl">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold text-primary-dark mb-6">Nossas Informações</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPinIcon className="w-8 h-8 text-secondary mt-1" />
                <div>
                  <h4 className="font-semibold text-dark">Endereço</h4>
                  <p className="text-dark/80">Rua da Esperança, 123, Bairro Acolher<br/>Cidade Feliz, UF 12345-678</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <PhoneIcon className="w-6 h-6 text-secondary" />
                <div>
                  <h4 className="font-semibold text-dark">Telefone</h4>
                  <p className="text-dark/80">(11) 98765-4321</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <MailIcon className="w-6 h-6 text-secondary" />
                <div>
                  <h4 className="font-semibold text-dark">Email</h4>
                  <p className="text-dark/80">contato@institutosaojoaquim.com.br</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-dark/90">Nome</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-dark"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-dark/90">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-dark"/>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-dark/90">Assunto</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-dark"/>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark/90">Mensagem</label>
                <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-dark"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-accent hover:bg-yellow-500 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300">
                  Enviar Mensagem
                </button>
              </div>
              {status && <p className="text-center text-green-600 mt-4">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;