export interface Movie {
  id: string;
  title: string;
  rating: number;
  genre: string;
  duration: string;
  language: string;
  poster: string;
  description: string;
  price: number;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Cyber Chronicles",
    rating: 4.8,
    genre: "Sci-Fi / Action",
    duration: "2h 15m",
    language: "English",
    poster: "https://images.unsplash.com/photo-1764258560163-198782335017?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwYWN0aW9uJTIwbW92aWUlMjBwb3N0ZXIlMjBuZW9uJTIwZGFya3xlbnwxfHx8fDE3NzAwOTUwMTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "In a neon-soaked future, a rogue detective uncovers a conspiracy that threatens to rewrite reality itself.",
    price: 15.00
  },
  {
    id: "2",
    title: "Stellar Odyssey",
    rating: 4.5,
    genre: "Adventure / Space",
    duration: "2h 30m",
    language: "English",
    poster: "https://images.unsplash.com/photo-1690906379371-9513895a2615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBzcGFjZSUyMG1vdmllJTIwcG9zdGVyJTIwY2luZW1hdGljfGVufDF8fHx8MTc3MDA5NTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    price: 18.50
  },
  {
    id: "3",
    title: "Neon City Justice",
    rating: 4.2,
    genre: "Action / Thriller",
    duration: "1h 55m",
    language: "English",
    poster: "https://images.unsplash.com/photo-1628763228722-b11a9c545ed7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBtb3ZpZSUyMHBvc3RlciUyMG5lb24lMjBjaXR5fGVufDF8fHx8MTc3MDA5NTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A cybernetically enhanced vigilante fights to clean up the streets of a corrupt metropolis.",
    price: 14.00
  },
  {
    id: "4",
    title: "The Last Guardian",
    rating: 4.7,
    genre: "Fantasy / Epic",
    duration: "2h 45m",
    language: "English",
    poster: "https://images.unsplash.com/photo-1657182688701-6aa33db9191a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYWR2ZW50dXJlJTIwbW92aWUlMjBwb3N0ZXIlMjBlcGljfGVufDF8fHx8MTc3MDA5NTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "An ancient warrior awakens to defend the realm against a rising darkness that consumes everything.",
    price: 16.00
  },
  {
    id: "5",
    title: "Velocity Max",
    rating: 4.3,
    genre: "Action / Racing",
    duration: "1h 50m",
    language: "English",
    poster: "https://images.unsplash.com/photo-1626963622226-3ecac5613f81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcmhlcm8lMjBtb3ZpZSUyMHBvc3RlciUyMGR5bmFtaWMlMjBsaWdodGluZ3xlbnwxfHx8fDE3NzAwOTUwMTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "High-stakes street racing meets corporate espionage in this adrenaline-fueled joyride.",
    price: 13.50
  }
];
