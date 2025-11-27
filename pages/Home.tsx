import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, ShieldCheck, Radio, Mic, Users, FileText } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Overlay Dark */}
        <div className="absolute inset-0 bg-blue-nuit/60 mix-blend-multiply z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-nuit via-transparent to-transparent z-10"></div>
        
        {/* Background Video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-world-map-12499-large.mp4" type="video/mp4" />
          Votre navigateur ne supporte pas la vidéo.
        </video>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <FadeIn>
            <div className="inline-block px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
               <span className="text-dore text-xs font-bold uppercase tracking-[0.2em]">Autorité Administrative Indépendante</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium mb-8 leading-tight tracking-tight">
              Pour une communication <br />
              <span className="italic text-dore">
                libre et responsable
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-12 font-light leading-relaxed tracking-wide">
              L'ONC est le garant de l'éthique, de la déontologie et de l'accès équitable aux médias au service de la démocratie.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                to="/missions" 
                className="inline-flex items-center justify-center px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest text-blue-nuit bg-white hover:bg-dore transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                Nos missions
              </Link>
              <Link 
                to="/contact" 
                className="inline-flex items-center justify-center px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest text-white border border-white/30 bg-white/5 backdrop-blur-sm hover:bg-white hover:text-blue-nuit transition-all duration-300 hover:-translate-y-1"
              >
                Signaler
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce text-white/30">
           <div className="w-5 h-9 border border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-0.5 h-2 bg-white rounded-full"></div>
           </div>
        </div>
      </section>

      {/* Stats / Credibility Bar */}
      <section className="bg-white border-b border-gray-100 relative z-30 -mt-12 mx-4 md:mx-auto max-w-6xl rounded-lg shadow-2xl p-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100/50">
           <div className="p-2">
              <span className="block text-4xl font-serif font-bold text-blue-nuit mb-1">100+</span>
              <span className="text-xs text-gray-500 uppercase tracking-[0.15em] font-bold">Médias Régulés</span>
           </div>
           <div className="p-2">
              <span className="block text-4xl font-serif font-bold text-blue-nuit mb-1">24/7</span>
              <span className="text-xs text-gray-500 uppercase tracking-[0.15em] font-bold">Monitoring</span>
           </div>
           <div className="p-2">
              <span className="block text-4xl font-serif font-bold text-blue-nuit mb-1">500+</span>
              <span className="text-xs text-gray-500 uppercase tracking-[0.15em] font-bold">Journalistes</span>
           </div>
           <div className="p-2">
              <span className="block text-4xl font-serif font-bold text-blue-nuit mb-1">15</span>
              <span className="text-xs text-gray-500 uppercase tracking-[0.15em] font-bold">Membres</span>
           </div>
        </div>
      </section>

      {/* Missions Overview */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-dore font-bold uppercase tracking-[0.2em] text-xs mb-4">Domaines d'Intervention</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-medium text-blue-nuit mb-8">Veiller, Réguler, Protéger.</h3>
            <p className="text-gray-500 leading-loose text-lg font-light">
              L'Observatoire intervient sur l'ensemble du territoire national pour assurer le respect des lois régissant la communication audiovisuelle, écrite et numérique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FadeIn delay={100} className="group bg-white p-10 rounded-xl shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,34,68,0.1)] transition-all duration-500 border border-gray-100/50">
              <div className="w-14 h-14 bg-blue-50/50 text-blue-nuit rounded-full flex items-center justify-center mb-8 group-hover:bg-blue-nuit group-hover:text-dore transition-colors duration-500">
                <ShieldCheck size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-4">Régulation & Éthique</h3>
              <p className="text-gray-500 mb-8 leading-relaxed font-light">
                Surveillance du contenu médiatique pour assurer le respect de l'éthique, de la déontologie et de la dignité humaine.
              </p>
              <Link to="/missions" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-blue-nuit group-hover:text-dore transition-colors">
                En savoir plus <ArrowRight size={14} className="ml-2" />
              </Link>
            </FadeIn>
            
            <FadeIn delay={200} className="group bg-white p-10 rounded-xl shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,34,68,0.1)] transition-all duration-500 border border-gray-100/50">
              <div className="w-14 h-14 bg-blue-50/50 text-blue-nuit rounded-full flex items-center justify-center mb-8 group-hover:bg-blue-nuit group-hover:text-dore transition-colors duration-500">
                <Radio size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-4">Pluralisme & Accès</h3>
              <p className="text-gray-500 mb-8 leading-relaxed font-light">
                Garantie de l'accès équitable des partis politiques, des associations et des citoyens aux médias publics.
              </p>
              <Link to="/missions" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-blue-nuit group-hover:text-dore transition-colors">
                En savoir plus <ArrowRight size={14} className="ml-2" />
              </Link>
            </FadeIn>

            <FadeIn delay={300} className="group bg-white p-10 rounded-xl shadow-[0_5px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,34,68,0.1)] transition-all duration-500 border border-gray-100/50">
              <div className="w-14 h-14 bg-blue-50/50 text-blue-nuit rounded-full flex items-center justify-center mb-8 group-hover:bg-blue-nuit group-hover:text-dore transition-colors duration-500">
                <Mic size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-4">Liberté de la Presse</h3>
              <p className="text-gray-500 mb-8 leading-relaxed font-light">
                Défense de la liberté d'expression et protection des journalistes dans l'exercice de leur fonction.
              </p>
              <Link to="/missions" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-blue-nuit group-hover:text-dore transition-colors">
                En savoir plus <ArrowRight size={14} className="ml-2" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50/50 -skew-x-12 transform translate-x-32 z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-4 text-dore font-bold uppercase tracking-[0.2em] text-xs">
                <Activity size={16} />
                <span>En direct de l'ONC</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-medium text-blue-nuit">Dernières Actualités</h2>
            </div>
            <Link to="/actualites" className="flex items-center px-8 py-3 border border-blue-nuit/20 text-blue-nuit text-xs font-bold uppercase tracking-widest rounded-full hover:bg-blue-nuit hover:text-white transition-all duration-300">
              Toute l'actualité <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Featured Item 1 */}
            <FadeIn delay={100}>
              <Link to="/article/1" className="group block h-full">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-8 shadow-md">
                   <div className="absolute inset-0 bg-blue-nuit/10 group-hover:bg-blue-nuit/0 transition-colors z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&q=80" 
                    alt="Conférence de presse" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-4 py-1.5 bg-white text-blue-nuit text-[0.65rem] font-bold uppercase tracking-widest shadow-sm">
                      Communiqué
                    </span>
                  </div>
                </div>
                <div>
                   <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3 block">12 Octobre 2023</span>
                   <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-4 group-hover:text-dore transition-colors leading-tight">
                     Lancement officiel de la campagne de sensibilisation sur les fakenews
                   </h3>
                   <p className="text-gray-500 line-clamp-2 font-light leading-relaxed">
                     L'Observatoire National de la Communication initie une série de rencontres avec les acteurs des médias...
                   </p>
                </div>
              </Link>
            </FadeIn>

            {/* Featured Item 2 */}
            <FadeIn delay={200}>
               <Link to="/article/2" className="group block h-full">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-8 shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80" 
                    alt="Réunion du conseil" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-4 py-1.5 bg-white text-blue-nuit text-[0.65rem] font-bold uppercase tracking-widest shadow-sm">
                      Institutionnel
                    </span>
                  </div>
                </div>
                <div>
                   <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3 block">05 Octobre 2023</span>
                   <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-4 group-hover:text-dore transition-colors leading-tight">
                     Session ordinaire du Collège : Examen des rapports de monitoring
                   </h3>
                   <p className="text-gray-500 line-clamp-2 font-light leading-relaxed">
                     Les membres du collège se sont réunis ce matin pour délibérer sur les manquements observés...
                   </p>
                </div>
              </Link>
            </FadeIn>

            {/* Featured Item 3 */}
            <FadeIn delay={300}>
               <Link to="/article/3" className="group block h-full">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-8 shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80" 
                    alt="Droit et Justice" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-4 py-1.5 bg-white text-blue-nuit text-[0.65rem] font-bold uppercase tracking-widest shadow-sm">
                      Législation
                    </span>
                  </div>
                </div>
                <div>
                   <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3 block">28 Septembre 2023</span>
                   <h3 className="text-2xl font-serif font-bold text-blue-nuit mb-4 group-hover:text-dore transition-colors leading-tight">
                     Nouvelle charte des journalistes professionnels du Niger
                   </h3>
                   <p className="text-gray-500 line-clamp-2 font-light leading-relaxed">
                     Adoption des nouveaux textes régissant l'exercice du métier de journaliste au Niger.
                   </p>
                </div>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Quick Access / CTA */}
      <section className="bg-blue-nuit py-24 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -left-20 -top-20 w-96 h-96 border border-white/5 rounded-full"></div>
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-gradient-radial from-blue-800/20 to-transparent rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-white mb-10 leading-tight">Besoin d'une information ou <br/><span className="italic text-dore">d'une accréditation ?</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <Link to="/contact" className="group flex items-center justify-center bg-white text-blue-nuit px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-dore transition-colors shadow-xl">
              <Users size={16} className="mr-3 text-dore group-hover:text-blue-nuit" />
              Espace Presse
            </Link>
            <Link to="/apropos" className="group flex items-center justify-center bg-transparent border border-white/20 text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
              <FileText size={16} className="mr-3 text-gray-400 group-hover:text-white" />
              Consulter les textes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;