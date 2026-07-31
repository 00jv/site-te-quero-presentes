export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  date: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Mariana Costa",
    location: "Jardins, Aracaju",
    text: "Pedi uma cesta de café para o aniversário da minha mãe e foi a coisa mais linda do mundo! Os pães estavam fresquinhos e o arranjo de flores impecável. Recomendo de olhos fechados!",
    rating: 5,
    date: "Há 2 dias",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    name: "Lucas Andrade",
    location: "Barra dos Coqueiros",
    text: "Precisei de um presente de última hora para minha noiva e o pessoal da Te Quero me salvou! Atendimento super rápido pelo WhatsApp e a entrega chegou antes do esperado.",
    rating: 5,
    date: "Há 1 semana",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    name: "Camila Resende",
    location: "Atalaia, Aracaju",
    text: "O kit romântico com urso de pelúcia é de uma delicadeza sem igual. Todo o cuidado com os laços e a mensagem escrita à mão fez toda diferença. Amei!",
    rating: 5,
    date: "Há 2 semanas",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
];
