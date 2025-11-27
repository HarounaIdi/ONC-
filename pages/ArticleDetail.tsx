import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { articles } from '../data/mockData';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = articles.find(a => a.id === Number(id));

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold text-blue-nuit mb-4">Article non trouvé</h2>
          <Link to="/actualites" className="text-dore hover:underline">Retour aux actualités</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link to="/actualites" className="inline-flex items-center text-gray-400 hover:text-blue-nuit mb-10 transition-colors text-xs font-bold uppercase tracking-widest">
            <ArrowLeft size={16} className="mr-2" /> Retour aux actualités
          </Link>
        </FadeIn>

        <FadeIn delay={100} className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="h-64 md:h-[500px] relative">
            <img 
              src={article.imageUrl}
              alt="Article cover" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-nuit/90 via-blue-nuit/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white w-full">
              <span className="bg-dore text-blue-nuit text-[0.6rem] font-bold uppercase tracking-widest px-4 py-1.5 rounded-sm mb-6 inline-block">
                {article.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif font-medium leading-tight shadow-black max-w-3xl">
                {article.title}
              </h1>
            </div>
          </div>

          <div className="p-8 md:p-16">
            <div className="flex flex-wrap gap-8 text-xs font-medium uppercase tracking-widest text-gray-400 mb-12 border-b border-gray-100 pb-8">
              <div className="flex items-center">
                <Calendar size={16} className="mr-2 text-dore" />
                {article.date}
              </div>
              <div className="flex items-center">
                <User size={16} className="mr-2 text-dore" />
                Service Com
              </div>
              <div className="flex items-center">
                <Tag size={16} className="mr-2 text-dore" />
                {article.category}
              </div>
            </div>

            <div className="prose prose-lg text-gray-600 max-w-none font-light leading-loose">
              <p className="text-2xl text-blue-nuit font-serif italic mb-10 leading-relaxed border-l-4 border-dore pl-6">
                {article.excerpt}
              </p>
              
              {/* Render content paragraphs */}
               <p className="mb-6">
                {article.content}
              </p>

              <h3 className="text-2xl font-serif font-bold text-blue-nuit mt-12 mb-6">Contexte réglementaire</h3>
              <p className="mb-6">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <ul className="list-disc pl-5 space-y-4 my-8 marker:text-dore">
                <li>Respect de la vie privée</li>
                <li>Vérification des sources</li>
                <li>Équilibre de l'information</li>
              </ul>
              <p className="mb-6">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              </p>
              <blockquote className="bg-gray-50 p-8 rounded-lg my-10 relative overflow-hidden">
                <div className="absolute top-0 left-0 text-9xl text-dore/20 font-serif -mt-8 -ml-4">"</div>
                <p className="relative z-10 text-xl font-serif text-blue-nuit italic text-center">
                  La liberté de la presse s'accompagne toujours de la responsabilité sociale du journaliste.
                </p>
              </blockquote>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default ArticleDetail;