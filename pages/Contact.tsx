import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'submitting'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 1000);
  };

  return (
    <div className="bg-background min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-20">
            <span className="text-dore font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Assistance</span>
            <h1 className="text-5xl md:text-6xl font-serif font-medium text-blue-nuit mb-6">Contactez-nous</h1>
            <p className="max-w-2xl mx-auto text-gray-500 text-lg font-light leading-relaxed">
              Une question, une plainte ou une suggestion ? N'hésitez pas à nous écrire ou à nous rendre visite.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <FadeIn delay={100} className="space-y-10">
            <div className="bg-white p-10 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-8">Nos Coordonnées</h3>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-blue-50 p-4 rounded-full text-blue-nuit mr-6">
                    <MapPin size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-2">Adresse</h4>
                    <p className="text-gray-500 font-light">Rue de l'Éthique, Quartier Plateau<br />Niamey, Niger</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-50 p-4 rounded-full text-blue-nuit mr-6">
                    <Mail size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-2">Email</h4>
                    <a href="mailto:contact@onc.ne" className="text-gray-500 font-light hover:text-dore transition-colors">contact@onc.ne</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-50 p-4 rounded-full text-blue-nuit mr-6">
                    <Phone size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider mb-2">Téléphone</h4>
                    <p className="text-gray-500 font-light">+227 20 00 00 00</p>
                    <p className="text-gray-400 text-xs mt-1">Lun - Ven, 8h - 17h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-nuit text-white p-10 rounded-lg shadow-xl relative overflow-hidden">
               {/* Decorative */}
               <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-dore/20 rounded-full blur-2xl"></div>
               
               <h3 className="text-2xl font-serif font-bold mb-4 relative z-10">Signaler un contenu illicite</h3>
               <p className="text-blue-100 mb-8 font-light leading-relaxed relative z-10">
                 Vous avez remarqué un contenu médiatique ne respectant pas l'éthique ou incitant à la haine ? Utilisez notre formulaire pour le signaler.
               </p>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={200} className="bg-white p-10 rounded-lg shadow-lg border border-gray-100 relative">
            <h3 className="text-3xl font-serif font-bold text-blue-nuit mb-8">Envoyer un message</h3>
            
            <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nom complet</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-b border-gray-300 bg-gray-50/50 focus:border-dore focus:bg-white outline-none transition-all placeholder-gray-300 font-light"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-b border-gray-300 bg-gray-50/50 focus:border-dore focus:bg-white outline-none transition-all placeholder-gray-300 font-light"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Sujet</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-b border-gray-300 bg-gray-50/50 focus:border-dore focus:bg-white outline-none transition-all font-light"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="information">Demande d'information</option>
                  <option value="plainte">Déposer une plainte</option>
                  <option value="presse">Service Presse</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-b border-gray-300 bg-gray-50/50 focus:border-dore focus:bg-white outline-none transition-all resize-none font-light"
                  placeholder="Votre message ici..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-blue-nuit text-white font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-sm hover:bg-dore hover:text-blue-nuit transition-colors flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
              >
                {status === 'submitting' ? 'Envoi en cours...' : (
                  <>
                    Envoyer le message <Send size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Success Message Overlay */}
            {status === 'success' && (
              <div 
                id="contact-message" 