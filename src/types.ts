export interface ProgramItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  tag: string;
  intensity: 'High' | 'Medium-High' | 'All Levels' | 'Intense';
  focus: string;
  gearRequired: string[];
}

export interface PillarItem {
  name: string;
  description: string;
  iconName: string;
}

export interface PersonaItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  idealFor: string[];
  image: string;
  accent: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'BOXING' | 'TRAINING' | 'FITNESS' | 'THE GYM' | 'COMMUNITY';
  imageUrl: string;
  aspectRatio: 'square' | 'portrait' | 'landscape';
  caption: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  content: string;
  verified: boolean;
  highlight: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}
