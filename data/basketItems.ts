export interface BasketOption {
  id: string;
  name: string;
  price: number;
  category: "base" | "gourmet" | "mimo" | "bebida";
  image?: string;
}

export const basketBases: BasketOption[] = [
  { id: "vime-classica", name: "Cesta de Vime Trançado Clássica", price: 35, category: "base" },
  { id: "caixa-cartonada", name: "Caixa Cartonada Luxo com Laço", price: 42, category: "base" },
  { id: "bau-rustico", name: "Baú Rústico de Madeira", price: 48, category: "base" },
  { id: "bandeja-cafe", name: "Bandeja de Madeira Café na Cama", price: 38, category: "base" },
];

export const basketGourmet: BasketOption[] = [
  { id: "croissant", name: "Par de Croissants Artesanais", price: 18, category: "gourmet" },
  { id: "geleia", name: "Geleia Gourmet de Frutas Vermelhas (150g)", price: 16, category: "gourmet" },
  { id: "ferrero", name: "Caixa Ferrero Rocher (8 un)", price: 32, category: "gourmet" },
  { id: "frutas", name: "Seleção de Frutas Frescas (Morango/Uva)", price: 20, category: "gourmet" },
  { id: "queijo-salame", name: "Tábua Frios Fatiados (Queijo & Salame)", price: 28, category: "gourmet" },
  { id: "torradas", name: "Torradinhas Temperadas & Patê Artesanal", price: 19, category: "gourmet" },
];

export const basketDrinks: BasketOption[] = [
  { id: "suco-natural", name: "Suco Natural de Laranja (500ml)", price: 12, category: "bebida" },
  { id: "cafe-gourmet", name: "Drip Coffee Especial (2 sachês)", price: 14, category: "bebida" },
  { id: "vinho-tinto", name: "Vinho Tinto Reservado (375ml)", price: 45, category: "bebida" },
  { id: "espumante-mini", name: "Mini Espumante Chandon/Salton (187ml)", price: 38, category: "bebida" },
];

export const basketExtras: BasketOption[] = [
  { id: "urso-medio", name: "Urso de Pelúcia Carinhoso (25cm)", price: 45, category: "mimo" },
  { id: "rosas-buque", name: "Mini Buquê de Rosas Naturais", price: 35, category: "mimo" },
  { id: "caneca-foto", name: "Caneca Personalizada com Foto", price: 38, category: "mimo" },
  { id: "vela-aromatica", name: "Vela Aromática de Baunilha", price: 29, category: "mimo" },
  { id: "cartao-afetivo", name: "Cartão com Mensagem Escrita à Mão", price: 10, category: "mimo" },
];
