
export type ResearchRecord = {
  slug: string;
  number: string;
  title: string;
  category: string;
  date: string;
  author: string;
  status: string;
  summary: string;
  image: string;
  keywords: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  references: {
    title: string;
    url: string;
  }[];
};

export const researchRecords: ResearchRecord[] = [
  {
    slug: "plant-diversity-in-rwanda",
    number: "001",
    title: "Understanding Plant Diversity in Rwanda",
    category: "Plant Ecology",
    date: "2026",
    author: "PHYTO-NET Research Team",
    status: "Educational research brief",
    summary:
      "An introduction to plant diversity, ecosystems and the importance of documenting plant life in Rwanda.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    keywords: ["Rwanda", "Biodiversity", "Ecology", "Conservation"],
    sections: [
      {
        heading: "Introduction",
        body:
          "Rwanda contains different habitats that support a wide variety of plant life. Understanding this diversity helps researchers study ecosystems and conservation."
      },
      {
        heading: "Why plant diversity matters",
        body:
          "Plants provide food, habitats, oxygen and other important ecosystem services. Studying different plant species helps explain how ecosystems function."
      },
      {
        heading: "Research opportunities",
        body:
          "Future research can document local plant species, compare habitats and investigate conservation challenges using verified field observations."
      }
    ],
    references: [
      {
        title: "Global Biodiversity Information Facility",
        url: "https://www.gbif.org/"
      },
      {
        title: "Rwanda Agriculture and Animal Resources Development Board",
        url: "https://www.rab.gov.rw/"
      }
    ]
  },
  {
    slug: "plant-anatomy-and-function",
    number: "002",
    title: "Plant Anatomy and Function",
    category: "Plant Biology",
    date: "2026",
    author: "PHYTO-NET Research Team",
    status: "Educational research brief",
    summary:
      "An overview of the main structures of plants and how they contribute to plant growth and survival.",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
    keywords: ["Plant Anatomy", "Roots", "Leaves", "Stems"],
    sections: [
      {
        heading: "Introduction",
        body:
          "Plant anatomy studies the internal and external structures of plants and how those structures support their functions."
      },
      {
        heading: "Main plant structures",
        body:
          "Roots absorb water and minerals, stems support the plant and transport substances, and leaves are important sites of photosynthesis."
      },
      {
        heading: "Scientific importance",
        body:
          "Understanding plant structures helps researchers investigate growth, adaptation and responses to environmental conditions."
      }
    ],
    references: [
      {
        title: "OpenStax Biology",
        url: "https://openstax.org/subjects/science"
      },
      {
        title: "Kew Plants of the World Online",
        url: "https://powo.science.kew.org/"
      }
    ]
  },
  {
    slug: "plant-conservation-and-habitats",
    number: "003",
    title: "Plant Conservation and Natural Habitats",
    category: "Plant Conservation",
    date: "2026",
    author: "PHYTO-NET Research Team",
    status: "Educational research brief",
    summary:
      "An introduction to plant conservation and the protection of natural habitats.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
    keywords: ["Conservation", "Habitats", "Biodiversity"],
    sections: [
      {
        heading: "Understanding conservation",
        body:
          "Plant conservation involves protecting plant species, their genetic diversity and the habitats in which they grow."
      },
      {
        heading: "Threats to plant habitats",
        body:
          "Habitat loss, pollution, invasive species and environmental changes can affect plant populations."
      },
      {
        heading: "The role of research",
        body:
          "Scientific observations and reliable biodiversity records help researchers understand changes in plant populations and plan conservation activities."
      }
    ],
    references: [
      {
        title: "International Union for Conservation of Nature",
        url: "https://www.iucn.org/"
      },
      {
        title: "Convention on Biological Diversity",
        url: "https://www.cbd.int/"
      }
    ]
  }
];
