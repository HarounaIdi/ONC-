export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  imageUrl: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Mission {
  id: number;
  title: string;
  description: string;
  icon: 'Scale' | 'Eye' | 'Shield' | 'Users' | 'Radio' | 'BookOpen';
}