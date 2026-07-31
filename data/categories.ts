export interface Category {
  id: string;
  title: string;
  emoji: string;
  colorClass: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "cestas",
    title: "Cestas & Kits",
    emoji: "🧺",
    colorClass: "blush",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80",
    description: "Cestas especiais de café da manhã, petiscos e mimos.",
  },
  {
    id: "flores",
    title: "Flores Naturais",
    emoji: "💐",
    colorClass: "sage",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80",
    description: "Buquês e arranjos encantadores preparados no dia.",
  },
  {
    id: "peluncias",
    title: "Pelúcias",
    emoji: "🧸",
    colorClass: "peach",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600&auto=format&fit=crop&q=80",
    description: "Ursinhos macios para acompanhar momentos carinhosos.",
  },
  {
    id: "makes",
    title: "Makes & Skincare",
    emoji: "💄",
    colorClass: "lilac",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80",
    description: "Kits de beleza, autocuidado e maquiagens.",
  },
  {
    id: "bolsas",
    title: "Bolsas & Acessórios",
    emoji: "👜",
    colorClass: "sand",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
    description: "Bolsas femininas elegantes e acessórios charmosos.",
  },
  {
    id: "personalizados",
    title: "Personalizados",
    emoji: "🖼️",
    colorClass: "mint",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80",
    description: "Canecas, chaveiros e lembranças com foto e nomes.",
  },
  {
    id: "romanticos",
    title: "Kits Românticos",
    emoji: "💝",
    colorClass: "rose",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=80",
    description: "Surpresas apaixonantes para celebrar o amor.",
  },
  {
    id: "grafica",
    title: "Pintura & Gráfica",
    emoji: "🎨",
    colorClass: "sky",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop&q=80",
    description: "Quadros, cartões pintados à mão e papelaria afetiva.",
  },
];
