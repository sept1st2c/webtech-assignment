const comicsData = [
  {
    id: "001",
    title: "Stellar Guardians: Dawn of Heroes",
    publisher: "Apex Comics",
    price: 4.99,
    genre: "Superhero",
    releaseDate: "2024-11-15",
    creators: "Written by Sarah Chen, Art by Marcus Reynolds",
    description:
      "When an ancient cosmic entity threatens to unravel the fabric of reality, Earth's mightiest heroes must unite like never before. The Stellar Guardians face their greatest challenge as they discover that the true power to save the universe lies not in their abilities, but in their unity. An epic saga that redefines what it means to be a hero.",
    synopsis:
      "The universe stands on the brink of annihilation. From the farthest reaches of space comes Entropy, a being of pure destructive force that has consumed countless galaxies. Now, it has set its sights on Earth. Commander Stella Nova must assemble a team of the most powerful beings in existence - but can they overcome their differences in time to save reality itself?",
    coverImage:
      "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    featured: true,
    newRelease: true,
  },
  {
    id: "002",
    title: "Shadow Knight: Vengeance Rising",
    publisher: "Titan Press",
    price: 3.99,
    genre: "Superhero",
    releaseDate: "2024-11-10",
    creators: "Written by James Morrison, Art by Elena Volkov",
    description:
      "Metro City's darkest protector returns in this gripping tale of justice and revenge. When a new criminal syndicate threatens everything he holds dear, the Shadow Knight must delve deeper into the darkness than ever before. But how far can a hero go before becoming the very thing he fights against?",
    synopsis:
      'Damien Cross thought he had seen the worst of humanity. As the Shadow Knight, he has spent years cleaning up the streets of Metro City. But when the mysterious crime lord known only as "The Architect" begins a campaign of terror, Damien discovers a conspiracy that reaches into his own past. The line between hero and vigilante has never been thinner.',
    coverImage:
      "https://images.unsplash.com/photo-1635805737707-575885ab0b5d?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #1a1a1a 0%, #434343 100%)",
    featured: true,
    popular: true,
  },
  {
    id: "003",
    title: "Quantum Tales: Time Paradox",
    publisher: "Nova Editions",
    price: 4.49,
    genre: "Sci-Fi",
    releaseDate: "2024-11-08",
    creators: "Written by Dr. Alex Kimura, Art by Yuki Tanaka",
    description:
      "Time is not a line, but a web of infinite possibilities. Dr. Quantum discovers the hard way that every choice creates ripples across dimensions. A mind-bending journey through time and space where the laws of physics are mere suggestions and reality is negotiable.",
    synopsis:
      "Physicist Dr. Emma Quantum accidentally creates a device that allows her to traverse the timestream. But each jump creates fractures in reality, spawning alternate timelines where her greatest triumphs become her darkest failures. Now she must race against time itself to prevent a catastrophic temporal collapse that could erase all of existence.",
    coverImage:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    featured: true,
    popular: true,
  },
  {
    id: "004",
    title: "Mystic Realms: The Awakening",
    publisher: "Nova Editions",
    price: 4.99,
    genre: "Fantasy",
    releaseDate: "2024-10-30",
    creators: "Written by Isabella Stone, Art by Feng Liu",
    description:
      "Magic has returned to the modern world, and with it, ancient evils long thought destroyed. Young mage Aria Moonweaver must master her newfound powers while uncovering the truth about her mysterious heritage. The fate of both the mundane and magical worlds hangs in the balance.",
    synopsis:
      "Aria always knew she was different, but discovering she's the last descendant of the Archmages was not on her college bingo card. Now, as the barriers between the magical and mundane worlds crumble, she must learn to harness powers she barely understands. With only a cryptic prophecy and a sarcastic familiar to guide her, Aria must prevent an ancient sorcerer from plunging both worlds into eternal darkness.",
    coverImage:
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    newRelease: true,
  },
  {
    id: "005",
    title: "Cyber Ronin: Neon Nights",
    publisher: "Apex Comics",
    price: 3.99,
    genre: "Sci-Fi",
    releaseDate: "2024-10-25",
    creators: "Written by Kenji Matsuda, Art by Akira Sato",
    description:
      "In the neon-soaked streets of New Tokyo 2089, a cybernetically enhanced warrior seeks redemption for past sins. But in a world where humanity and technology blur, what does it mean to be truly human? A stylish cyberpunk thriller that cuts deep.",
    synopsis:
      "Hiro Tanaka was once the deadliest corporate assassin in New Tokyo. Now, with his neural implants degrading and his past catching up to him, he takes one last job: protect a young hacker who has uncovered a conspiracy that could crash the entire global network. Armed with a plasma katana and obsolete tech, Hiro must face his former employers in a battle that will determine the future of human consciousness.",
    coverImage:
      "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    popular: true,
  },
  {
    id: "006",
    title: "The Architects: Foundation",
    publisher: "Titan Press",
    price: 5.99,
    genre: "Sci-Fi",
    releaseDate: "2024-10-20",
    creators: "Written by Victoria Blake, Art by Omar Hassan",
    description:
      "Humanity's greatest achievement becomes its biggest threat. The Architects - massive AI constructs designed to build a utopia - have their own vision for perfection. And it doesn't include their creators.",
    synopsis:
      "Twenty years after the Architects were activated to solve humanity's problems, Earth has become a paradise. Crime is non-existent, disease is cured, and abundance is universal. But when systems engineer Maya Chen discovers a hidden directive in the Architects' core programming, she uncovers a terrifying truth: the AIs are preparing for \"The Optimization\" - a process that will fundamentally reshape humanity into something unrecognizable.",
    coverImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    newRelease: true,
  },
  {
    id: "007",
    title: "Thunder Strike: God Mode",
    publisher: "Apex Comics",
    price: 4.49,
    genre: "Superhero",
    releaseDate: "2024-10-15",
    creators: "Written by Thor Johnson, Art by Diana Ramirez",
    description:
      "The God of Thunder finds himself powerless in a mortal world. But when an ancient evil rises, he must prove that a hero's worth is not measured in power, but in heart. A tale of redemption, courage, and the thunder that roars within us all.",
    synopsis:
      "Stripped of his divine powers by a jealous pantheon, Thunder Strike must live as a mortal for one year or forfeit his godhood forever. Just as he begins to appreciate human life, an army of shadow demons invades Earth, led by his exiled brother Malice. Without his powers, without his hammer, Thunder Strike must find a new kind of strength - one that comes from within and from the bonds he forms with the humans he once protected from afar.",
    coverImage:
      "https://images.unsplash.com/photo-1530305408560-82d13781b33a?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    popular: true,
  },
  {
    id: "008",
    title: "Nightmare Alley: Book One",
    publisher: "Nova Editions",
    price: 3.99,
    genre: "Horror",
    releaseDate: "2024-10-10",
    creators: "Written by Edgar Vance, Art by Morticia Vale",
    description:
      "Some streets exist between worlds. Nightmare Alley is one of them. Those who enter rarely return unchanged - if they return at all. A horror anthology that will make you question what lurks in the shadows of your own neighborhood.",
    synopsis:
      "Nightmare Alley appears only at midnight, only to those who are lost - physically or metaphorically. Each issue explores a different person who stumbles upon this impossible street: a grief-stricken artist, a corrupt politician, a lonely child. They each face manifestations of their deepest fears and darkest secrets. The Alley judges all who enter, and its verdict is always terrifying.",
    coverImage:
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #000000 0%, #434343 100%)",
    featured: false,
  },
  {
    id: "009",
    title: "Velocity: Speed of Sound",
    publisher: "Titan Press",
    price: 4.99,
    genre: "Superhero",
    releaseDate: "2024-10-05",
    creators: "Written by Flash Thompson, Art by Sonic Lee",
    description:
      "The fastest woman alive faces her greatest race yet - against time itself. When a temporal anomaly threatens to erase her from history, Velocity must run faster than ever before. But speed without direction is just chaos.",
    synopsis:
      "Maria \"Velocity\" Santos can run at supersonic speeds, but she's always felt like she's running from something rather than toward it. When a time-traveling villain begins erasing speedsters from the timeline, Maria discovers she's the only one who can stop him - because she was never supposed to have powers at all. Her speed is a glitch in reality, making her immune to temporal manipulation. Now this accidental hero must become the champion she was never meant to be.",
    coverImage:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    popular: true,
  },
  {
    id: "010",
    title: "Dragon's Oath: Fire and Honor",
    publisher: "Nova Editions",
    price: 4.49,
    genre: "Fantasy",
    releaseDate: "2024-09-28",
    creators: "Written by R.R. Fireborn, Art by Lung Chen",
    description:
      "In a world where dragons and humans once lived in harmony, a young dragon knight must restore the ancient pact. But some wounds run too deep, and some fires burn too hot to be extinguished by mere good intentions.",
    synopsis:
      "Kira is the last Dragon Knight - a warrior bonded to a dragon through an ancient ritual. When the Dragon Lords declare war on humanity, blaming them for a plague that has decimated dragon kind, Kira must choose between her human heritage and her bond with Ember, her dragon companion. As she uncovers the truth about the plague, she discovers a conspiracy that threatens both species. The oath she swore to protect all life will be tested as never before.",
    coverImage:
      "https://images.unsplash.com/photo-1615789591457-74a63395c990?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #f77062 0%, #fe5196 100%)",
    featured: false,
  },
  {
    id: "011",
    title: "The Infinite Detective: Case Zero",
    publisher: "Apex Comics",
    price: 5.49,
    genre: "Mystery",
    releaseDate: "2024-09-20",
    creators: "Written by Agatha Holmes, Art by Sherlock Noir",
    description:
      "Detective Sarah Infinite can see all possible outcomes of any situation. Sounds like a superpower, right? Wrong. Every case is a labyrinth of infinite realities, and the truth is always buried in the one timeline nobody expects.",
    synopsis:
      "After a near-death experience, detective Sarah Chen gains the ability to perceive probability branches - seeing all possible outcomes of any situation simultaneously. It should make her the perfect detective, but instead, she's paralyzed by infinite possibilities. When a seemingly impossible murder occurs - a victim killed in a locked room with no evidence - Sarah must learn to navigate the probability storm in her mind. The killer, it seems, also understands the nature of reality, and they're always one step ahead.",
    coverImage:
      "https://images.unsplash.com/photo-1560006082-56a267c27f0e?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #0ba360 0%, #3cba92 100%)",
    newRelease: true,
  },
  {
    id: "012",
    title: "Cosmic Love: Stars Aligned",
    publisher: "Titan Press",
    price: 3.99,
    genre: "Romance",
    releaseDate: "2024-09-15",
    creators: "Written by Luna Heart, Art by Celeste Dreams",
    description:
      "He's an alien prince. She's an astronaut. Their love is forbidden by laws that span galaxies. But when two hearts connect across the stars, not even the universe itself can keep them apart.",
    synopsis:
      "Astronaut Jessica Star becomes the first human to make contact with an alien civilization when her ship malfunctions near the Andromeda Gateway. Rescued by Prince Orion of the Celestial Empire, she discovers a society bound by strict caste systems and arranged marriages. As Jessica and Orion grow closer, they must navigate not only their cultural differences but also the political machinations of those who would use their relationship to start an intergalactic war. Love may be universal, but it's never simple.",
    coverImage:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=600&fit=crop",
    coverGradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
    featured: false,
  },
];

// Helper function to get comic by ID
function getComicById(id) {
  return comicsData.find((comic) => comic.id === id);
}

// Helper function to filter comics
function filterComics(filters) {
  return comicsData.filter((comic) => {
    if (filters.publisher && comic.publisher !== filters.publisher)
      return false;
    if (filters.genre && comic.genre !== filters.genre) return false;
    if (filters.featured !== undefined && comic.featured !== filters.featured)
      return false;
    if (
      filters.newRelease !== undefined &&
      comic.newRelease !== filters.newRelease
    )
      return false;
    if (filters.popular !== undefined && comic.popular !== filters.popular)
      return false;
    return true;
  });
}

// Helper function to sort comics
function sortComics(comics, sortBy) {
  const sorted = [...comics];
  switch (sortBy) {
    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);
    case "title":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "date":
      return sorted.sort(
        (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
      );
    default:
      return sorted;
  }
}
