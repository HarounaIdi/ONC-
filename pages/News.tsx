import React from 'react';
import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import { articles } from '../data/mockData';

const News: React.FC = () => {
  return (
    <div className="bg-background min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-20">
             <span className="text-dore font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Information</span>
            <h1 className="text-5xl md:text-6xl font-serif font-medium text-blue-nuit mb-6">Actualités & Communiqués</h1>
            <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg leading-relaxed">
              Retrouvez toutes les dernières informations, les décisions de régulation et les activités de l'ONC.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((article, idx) => (
            <FadeIn key={article.id} delay={idx * 50}>
               <Link to={`/article/${article.id}`} className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all duration-500 flex flex-col h-full border border-gray-100">
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white text-blue-nuit text-[0.6rem] font-bold uppercase tracking-widest px-3 py-1.5 shadow-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="mb-6">
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">{article.date}</span>
                      <h3 className="text-xl font-serif font-bold text-gray-900 mt-3 mb-4 group-hover:text-blue-nuit transition-colors line-clamp-2 leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed font-light line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-auto pt-6 border-t border-gray-50">
                      <span className="text-blue-nuit text-xs font-bold uppercase tracking-widest group-hover:text-dore transition-colors">Lire la suite &rarr;</span>
                    </div>
                  </div>
                </Link>
            </FadeIn>
          ))}
        </div>
        
        {/* Pagination Mock */}
        <div className="mt-20 flex justify-center space-x-2">
          <button className="px-6 py-2 border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500 bg-white hover:bg-gray-50 disabled:opacity-50 transition-colors">Précédent</button>
          <button className="px-4 py-2 border border-blue-nuit bg-blue-nuit text-white text-xs font-bold rounded-sm">1</button>
          <button className="px-4 py-2 border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 text-xs font-bold rounded-sm transition-colors">2</button>
          <button className="px-4 py-2 border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 text-xs font-bold rounded-sm transition-colors">3</button>
          <button className="px-6 py-2 border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500 bg-white hover:bg-gray-50 transition-colors">Suivant</button>
        </div>
      </div>
    </div>
  );
};

export default News;