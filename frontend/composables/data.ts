// =====================================================================
// SHARED CLIENT-SIDE DATA LAYER
// This file is importable from both pages/ and components/
// It does NOT live in server/api/ to avoid SSR import restrictions
// =====================================================================

export interface Movie {
  id: string
  title: string
  slug: string
  description: string
  poster: string
  banner: string
  youtubeUrl: string
  trailerUrl: string
  releaseYear: number
  duration: number
  rating: number
  ageRating: string
  country: string
  language: string
  status: string
  genres: string[]
  cast: string[]
  director: string
  reviews: any[]
}

export interface Series {
  id: string
  title: string
  slug: string
  description: string
  poster: string
  banner: string
  status: string
  genres: string[]
  seasons: Array<{
    seasonNumber: number
    title: string
    episodes: Array<{
      episodeNumber: number
      title: string
      youtubeUrl: string
      duration: number
    }>
  }>
}

export const mockMovies: Movie[] = [
  {
    id: 'm1',
    title: 'Dune: Part Two',
    slug: 'dune-part-two',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    youtubeUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w',
    trailerUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w',
    releaseYear: 2024,
    duration: 166,
    rating: 8.8,
    ageRating: 'PG13',
    country: 'USA',
    language: 'English',
    status: 'PUBLISHED',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Austin Butler'],
    director: 'Denis Villeneuve',
    reviews: []
  },
  {
    id: 'm2',
    title: 'Oppenheimer',
    slug: 'oppenheimer',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II, leading to the atomic age.',
    poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    youtubeUrl: 'https://www.youtube.com/watch?v=uYPbbEs1K05',
    trailerUrl: 'https://www.youtube.com/watch?v=uYPbbEs1K05',
    releaseYear: 2023,
    duration: 180,
    rating: 8.9,
    ageRating: 'R',
    country: 'USA',
    language: 'English',
    status: 'PUBLISHED',
    genres: ['Biography', 'Drama', 'History'],
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon', 'Robert Downey Jr.'],
    director: 'Christopher Nolan',
    reviews: []
  },
  {
    id: 'm3',
    title: 'Spider-Man: Into the Spider-Verse',
    slug: 'spider-man-into-the-spider-verse',
    description: 'Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.',
    poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=1200&q=80',
    youtubeUrl: 'https://www.youtube.com/watch?v=g4Hbz2j0n0c',
    trailerUrl: 'https://www.youtube.com/watch?v=g4Hbz2j0n0c',
    releaseYear: 2018,
    duration: 117,
    rating: 8.4,
    ageRating: 'PG',
    country: 'USA',
    language: 'English',
    status: 'PUBLISHED',
    genres: ['Animation', 'Action', 'Adventure'],
    cast: ['Shameik Moore', 'Jake Johnson', 'Hailee Steinfeld', 'Mahershala Ali'],
    director: 'Bob Persichetti',
    reviews: []
  },
  {
    id: 'm4',
    title: 'Interstellar',
    slug: 'interstellar',
    description: 'When Earth becomes uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity\'s survival.',
    poster: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200&q=80',
    youtubeUrl: 'https://www.youtube.com/watch?v=zSWdZATo3cA',
    trailerUrl: 'https://www.youtube.com/watch?v=zSWdZATo3cA',
    releaseYear: 2014,
    duration: 169,
    rating: 8.7,
    ageRating: 'PG13',
    country: 'USA',
    language: 'English',
    status: 'PUBLISHED',
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    director: 'Christopher Nolan',
    reviews: []
  },
  {
    id: 'm5',
    title: 'The Dark Knight',
    slug: 'the-dark-knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    poster: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
    youtubeUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    trailerUrl: 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    releaseYear: 2008,
    duration: 152,
    rating: 9.0,
    ageRating: 'PG13',
    country: 'USA',
    language: 'English',
    status: 'PUBLISHED',
    genres: ['Action', 'Crime', 'Drama'],
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Maggie Gyllenhaal'],
    director: 'Christopher Nolan',
    reviews: []
  }
]

export const mockSeries: Series[] = [
  {
    id: 's1',
    title: 'Breaking Bad',
    slug: 'breaking-bad',
    description: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family\'s future.',
    poster: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=1200&q=80',
    status: 'PUBLISHED',
    genres: ['Crime', 'Drama', 'Thriller'],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodes: [
          { episodeNumber: 1, title: 'Pilot', youtubeUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY', duration: 58 },
          { episodeNumber: 2, title: "Cat's in the Bag...", youtubeUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY', duration: 48 },
          { episodeNumber: 3, title: "...And the Bag's in the River", youtubeUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY', duration: 48 }
        ]
      },
      {
        seasonNumber: 2,
        title: 'Season 2',
        episodes: [
          { episodeNumber: 1, title: 'Seven Thirty-Seven', youtubeUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY', duration: 47 },
          { episodeNumber: 2, title: 'Grilled', youtubeUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY', duration: 48 }
        ]
      }
    ]
  },
  {
    id: 's2',
    title: 'Stranger Things',
    slug: 'stranger-things',
    description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    poster: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=500&q=80',
    banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    status: 'PUBLISHED',
    genres: ['Drama', 'Fantasy', 'Horror'],
    seasons: [
      {
        seasonNumber: 1,
        title: 'Season 1',
        episodes: [
          { episodeNumber: 1, title: 'Chapter One: The Vanishing of Will Byers', youtubeUrl: 'https://www.youtube.com/watch?v=b9EkMc79ZSU', duration: 48 },
          { episodeNumber: 2, title: 'Chapter Two: The Weirdo on Maple Street', youtubeUrl: 'https://www.youtube.com/watch?v=b9EkMc79ZSU', duration: 55 }
        ]
      }
    ]
  }
]

export const mockComments: any[] = [
  {
    id: 'c1',
    movieId: 'm1',
    userName: 'Davron',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    content: 'Outstanding sequel! The visuals and sound design are next level. Denis Villeneuve is a master.',
    likes: 42,
    createdAt: '2026-06-21T10:00:00Z',
    replies: [
      {
        id: 'r1',
        userName: 'Elena',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
        content: "Totally agree! Hans Zimmer's soundtrack was mind-blowing.",
        createdAt: '2026-06-21T11:15:00Z'
      }
    ]
  },
  {
    id: 'c2',
    movieId: 'm1',
    userName: 'Sardor',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    content: 'It felt a bit long, but the action scenes in the second half made up for it. Timothée was amazing.',
    likes: 12,
    createdAt: '2026-06-22T08:30:00Z',
    replies: []
  }
]

export const mockReviews: any[] = [
  {
    id: 'rev1',
    movieId: 'm1',
    userName: 'CinemaCritic',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    rating: 9,
    title: 'A Monumental Achievement in Science Fiction',
    content: "Dune: Part Two is a massive cinematic spectacle that delivers on every promise. The screenplay adapts the complex politics of Herbert's book successfully while expanding on the action. The acting is phenomenal, particularly Austin Butler as Feyd-Rautha, who steals every scene he's in. A must-watch on the biggest screen possible.",
    votes: 120,
    createdAt: '2026-06-20T12:00:00Z'
  }
]
