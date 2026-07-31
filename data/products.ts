export interface Product {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  price: string;
  priceNum: number;
  description: string;
  color: string;
  image: string;
  gallery?: string[];
  itemsIncluded?: string[];
  isPopular?: boolean;
  isReadyDelivery?: boolean;
  tags: string[];
}

export const products: Product[] = [
  {
    id: "cesta-cafe-carinho",
    title: "Cesta Café & Carinho Premium",
    category: "Cestas & Kits",
    categoryId: "cestas",
    price: "R$ 189,90",
    priceNum: 189.9,
    description: "Uma seleção matinal sofisticada com pães artesanais, geleia, frutas selecionadas, suco natural e sachês gourmet para despertar o dia com afeto.",
    color: "product-peach",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "Cesta artesanal de vime trançado",
      "Caneca especial de cerâmica",
      "Suco de laranja natural (300ml)",
      "Croissants recheados e pães artesanais",
      "Geleia gourmet & Manteiga aerada",
      "Frutas selecionadas (Uvas e Morangos)",
      "Sachês de café especial e chás finos",
      "Cartão com mensagem personalizada"
    ],
    isPopular: true,
    isReadyDelivery: true,
    tags: ["Aniversário", "Agradecimento", "Café da Manhã", "Manhã Especial"]
  },
  {
    id: "arranjo-flores-nobres",
    title: "Buquê Encanto de Rosas & Eucalipto",
    category: "Flores Naturais",
    categoryId: "flores",
    price: "R$ 145,00",
    priceNum: 145.0,
    description: "Rosas colombianas selecionadas acompanhadas de folhagens de eucalipto fresco em embalagem de papel kraft acetinado e laço de fita de cetim.",
    color: "product-pink",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "12 Rosas colombianas selecionadas",
      "Hastes de eucalipto cheiroso",
      "Embalagem especial de presente em Kraft",
      "Fita de cetim acetinada",
      "Nutriente para durabilidade das flores"
    ],
    isPopular: true,
    isReadyDelivery: true,
    tags: ["Amor", "Romântico", "Aniversário", "Flores Frescas"]
  },
  {
    id: "kit-romantico-pelucia",
    title: "Kit Amor Infinito com Pelúcia",
    category: "Kits Românticos",
    categoryId: "romanticos",
    price: "R$ 210,00",
    priceNum: 210.0,
    description: "Combinação apaixonante de Urso de Pelúcia ultra macio, caixa de chocolates finos e mini buquê de rosas secas em caixa presentevel elegante.",
    color: "product-rose",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "Urso de pelúcia anti-alérgico (30cm)",
      "Caixa de bombons Ferrero Rocher ou finos",
      "Mini buquê de flores desidratadas",
      "Caixa cartonada rigida com laço luxo"
    ],
    isPopular: true,
    isReadyDelivery: true,
    tags: ["Romântico", "Amor", "Namorados", "Surpresa"]
  },
  {
    id: "chaveiro-foto-personalizada",
    title: "Caneca & Chaveiro Fotomangético Afetivo",
    category: "Personalizados",
    categoryId: "personalizados",
    price: "R$ 79,90",
    priceNum: 79.9,
    description: "Um presente cheio de memórias. Caneca de cerâmica personalizada com a sua foto favorita + chaveiro de acrílico personalizado.",
    color: "product-green",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "Caneca de cerâmica 325ml com estampa alta definição",
      "Chaveiro personalizado frente e verso",
      "Embalagem estojo de presente",
      "Envio de foto via WhatsApp após o pedido"
    ],
    isPopular: false,
    isReadyDelivery: false,
    tags: ["Personalizado", "Lembrança", "Fotos", "Amizade"]
  },
  {
    id: "bolsa-feminina-elegance",
    title: "Bolsa Feminina & Porta-Joias Velvet",
    category: "Bolsas & Acessórios",
    categoryId: "bolsas",
    price: "R$ 169,00",
    priceNum: 169.0,
    description: "Bolsa estruturada de toque suave com alça ajustável, acompanhada de um mini porta-joias de veludo para viagem.",
    color: "product-lilac",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "Bolsa feminina versátil em couro sintético premium",
      "Mini porta-joias de veludo com zíper",
      "Saco protetor em TNT",
      "Embalagem especial de presente"
    ],
    isPopular: false,
    isReadyDelivery: true,
    tags: ["Elegante", "Moda", "Aniversário", "Estilo"]
  },
  {
    id: "cesta-petisco-cerveja",
    title: "Cesta Happy Hour & Cervejas Especiais",
    category: "Cestas & Kits",
    categoryId: "cestas",
    price: "R$ 195,00",
    priceNum: 195.0,
    description: "Combinação perfeita de aperitivos selecionados, queijos, castanhas e cervejas artesanais ou aperitivos de qualidade para momentos descontraídos.",
    color: "product-cream",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "2 Cervejas especiais/artesanais (350ml)",
      "Mix de castanhas e nozes nobres",
      "Salame fatiado & Queijo provolone artesanal",
      "Torradinhas temperadas",
      "Cesta rústica com fita kraft e tag de carinho"
    ],
    isPopular: true,
    isReadyDelivery: true,
    tags: ["Aniversário", "Happy Hour", "Homens & Mulheres", "Petiscos"]
  },
  {
    id: "kit-skincare-glow",
    title: "Box SPA & Skincare Aromaterapia",
    category: "Makes & Skincare",
    categoryId: "makes",
    price: "R$ 139,90",
    priceNum: 139.9,
    description: "Momento relaxante com sabonetes artesanais cheirosos, vela aromática de lavanda, faixa de cabelo confort e kit para autocuidado.",
    color: "product-lilac",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "Vela aromática em copo de vidro (100g)",
      "Sabonete vegetal vegetal perfumado",
      "Faixa para maquiagem/skincare aveludada",
      "Máscara facial hidratação intensiva",
      "Caixa kraft decorada com ramo seco"
    ],
    isPopular: false,
    isReadyDelivery: true,
    tags: ["Relax", "Autocuidado", "Aniversário", "Delicado"]
  },
  {
    id: "quadro-afetivo-pintura",
    title: "Quadro Ilustrado & Papelaria Afetiva",
    category: "Pintura & Gráfica",
    categoryId: "grafica",
    price: "R$ 89,00",
    priceNum: 89.0,
    description: "Arte impressa em moldura de madeira com vidro + cartão personalizado pintado à mão exclusivo para transmitir seu carinho.",
    color: "product-sky",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80"
    ],
    itemsIncluded: [
      "Quadro com moldura de madeira 15x21cm",
      "Arte personalizada à sua escolha",
      "Cartão dobrável feito em aquarela",
      "Embalagem presenteável artesanal"
    ],
    isPopular: false,
    isReadyDelivery: false,
    tags: ["Arte", "Personalizado", "Decoração", "Único"]
  }
];
