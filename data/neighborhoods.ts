export interface Neighborhood {
  name: string;
  city: "Aracaju" | "Barra dos Coqueiros";
  fee: string;
  timeEstimate: string;
}

export const neighborhoods: Neighborhood[] = [
  { name: "Centro", city: "Barra dos Coqueiros", fee: "R$ 10,00", timeEstimate: "30 a 60 min" },
  { name: "Atalaia", city: "Aracaju", fee: "R$ 20,00", timeEstimate: "45 a 75 min" },
  { name: "Jardins", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "40 a 60 min" },
  { name: "13 de Julho", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "40 a 60 min" },
  { name: "Farolândia", city: "Aracaju", fee: "R$ 20,00", timeEstimate: "45 a 75 min" },
  { name: "Grageru", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "40 a 60 min" },
  { name: "Salgado Filho", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "40 a 60 min" },
  { name: "Luzia", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "40 a 60 min" },
  { name: "Ponto Novo", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "45 a 70 min" },
  { name: "Siqueira Campos", city: "Aracaju", fee: "R$ 18,00", timeEstimate: "40 a 60 min" },
  { name: "Centro", city: "Aracaju", fee: "R$ 15,00", timeEstimate: "35 a 55 min" },
  { name: "Coroa do Meio", city: "Aracaju", fee: "R$ 20,00", timeEstimate: "45 a 75 min" },
  { name: "Aruana / Mosqueiro", city: "Aracaju", fee: "R$ 25,00", timeEstimate: "60 a 90 min" },
  { name: "Outros bairros", city: "Aracaju", fee: "Sob Consulta", timeEstimate: "Consulte no WhatsApp" },
];
