import { ProgramItem, PillarItem, PersonaItem, GalleryItem, ReviewItem, FaqItem } from '../types';

export const GYM_INFO = {
  name: 'The Fight Zone Egypt',
  shortName: 'The Fight Zone',
  tagline: 'TRAIN LIKE A FIGHTER.',
  subTagline: 'BOXING. FITNESS. DISCIPLINE.',
  heroDescription:
    'Push your limits, sharpen your skills and build the fitness, confidence and discipline to become stronger every day.',
  location: 'New Cairo / Fifth Settlement, Egypt',
  locationDetails: 'Fifth Settlement, New Cairo, Cairo Governorate, Egypt',
  phone: '+20 128 700 5222',
  phoneRaw: '+201287005222',
  phoneHref: 'tel:+201287005222',
  whatsappUrl:
    'https://wa.me/201287005222?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20boxing%20training%20sessions%20at%20The%20Fight%20Zone%20Egypt',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Fight+Zone+Egypt+New+Cairo+Fifth+Settlement',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110574.6757682334!2d31.391696238210317!3d30.013149021571408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583c1380cba7ef%3A0xd541260e3e57140b!2sNew%20Cairo%201%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg',
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
};

export const ABOUT_PILLARS: PillarItem[] = [
  {
    name: 'Boxing Technique',
    description: 'Master stance, guard, proper punch mechanics, angles, and defensive head movement.',
    iconName: 'Shield',
  },
  {
    name: 'Fitness',
    description: 'Transform aerobic capacity, functional athletic strength, and body composition.',
    iconName: 'Flame',
  },
  {
    name: 'Conditioning',
    description: 'High-intensity interval rounds, sleds, battle ropes, and heavy bag endurance.',
    iconName: 'Activity',
  },
  {
    name: 'Strength',
    description: 'Rotational power, kinetic chain acceleration, and total body core resilience.',
    iconName: 'Dumbbell',
  },
  {
    name: 'Endurance',
    description: 'Sustain output and mental sharpness deep into intense training rounds.',
    iconName: 'Zap',
  },
  {
    name: 'Discipline',
    description: 'Consistent habit building, focus under pressure, and mental fortitude.',
    iconName: 'Target',
  },
  {
    name: 'Personal Development',
    description: 'Confidence, stress relief, and athletic self-mastery on and off the canvas.',
    iconName: 'Trophy',
  },
];

export const BOXING_PROGRAMS: ProgramItem[] = [
  {
    id: 'fundamentals',
    title: 'BOXING FUNDAMENTALS',
    subtitle: 'Stance, Footwork & Core Mechanics',
    description:
      'Learn the foundations of boxing including stance, footwork, punches, defense and movement.',
    highlights: [
      'Basic boxing guard and balance',
      'Straight punches (Jab & Cross mechanics)',
      'Basic footwork & directional movement',
      'Defensive slipping & blocking fundamentals',
    ],
    image:
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=900&auto=format&fit=crop',
    tag: 'Foundation & Skills',
    intensity: 'All Levels',
    focus: 'Technique & Motor Skills',
    gearRequired: ['Hand wraps', 'Boxing gloves (provided or personal)'],
  },
  {
    id: 'fitness',
    title: 'BOXING FITNESS',
    subtitle: 'High-Intensity Boxing Conditioning',
    description:
      'Improve your cardio, endurance, coordination and overall fitness through boxing-based training.',
    highlights: [
      'Heavy bag rhythm and stamina rounds',
      'Full-body conditioning circuits',
      'Fast-paced pad work combinations',
      'Core conditioning and rotational power',
    ],
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=900&auto=format&fit=crop',
    tag: 'Cardio & Strength',
    intensity: 'High',
    focus: 'Cardiovascular & Calorie Burn',
    gearRequired: ['Hand wraps', 'Bag gloves', 'Hydration'],
  },
  {
    id: 'technique-skills',
    title: 'TECHNIQUE & SKILLS',
    subtitle: 'Timing, Combinations & Defensive Ringcraft',
    description:
      'Develop your timing, combinations, movement and defensive skills.',
    highlights: [
      'Precision punch combination sequencing',
      'Counter-punching and timing drills',
      'Advanced head movement and distance control',
      'Pad work with active coach feedback',
    ],
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=900&auto=format&fit=crop',
    tag: 'Intermediate & Skills',
    intensity: 'Medium-High',
    focus: 'Precision & Reaction Time',
    gearRequired: ['Hand wraps', '14oz/16oz boxing gloves', 'Mouthguard (optional)'],
  },
  {
    id: 'advanced',
    title: 'ADVANCED TRAINING',
    subtitle: 'Performance, Ring Strategy & Peak Conditioning',
    description:
      'For experienced athletes looking to improve their performance and take their boxing to another level.',
    highlights: [
      'High-tempo sparring drills and partner tactical work',
      'Complex defensive transitions and counter-attacks',
      'Fight-pace metabolic conditioning',
      'Athletic strength & velocity development',
    ],
    image:
      'https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=900&auto=format&fit=crop',
    tag: 'Performance',
    intensity: 'Intense',
    focus: 'Ring Strategy & Peak Athletics',
    gearRequired: ['Custom hand wraps', '16oz sparring gloves', 'Headgear & Mouthguard'],
  },
];

export const CONDITIONING_PILLARS = [
  {
    title: 'CARDIO',
    description: 'High-output interval training to elevate aerobic capacity and recovery rate between rounds.',
    stat: 'VO2 Max & Aerobic Base',
  },
  {
    title: 'STRENGTH',
    description: 'Developing explosive hips, rotational core velocity, and joint stability under load.',
    stat: 'Kinetic Chain Power',
  },
  {
    title: 'ENDURANCE',
    description: 'Muscular stamina and oxygen efficiency to maintain sharp output deep into sessions.',
    stat: 'Lactate Threshold',
  },
  {
    title: 'SPEED',
    description: 'Fast twitch recruitment for snap punches, rapid guard resets, and instant reaction time.',
    stat: 'Neuromuscular Velocity',
  },
  {
    title: 'AGILITY',
    description: 'Multi-directional footwork, pivot control, and spatial awareness on the canvas.',
    stat: 'Footwork & Balance',
  },
  {
    title: 'CONDITIONING',
    description: 'Battle-tested mental toughness and full-body resilience built through structured work.',
    stat: 'Fight-Ready Capacity',
  },
];

export const WHO_CAN_TRAIN: PersonaItem[] = [
  {
    id: 'beginners',
    title: 'BEGINNERS',
    tagline: 'Start from the Ground Up',
    description:
      'Never boxed before? Start with the fundamentals and build your skills step by step.',
    idealFor: [
      'Complete newcomers to boxing',
      'Learning correct form from day one',
      'Building a strong physical foundation',
      'Guided step-by-step coaching',
    ],
    image:
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800&auto=format&fit=crop',
    accent: '#DC2626',
  },
  {
    id: 'fitness-enthusiasts',
    title: 'FITNESS ENTHUSIASTS',
    tagline: 'The Ultimate Conditioning Workout',
    description:
      'Use boxing-based training to improve your fitness, endurance and conditioning.',
    idealFor: [
      'Anyone bored of monotonous gym workouts',
      'High-calorie burn and lean conditioning',
      'Relieving daily work and life stress',
      'Full body athletic transformation',
    ],
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
    accent: '#EF4444',
  },
  {
    id: 'experienced-boxers',
    title: 'EXPERIENCED BOXERS',
    tagline: 'Refine, Sharpen & Push Limits',
    description:
      'Keep developing your technique, conditioning and performance.',
    idealFor: [
      'Practitioners with prior combat background',
      'Sharpening combination flow and counter timing',
      'Demanding athletic conditioning',
      'Technical sparring and ringcraft development',
    ],
    image:
      'https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=800&auto=format&fit=crop',
    accent: '#B91C1C',
  },
];

export const EXPERIENCE_ASPECTS = [
  {
    title: 'Heavy Bag Line',
    description: 'Heavy leather bags for power development, rhythm, combinations, and round endurance.',
    image:
      'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Coaching Pad Work',
    description: 'One-on-one and structured focus mitt drills with coaches refining angles and defense.',
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Conditioning & Power',
    description: 'Sleds, kettlebells, medicine balls, and sprint lanes tailored for combat athletes.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Boxing Drills & Footwork',
    description: 'Agility ladders, shadowboxing mirrors, pivot drills, and distance awareness.',
    image:
      'https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Motivating Atmosphere',
    description: 'A focused, high-energy environment where everyone is here to put in real work.',
    image:
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Quality Equipment',
    description: 'Premium gloves, wraps, timer rings, and well-maintained training gear.',
    image:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Heavy Bag Power Drills',
    category: 'BOXING',
    imageUrl:
      'https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'portrait',
    caption: 'High-intensity heavy bag combinations and power striking in New Cairo.',
  },
  {
    id: 'g2',
    title: 'Coach Focus Mitt Work',
    category: 'TRAINING',
    imageUrl:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'landscape',
    caption: 'Sharpening precision, timing, and defensive slips on the pads.',
  },
  {
    id: 'g3',
    title: 'Athletic Conditioning Floor',
    category: 'FITNESS',
    imageUrl:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'square',
    caption: 'Building the engine with kettlebell complexes and explosive power work.',
  },
  {
    id: 'g4',
    title: 'Shadowboxing & Footwork',
    category: 'BOXING',
    imageUrl:
      'https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'portrait',
    caption: 'Mastering head movement, stance balance, and rhythm.',
  },
  {
    id: 'g5',
    title: 'The Training Facility',
    category: 'THE GYM',
    imageUrl:
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'landscape',
    caption: 'Purpose-built boxing training zone equipped for serious athletes in Fifth Settlement.',
  },
  {
    id: 'g6',
    title: 'Group Boxing Circuit',
    category: 'COMMUNITY',
    imageUrl:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'landscape',
    caption: 'High energy group rounds pushing each other through every interval.',
  },
  {
    id: 'g7',
    title: 'Hand Wrapping & Preparation',
    category: 'BOXING',
    imageUrl:
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'square',
    caption: 'Every workout begins with discipline, proper wrapping, and mental readiness.',
  },
  {
    id: 'g8',
    title: 'Endurance & Core Conditioning',
    category: 'FITNESS',
    imageUrl:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'portrait',
    caption: 'Strengthening the core kinetic chain for rotational power and stamina.',
  },
  {
    id: 'g9',
    title: 'Focused Training Environment',
    category: 'THE GYM',
    imageUrl:
      'https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?q=80&w=900&auto=format&fit=crop',
    aspectRatio: 'landscape',
    caption: 'No distractions. Just pure training, great coaches, and real athletic progress.',
  },
];

// Editable real customer reviews structure (verified placeholders for Google Reviews)
export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Ahmed M.',
    role: 'Boxing Member',
    rating: 5,
    date: 'Verified Member',
    highlight: 'Real boxing technique and intense fitness combined',
    content:
      'Best boxing training facility in New Cairo. The coaches actually take the time to teach proper stance and footwork instead of just rushing through cardio. The atmosphere pushes you to give 100%.',
    verified: true,
  },
  {
    id: 'r2',
    author: 'Youssef K.',
    role: 'Fitness & Conditioning Member',
    rating: 5,
    date: 'Verified Member',
    highlight: 'Clean facility, professional atmosphere, great coaching',
    content:
      'Started as a complete beginner with zero combat experience. The fundamentals program broke everything down clearly. My cardio and strength have reached a completely new level.',
    verified: true,
  },
  {
    id: 'r3',
    author: 'Nour S.',
    role: 'Boxing Member',
    rating: 5,
    date: 'Verified Member',
    highlight: 'Motivating coaches and high-energy sessions',
    content:
      'The Fight Zone is serious training without the intimidation. Everyone is respectful, focused, and dedicated. You leave every session feeling exhausted and accomplished.',
    verified: true,
  },
  {
    id: 'r4',
    author: 'Omar T.',
    role: 'Advanced Training',
    rating: 5,
    date: 'Verified Member',
    highlight: 'Top notch pad work and conditioning in Fifth Settlement',
    content:
      'If you live in New Cairo or 5th Settlement and want real boxing training, this is the place. High quality equipment, great pad work, and hard conditioning.',
    verified: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'I have never boxed before. Can I start training at The Fight Zone?',
    answer:
      'Yes, absolutely. Our Boxing Fundamentals program is designed specifically for beginners with no prior martial arts or boxing experience. Coaches will teach you stance, footwork, punch mechanics, and defense from the ground up.',
    category: 'General',
  },
  {
    question: 'What do I need to bring to my first training session?',
    answer:
      'Wear comfortable athletic sportswear and training shoes. Bring a water bottle and a sweat towel. Hand wraps and boxing gloves can be provided for your initial trial session, or you can bring your own gear.',
    category: 'Preparation',
  },
  {
    question: 'Is boxing training good for general weight loss and fitness?',
    answer:
      'Boxing is one of the most effective full-body conditioning workouts available. It combines high-intensity interval cardio with functional strength, core rotation, and endurance, burning significant calories while building lean muscle.',
    category: 'Fitness',
  },
  {
    question: 'Where is The Fight Zone located in New Cairo?',
    answer:
      'We are located in New Cairo / Fifth Settlement, Egypt. You can contact us on WhatsApp (+20 128 700 5222) or click "Get Directions" on our map for the exact pin and arrival assistance.',
    category: 'Location',
  },
  {
    question: 'How do I book my first session or inquire about training?',
    answer:
      'You can reach us directly via WhatsApp at +20 128 700 5222 or call us directly. Our team will guide you through current training times, introductory sessions, and answer any questions.',
    category: 'Booking',
  },
];
