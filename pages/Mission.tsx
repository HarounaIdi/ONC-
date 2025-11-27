import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Eye, Shield, Users, Radio, BookOpen, CheckCircle } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { missions } from '../data/mockData';

const MissionPage: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield size={28} strokeWidth={1.5} />;
      case 'Eye': return <Eye size={28} strokeWidth={1.5} />;
      case 'Scale': return <Scale size={28} strokeWidth={1.5} />;
      case 'Users': return <Users size={28} strokeWidth={1.5} />;
      case 'Radio': return <Radio size={28} strokeWidth={1.5} />;
      default: return <BookOpen size={28} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header with Background Image */}
      <div className="relative bg-blue-nuit text-white py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-nuit/60 to-blue-nuit"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeIn>
            <span className="text-dore font-bold uppercase tracking-[0.2em] text-xs mb-6 block">Notre Mandat</span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium mb-8">Missions & Attributions</h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 font-light leading-relaxed tracking-wide">
              L'ONC est une autorité administrative indépendante. Elle veille au respect de la loi dans le domaine de la communication et garantit aux citoyens l'accès à une information libre et plurielle.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Intro Text */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
         <p className="text-blue-nuit/80 text-xl md:text-2xl font-serif italic leading-relaxed">
           "Conformément aux dispositions de la loi portant sa création, l'Observatoire National de la Communication dispose de pouvoirs de régulation, de consultation et de sanction."
         </p>
      </div>

      {/* Mission Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {missions.map((mission, idx) => (
            <FadeIn key={mission.id} delay={idx * 100} className="h-full">
              <div className="bg-white p-10 rounded-lg shadow-[0_5px_20px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 h-full flex flex-col group">
                <div className="flex-shrink-0 w-12 h-12 bg-gray-50 text-blue-nuit rounded-full flex items-center justify-center mb-8 group-hover:bg-blue-nuit group-hover:text-dore transition-colors duration-500">
                  {getIcon(mission.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-blue-nuit mb-4">{mission.title}</h3>
                  <p className="text-gray-500 leading-loose text-sm font-light">
                    {mission.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Powers Section */}
      <div className="bg-white py-24 border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
               <FadeIn>
                  <h2 className="text-4xl font-serif font-medium text-blue-nuit mb-8">Nos Pouvoirs de Sanction</h2>
                  <p className="text-gray-500 mb-10 font-light leading-relaxed">
                    En cas de manquement aux obligations légales ou réglementaires, l'ONC peut prononcer les sanctions suivantes à l'encontre des organes de presse :
                  </p>
                  <ul className="space-y-6">
                     {[
                       "Mise en demeure publique",
                       "Suspension temporaire d'une émission ou d'une rubrique",
                       "Suspension temporaire de l'organe de presse",
                       "Retrait définitif de l'autorisation d'exploitation"
                     ].map((item, i) => (
                       <li key={i} className="flex items-start gap-4">
                          <CheckCircle className="text-dore flex-shrink-0 mt-0.5" size={20} strokeWidth={2} />
                          <span className="text-gray-700 font-medium">{item}</span>
                       </li>
                     ))}
                  </ul>
               </FadeIn>
               <FadeIn delay={200}>
                  <div className="relative rounded-lg overflow-hidden shadow-2xl">
                     <img 
                       src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80" 
                       alt="Justice et Régulation" 
                       className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-blue-nuit/10"></div>
                  </div>
               </FadeIn>
            </div>
         </div>
      </div>

      {/* CTA Section */}
      <div className="bg-dore py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold text-blue-nuit mb-6">Une question sur la régulation ?</h2>
          <p className="text-blue-900/80 mb-10 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Nos équipes juridiques et techniques sont disponibles pour répondre aux préoccupations des professionnels des médias et du public.
          </p>
          <Link to="/contact" className="inline-block bg-blue-nuit text-white px-12 py-5 rounded-sm text-xs font-bold uppercase tracking-widest shadow-2xl hover:bg-white hover:text-blue-nuit transition-all duration-300 transform hover:scale-105">
            Contactez l'ONC
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MissionPage;