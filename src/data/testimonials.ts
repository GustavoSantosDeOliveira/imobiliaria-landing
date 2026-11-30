export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  location: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Maria Silva',
    role: 'Compradora de primeiro imóvel',
    content: 'Encontraram meu apartamento dos sonhos em apenas 2 semanas! O corretor entendeu exatamente o que eu queria e negociou um preço excelente. Todo o processo foi transparente e sem burocracia.',
    rating: 5,
    location: 'Vila Madalena, SP',
  },
  {
    id: '2',
    name: 'João Roberto',
    role: 'Investidor imobiliário',
    content: 'Já comprei 3 imóveis com eles. A assessoria jurídica é impecável - revisam toda a documentação e evitam surpresas. O agendamento online facilita muito minha agenda corrida.',
    rating: 5,
    location: 'Alphaville, SP',
  },
  {
    id: '3',
    name: 'Ana Carolina',
    role: 'Mudança de cidade',
    content: 'Vim do Rio para SP e estava perdida. Meu corretor fez tour virtual dos bairros, mandou vídeos dos imóveis e fechamos tudo remotamente. Cheguei e as chaves já estavam na mão.',
    rating: 5,
    location: 'Moema, SP',
  },
  {
    id: '4',
    name: 'Fernando Lima',
    role: 'Vendedor de imóvel',
    content: 'Venderam meu apartamento em 18 dias pelo preço que eu queria. A equipe de marketing fez fotos profissionais, tour 360° e divulgou nos portais certos. Recomendo de olhos fechados.',
    rating: 5,
    location: 'Pinheiros, SP',
  },
];