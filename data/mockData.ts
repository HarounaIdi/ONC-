import { Article, Mission, TeamMember } from '../types';

// Images sources from Unsplash focused on Journalism, Media, Law, and Meetings
export const articles: Article[] = [
  {
    id: 1,
    title: "Lancement de la plateforme numérique de monitoring des médias",
    excerpt: "Dans le cadre de la modernisation de ses outils, l'ONC se dote d'un système de surveillance numérique capable d'analyser les contenus audiovisuels en temps réel sur l'ensemble du territoire.",
    content: "L'Observatoire National de la Communication franchit un cap majeur dans sa mission de régulation avec l'inauguration ce mardi de son nouveau centre de monitoring. Équipé de technologies de pointe, ce centre permet l'enregistrement et l'analyse simultanée de plus de 50 chaînes de radio et de télévision.\n\nCe dispositif vise non seulement à veiller au respect des cahiers des charges, mais aussi à garantir un accès équitable aux médias pour l'ensemble des acteurs sociopolitiques. « C'est un outil au service de la démocratie qui nous permettra d'être plus réactifs face aux dérapages éventuels, notamment les discours de haine », a déclaré le Président de l'ONC.",
    date: "15 Octobre 2023",
    category: "Technologie",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80" // Server room / tech
  },
  {
    id: 2,
    title: "Atelier de formation sur l'éthique journalistique en période de crise",
    excerpt: "Plus de 50 journalistes formés sur les bonnes pratiques et la responsabilité sociale des médias dans le traitement de l'information sensible.",
    content: "Organisé en partenariat avec les associations de presse, cet atelier de deux jours a réuni des professionnels des médias publics et privés. Les modules ont porté sur la vérification des faits (fact-checking), la protection des sources et le traitement équilibré de l'information.\n\nLes participants ont travaillé sur des cas pratiques liés à l'actualité récente, soulignant l'importance de ne pas diffuser d'images choquantes ou portant atteinte à la dignité humaine sans contexte approprié.",
    date: "10 Octobre 2023",
    category: "Formation",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80" // Conference / Training
  },
  {
    id: 3,
    title: "Communiqué : Rappel à l'ordre concernant la publicité clandestine",
    excerpt: "L'ONC constate une recrudescence de publicités non identifiées dans les émissions de divertissement et rappelle les dispositions légales en vigueur.",
    content: "Il a été donné à l'Observatoire de constater que plusieurs chaînes de télévision diffusent des placements de produits sans les mentions obligatoires requises par la loi sur la publicité. Cette pratique constitue une violation des droits des consommateurs et une concurrence déloyale.\n\nL'ONC enjoint aux directeurs de publication de veiller scrupuleusement à la séparation distincte entre contenu éditorial et contenu commercial, sous peine de sanctions administratives.",
    date: "05 Octobre 2023",
    category: "Régulation",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80" // Gavel / Law
  },
  {
    id: 4,
    title: "Rencontre avec les responsables des médias en ligne",
    excerpt: "Échanges fructueux sur l'application du nouveau code de la presse aux supports numériques et réseaux sociaux.",
    content: "Face à l'explosion du nombre de médias en ligne, une régulation adaptée est nécessaire. Cette rencontre a permis de définir les modalités d'octroi de la carte de presse aux web-journalistes et de discuter de la responsabilité des éditeurs de contenu en ligne face aux commentaires des internautes.",
    date: "28 Septembre 2023",
    category: "Numérique",
    imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80" // Laptop / Digital
  },
  {
    id: 5,
    title: "Rapport annuel 2022 sur l'état de la liberté de la presse",
    excerpt: "Publication du rapport annuel dressant le bilan des activités de régulation et l'état des lieux du paysage médiatique nigérien.",
    content: "Le rapport note une amélioration globale du professionnalisme, bien que des défis subsistent en matière de viabilité économique des entreprises de presse. L'ONC formule plusieurs recommandations à l'endroit de l'État pour un meilleur soutien au secteur.",
    date: "15 Septembre 2023",
    category: "Institutionnel",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80" // Report / Writing
  },
  {
    id: 6,
    title: "Audience avec le Représentant de l'UNESCO",
    excerpt: "Renforcement de la coopération internationale pour le développement des médias communautaires.",
    content: "Le Président de l'ONC a reçu ce matin le représentant résident de l'UNESCO. Les discussions ont porté sur le soutien aux radios communautaires, vecteurs essentiels d'information en zones rurales.",
    date: "01 Septembre 2023",
    category: "Coopération",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80" // Handshake / Meeting
  }
];

export const missions: Mission[] = [
    {
      id: 1,
      title: "Liberté de la Presse",
      description: "Garantir et protéger l'exercice de la liberté de la presse et de la communication sous toutes ses formes (écrite, audiovisuelle, électronique), conformément à la Constitution.",
      icon: 'Shield'
    },
    {
      id: 2,
      title: "Éthique et Déontologie",
      description: "Veiller au respect scrupuleux des règles d'éthique et de déontologie par les professionnels des médias, afin d'assurer une information de qualité, vérifiée et respectueuse des citoyens.",
      icon: 'Eye'
    },
    {
      id: 3,
      title: "Accès Équitable",
      description: "Assurer l'accès équitable et le pluralisme de l'information pour les partis politiques, les syndicats et la société civile, particulièrement sur les médias de service public.",
      icon: 'Scale'
    },
    {
      id: 4,
      title: "Protection des Publics",
      description: "Protéger l'enfance et l'adolescence contre les contenus préjudiciables, et veiller à la dignité de la personne humaine dans les programmes diffusés.",
      icon: 'Users'
    },
    {
      id: 5,
      title: "Régulation Technique",
      description: "Participer à l'attribution des fréquences et veiller à la qualité technique des signaux de radiodiffusion sonore et télévisuelle sur le territoire.",
      icon: 'Radio'
    },
    {
      id: 6,
      title: "Formation et Études",
      description: "Promouvoir la formation continue des journalistes et mener des études prospectives sur l'évolution du paysage médiatique et numérique.",
      icon: 'BookOpen'
    }
];

export const teamMembers: TeamMember[] = [
    { id: 1, name: "Dr. Sani Kabir", role: "Président", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80" },
    { id: 2, name: "Mme. Amina Diallo", role: "Vice-Présidente", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" },
    { id: 3, name: "M. Moussa Ibrahim", role: "Rapporteur Général", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80" },
    { id: 4, name: "Mme. Fatouma Zara", role: "Secrétaire Générale", imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" },
];