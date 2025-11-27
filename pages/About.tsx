import React from 'react';
import FadeIn from '../components/FadeIn';
import { teamMembers } from '../data/mockData';
import { FileText, Award, History } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
       {/* Hero */}
       <div className="relative py-32 bg-blue-nuit overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-serif font-medium mb-8">À Propos de l'ONC</h1>
            <p className="max-w-2xl mx-auto text-gray-300 text-lg font-light leading-relaxed tracking-wide">
              Découvrez l'institution, son histoire et les femmes et les hommes qui œuvrent pour une presse libre et responsable.
            </p>
          </FadeIn>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* History Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <FadeIn>
            <div className="flex items-center gap-3 mb-6 text-dore font-bold uppercase tracking-[0.2em] text-xs">
                <History size={18} />
                <span>Historique</span>
            </div>
            <h2 className="text-4xl font-serif font-medium text-blue-nuit mb-8 leading-tight">
              Une institution au cœur de la démocratie
            </h2>
            <div className="prose prose-lg text-gray-500 font-light leading-loose text-justify">
              <p className="mb-6">
                L'Observatoire National de la Communication (ONC) a été institué pour accompagner le processus démocratique au Niger. Il succède aux anciennes structures de régulation avec des prérogatives renforcées pour s'adapter à la révolution numérique.
              </p>
              <p>
                Institution constitutionnelle indépendante, l'ONC joue un rôle crucial dans la consolidation de la paix sociale. Elle veille à ce que la liberté de la presse ne porte pas atteinte à l'ordre public, à la vie privée des citoyens et à l'unité nationale.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={200} className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl relative z-10">
              <img src="https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80" alt="Siège ONC" className="w-full h-full object-cover" />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -bottom-10 -right-10 w-full h-full bg-gray-50 rounded-lg z-0"></div>
            
            <div className="absolute -bottom-8 -left-8 bg-blue-nuit p-10 rounded-sm shadow-xl z-20 hidden md:block text-white">
              <span className="block text-5xl font-serif font-bold text-dore mb-1">30+</span>
              <span className="text-gray-300 font-bold uppercase tracking-[0.15em] text-[0.65rem]">Années d'expertise</span>
            </div>
          </FadeIn>
        </div>

        {/* Values */}
        <div className="bg-gray-50 rounded-2xl p-16 mb-40">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-serif font-medium text-blue-nuit">Nos Valeurs Fondamentales</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                    { title: "Indépendance", desc: "L'ONC exerce ses missions en toute impartialité, à l'abri de toute pression politique ou économique.", icon: Award },
                    { title: "Transparence", desc: "Nos décisions et rapports sont publics et motivés, garantissant la confiance des citoyens et des médias.", icon: FileText },
                    { title: "Responsabilité", desc: "Nous promouvons une presse consciente de son impact social et respectueuse de l'éthique.", icon: History }
                ].map((val, i) => (
                    <FadeIn key={i} delay={i * 100} className="text-center">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm text-dore">
                            <val.icon size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-serif font-bold text-blue-nuit mb-4">{val.title}</h3>
                        <p className="text-gray-500 font-light leading-relaxed">{val.desc}</p>
                    </FadeIn>
                ))}
            </div>
        </div>

        {/* Governance Section */}
        <div>
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-dore font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Organisation</span>
              <h2 className="text-4xl font-serif font-medium text-blue-nuit mb-6">Le Collège des Membres</h2>
              <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
                L'instance décisionnelle de l'ONC est composée de personnalités désignées par les institutions de la République et les associations de professionnels des médias.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <FadeIn key={member.id} delay={idx * 100}>
                <div className="group bg-white rounded-lg p-8 text-center border border-gray-100 hover:border-dore hover:shadow-xl transition-all duration-500">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-4 border-gray-50 shadow-sm group-hover:border-dore transition-colors duration-500">
                    <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-blue-nuit mb-2">{member.name}</h3>
                  <span className="text-dore font-bold text-[0.65rem] uppercase tracking-widest bg-blue-nuit/5 px-3 py-1 rounded-full inline-block">{member.role}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;