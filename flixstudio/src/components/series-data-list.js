const series = [
  {
    _id: 1,
    title: "Stranger Things",
    imageUrl: "/stranger.jpg",
    year: 2016,
    duration: "42–150m (per episode)",
    badge: "HD",
    description:
      "In 1980s Indiana, a group of young friends witness supernatural forces and government coverups while searching for a missing friend, leading them to uncover a telekinetic girl and a dimension called the 'Upside Down'.",
    director: "The Duffer Brothers (Creators/Showrunners)",
    cast: "Winona Ryder, David Harbour, Finn Wolfhard, Millie Bobby Brown, Gaten Matarazzo, Caleb McLaughlin, Noah Schnapp",
    episodes: [
      { episodeNumber: 1, title: "The Vanishing of Will Byers", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "The Weirdo on Maple Street", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 2,
    title: "The Witcher",
    imageUrl: "/witcher.jpeg",
    year: 2019,
    duration: "8 episodes (per season)",
    badge: "HD",
    description:
      "Geralt of Rivia, a monster hunter known as a witcher, struggles to find his place in a world where people are often more wicked than the beasts he hunts.",
    director: "Lauren Schmidt Hissrich (Creator/Showrunner)",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan, Joey Batey, MyAnna Buring",
    episodes: [
      { episodeNumber: 1, title: "The End's Beginning", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "Four Marks", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 3,
    title: "Money Heist (La Casa de Papel)",
    imageUrl: "/money.jpg",
    year: 2017,
    duration: "40–70m (per episode)",
    badge: "HD",
    description:
      "A criminal mastermind called 'The Professor' recruits eight thieves to carry out a grand heist on Spain’s Royal Mint while holding hostages inside and manipulating the police from outside.",
    director: "Álex Pina (Creator)",
    cast: "Álvaro Morte, Úrsula Corberó, Itziar Ituño, Pedro Alonso, Jaime Lorente, Esther Acebo",
    episodes: [
      { episodeNumber: 1, title: "Do as Planned", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "Lethal Negligence", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 4,
    title: "Game of Thrones",
    imageUrl: "/got.jpg",
    year: 2011,
    duration: "60m (per episode)",
    badge: "HD",
    description:
      "Noble families war for control over the Seven Kingdoms of Westeros while an ancient threat returns in the North. Power, betrayal, and destiny collide in one of history's greatest sagas.",
    director: "David Benioff, D. B. Weiss",
    cast: "Emilia Clarke, Kit Harington, Peter Dinklage, Lena Headey, Sophie Turner, Maisie Williams",
    episodes: [
      { episodeNumber: 1, title: "Winter Is Coming", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "The Kingsroad", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 5,
    title: "Breaking Bad",
    imageUrl: "/break.jpg",
    year: 2008,
    duration: "62 episodes total",
    badge: "HD",
    description:
      "Walter White, a mild-mannered chemistry teacher diagnosed with cancer, turns to manufacturing meth to secure his family’s future. His criminal transformation spirals into chaos.",
    director: "Vince Gilligan (Creator)",
    cast: "Bryan Cranston, Aaron Paul, Anna Gunn, Dean Norris, Bob Odenkirk, Betsy Brandt",
    episodes: [
      { episodeNumber: 1, title: "Pilot", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "Cat's in the Bag...", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 6,
    title: "Loki",
    imageUrl: "/loki.jpg",
    year: 2021,
    duration: "6 episodes per season",
    badge: "4K",
    description:
      "The God of Mischief ventures within the Time Variance Authority, confronting multiple timelines, alternate selves, and the mystery of free will in the multiverse.",
    director: "Michael Waldron (Creator)",
    cast: "Tom Hiddleston, Owen Wilson, Sophia Di Martino, Jonathan Majors, Gugu Mbatha-Raw",
    episodes: [
      { episodeNumber: 1, title: "Glorious Purpose", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "The Variant", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 7,
    title: "The Boys",
    imageUrl: "/boy.jpg",
    year: 2019,
    duration: "60m (per episode)",
    badge: "HD",
    description:
      "In a world where superheroes abuse their power, a group of vigilantes known as 'The Boys' aim to expose the truth about the powerful corporation that controls them.",
    director: "Eric Kripke (Creator)",
    cast: "Karl Urban, Jack Quaid, Antony Starr, Erin Moriarty, Dominique McElligott, Karen Fukuhara",
    episodes: [
      { episodeNumber: 1, title: "The Name of the Game", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "Cherry", videoUrl: "/videos/trailer.mp4" }
    ]
  },
  {
    _id: 8,
    title: "Peaky Blinders",
    imageUrl: "/peak.jpg",
    year: 2013,
    duration: "55m (per episode)",
    badge: "HD",
    description:
      "Set in post–World War I Birmingham, the Shelby crime family rises to power while facing threats from rival gangs, political revolutionaries, and the law.",
    director: "Steven Knight (Creator)",
    cast: "Cillian Murphy, Paul Anderson, Helen McCrory, Tom Hardy, Sophie Rundle, Sam Neill",
    episodes: [
      { episodeNumber: 1, title: "Episode 1", videoUrl: "/videos/trailer.mp4" },
      { episodeNumber: 2, title: "Episode 2", videoUrl: "/videos/trailer.mp4" }
    ]
  }
];

export default series;
