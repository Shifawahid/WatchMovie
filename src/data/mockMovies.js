export const realMovies = [
  {
    id: 27205,
    title: "Inception",
    description:
      "A mind-bending sci-fi thriller where dream thieves plant one final idea inside a dangerous target.",
    year: "2010",
    duration: "2h 28m",
    rating: "8.8",
    genre: "Sci-Fi",
    youtubeId: "YoHD9XEInc0",
    trailerUrl: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    posterUrl: "https://img.youtube.com/vi/YoHD9XEInc0/hqdefault.jpg",
    backdropUrl: "https://img.youtube.com/vi/YoHD9XEInc0/maxresdefault.jpg"
  },
  {
    id: 157336,
    title: "Interstellar",
    description:
      "A team of explorers travels through a wormhole in space in an attempt to save humanity's future.",
    year: "2014",
    duration: "2h 49m",
    rating: "8.7",
    genre: "Adventure",
    youtubeId: "zSWdZVtXT7E",
    trailerUrl: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    posterUrl: "https://img.youtube.com/vi/zSWdZVtXT7E/hqdefault.jpg",
    backdropUrl: "https://img.youtube.com/vi/zSWdZVtXT7E/maxresdefault.jpg"
  },
  {
    id: 155,
    title: "The Dark Knight",
    description:
      "Batman faces the Joker in a crime saga that pushes Gotham to its absolute limit.",
    year: "2008",
    duration: "2h 32m",
    rating: "9.0",
    genre: "Action",
    youtubeId: "EXeTwQWrcwY",
    trailerUrl: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    posterUrl: "https://img.youtube.com/vi/EXeTwQWrcwY/hqdefault.jpg",
    backdropUrl: "https://img.youtube.com/vi/EXeTwQWrcwY/maxresdefault.jpg"
  },
  {
    id: 438631,
    title: "Dune",
    description:
      "Paul Atreides steps into a war for destiny, survival, and control of the desert planet Arrakis.",
    year: "2021",
    duration: "2h 35m",
    rating: "8.1",
    genre: "Epic",
    youtubeId: "n9xhJrPXop4",
    trailerUrl: "https://www.youtube.com/watch?v=n9xhJrPXop4",
    posterUrl: "https://img.youtube.com/vi/n9xhJrPXop4/hqdefault.jpg",
    backdropUrl: "https://img.youtube.com/vi/n9xhJrPXop4/maxresdefault.jpg"
  },
  {
    id: 76600,
    title: "Avatar: The Way of Water",
    description:
      "Jake Sully and Neytiri fight to protect their family as a new conflict reaches Pandora.",
    year: "2022",
    duration: "3h 12m",
    rating: "7.6",
    genre: "Fantasy",
    youtubeId: "d9MyW72ELq0",
    trailerUrl: "https://www.youtube.com/watch?v=d9MyW72ELq0",
    posterUrl: "https://img.youtube.com/vi/d9MyW72ELq0/hqdefault.jpg",
    backdropUrl: "https://img.youtube.com/vi/d9MyW72ELq0/maxresdefault.jpg"
  },
  {
    id: 414906,
    title: "The Batman",
    description:
      "A young Batman hunts the Riddler through a rain-soaked Gotham full of corruption.",
    year: "2022",
    duration: "2h 56m",
    rating: "7.8",
    genre: "Crime",
    youtubeId: "mqqft2x_Aa4",
    trailerUrl: "https://www.youtube.com/watch?v=mqqft2x_Aa4",
    posterUrl: "https://img.youtube.com/vi/mqqft2x_Aa4/hqdefault.jpg",
    backdropUrl: "https://img.youtube.com/vi/mqqft2x_Aa4/maxresdefault.jpg"
  }
];

export const featuredPublicMovie = realMovies[0];

export const movieCollections = {
  trending: realMovies,
  popular: [realMovies[2], realMovies[0], realMovies[4], realMovies[5]],
  topRated: [realMovies[2], realMovies[1], realMovies[0], realMovies[3]]
};
