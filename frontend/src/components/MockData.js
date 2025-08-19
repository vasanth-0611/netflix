// Mock data for Netflix clone
export const mockMovies = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    backdrop: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    year: 2016,
    rating: "TV-14",
    genre: "Sci-Fi & Horror",
    trailerUrl: "https://www.youtube.com/watch?v=b9EkMc79ZSU",
    featured: true
  },
  {
    id: 2,
    title: "The Crown",
    description: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    backdrop: "https://image.tmdb.org/t/p/original/1M876KPjulVwppEpldhdc8V4o68.jpg",
    poster: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg",
    year: 2016,
    rating: "TV-MA",
    genre: "Drama"
  },
  {
    id: 3,
    title: "Wednesday",
    description: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.",
    backdrop: "https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
    poster: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    year: 2022,
    rating: "TV-14",
    genre: "Comedy & Horror"
  },
  {
    id: 4,
    title: "Squid Game",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.",
    backdrop: "https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
    poster: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
    year: 2021,
    rating: "TV-MA",
    genre: "Thriller"
  },
  {
    id: 5,
    title: "The Witcher",
    description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    backdrop: "https://image.tmdb.org/t/p/original/7HrvdaHnmr4cIgKhoyJyKEsllao.jpg",
    poster: "https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg",
    year: 2019,
    rating: "TV-MA",
    genre: "Fantasy"
  },
  {
    id: 6,
    title: "Money Heist",
    description: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
    backdrop: "https://image.tmdb.org/t/p/original/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    poster: "https://image.tmdb.org/t/p/w500/MoEKaPFHAyyNOGGaN7VG7VbKSb.jpg",
    year: 2017,
    rating: "TV-MA",
    genre: "Crime"
  }
];

export const mockCategories = [
  {
    id: 'trending',
    title: 'Trending Now',
    movies: mockMovies.slice(0, 6)
  },
  {
    id: 'netflix-originals',
    title: 'Netflix Originals',
    movies: mockMovies.slice(1, 5)
  },
  {
    id: 'top-rated',
    title: 'Top Rated',
    movies: mockMovies.slice(2, 6)
  },
  {
    id: 'action',
    title: 'Action & Adventure',
    movies: mockMovies.slice(0, 4)
  }
];

export const mockProfiles = [
  {
    id: 1,
    name: 'John',
    avatar: 'https://occ-0-1009-2219.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABVxuRB932hvre-XP0D8b8Ub0cGvdTIOG-4yP1Y8P1H9B94dyhFbaP6CVw3JJD2JVa9JL49CbGd1Z-V4K-.png'
  },
  {
    id: 2,
    name: 'Sarah',
    avatar: 'https://occ-0-1009-2219.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABc3QGYiBKbqx_zGZMG7o9xHE4T4Po-CSRsROECEfg4AxKe6KiLUv_RFNUp_Pg16qU7h7I8hKU7AtG2sZXBaWa8smGE8oo3Ktpbq_zQUTUUaLknmdWW1yPK2TLjDx6aSQ-fhKlHEsb9JcBVBq3fg5.png'
  },
  {
    id: 3,
    name: 'Kids',
    avatar: 'https://occ-0-1009-2219.1.nflxso.net/dnm/api/v6/K6hjPJd6cR6FpVELC5Pd6ovHRSk/AAAABR7aYl5qUx5FZEqVf9Jp7wQ30k2xOAwJKStxJ3M0w-qgEhGSSw0RxCzFsuZZQFrqSD7nhKGCHGEPEWdSGfbEGp7V0IkyFdW6UF0.png'
  }
];

export const featuredContent = mockMovies[0];