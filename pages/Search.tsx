import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import { articles, missions, teamMembers } from '../data/mockData';
import { Article, Mission, TeamMember } from '../types';
import { Search as SearchIcon, FileText, Target, User, ArrowLeft } from 'lucide-react';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [articleResults, setArticleResults] = useState<Article[]>([]);
  const [missionResults, setMissionResults] = useState<Mission[]>([]);
  const [memberResults, setMemberResults] = useState<TeamMember[]>([]);

  useEffect(() => {
    if (!query) {
      setArticleResults([]);
      setMissionResults([]);
      setMemberResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();

    setArticleResults(articles.filter(a => 
      a.title.toLowerCase().includes(lowerQuery) || 
      a.excerpt.toLowerCase().includes(lowerQuery) ||
      a.content.toLowerCase().includes(lowerQuery)
    ));

    setMissionResults(missions.filter(m => 
      m.title.toLowerCase().includes(lowerQuery) || 
      m.description.toLowerCase().includes(lowerQuery)
    ));

    setMemberResults(teamMembers.filter(t => 
      t.name.toLowerCase().includes(lowerQuery) || 
      t.role.toLowerCase().includes(lowerQuery)
    ));

  }, [query]);

  const hasResults = articleResults.length > 0 || missionResults.length > 0 || memberResults.length > 0;

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-blue-nuit mb-8 transition-colors">
            <ArrowLeft size={18} className="mr-2" /> Retour à l'accueil
          </Link>
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-blue-nuit mb-4">Résultats de recherche</h1>
            <p className="text-gray-600">
              Résultats pour : <span className="font-semibold text-dore">"{query}"</span>
            </p>
          </div>
        </FadeIn>

        {!hasResults && query && (
          <FadeIn>
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <SearchIcon size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">Aucun résultat trouvé pour votre recherche.</p>
              <p className="text-gray-400 mt-2">Essayez d'autres mots-clés ou vérifiez l'orthographe.</p>
            </div>
          </FadeIn>
        )}

        {hasResults && (
          <div className="space-y-12">
            {/* Articles */}
            {articleResults.length > 0 && (
              <FadeIn delay={100}>
                <h2 className="text-xl font-bold text-blue-nuit mb-4 flex items-center gap-2">
                  <FileText className="text-dore" size={20} /> Actualités ({articleResults.length})
                </h2>
                <div className="grid gap-6">
                  {articleResults.map(article => (
                    <Link key={article.id} to={`/article/${article.id}`} className="block bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h3 className="text-lg font-bold text-blue-nuit mb-2">{article.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{article.excerpt}</p>
                      <span className="text-xs text-gray-400">{article.date}</span>
                    </Link>
                  ))}
                </div>
              </FadeIn>
            )}

            {/* Missions */}
            {missionResults.length > 0 && (
              <FadeIn delay={200}>
                <h2 className="text-xl font-bold text-blue-nuit mb-4 flex items-center gap-2">
                  <Target className="text-dore" size={20} /> Missions ({missionResults.length})
                </h2>
                <div className="grid gap-4">
                  {missionResults.map(mission => (
                    <div key={mission.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-dore">
                      <h3 className="text-lg font-bold text-gray-900">{mission.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{mission.description}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            )}

             {/* Team */}
             {memberResults.length > 0 && (
              <FadeIn delay={300}>
                <h2 className="text-xl font-bold text-blue-nuit mb-4 flex items-center gap-2">
                  <User className="text-dore" size={20} /> Gouvernance ({memberResults.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {memberResults.map(member => (
                    <div key={member.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
                      <img src={member.imageUrl} alt={member.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <h3 className="font-bold text-gray-900">{member.name}</h3>
                        <p className="text-xs text-gray-500 uppercase">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;