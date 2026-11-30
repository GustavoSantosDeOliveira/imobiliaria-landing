export interface Property {
  id: string;
  title: string;
  neighborhood: string;
  city: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number; // m²
  parking: number;
  type: 'apartment' | 'house' | 'penthouse';
  image: string;
  featured: boolean;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Apartamento 3 quartos',
    neighborhood: 'Vila Madalena',
    city: 'São Paulo',
    price: 1200000,
    bedrooms: 3,
    bathrooms: 2,
    area: 110,
    parking: 2,
    type: 'apartment',
    image: '/properties/apt-vila-madalena.jpg',
    featured: true,
  },
  {
    id: '2',
    title: 'Casa em condomínio fechado',
    neighborhood: 'Alphaville',
    city: 'Barueri',
    price: 2800000,
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
    parking: 4,
    type: 'house',
    image: '/properties/casa-alphaville.jpg',
    featured: true,
  },
  {
    id: '3',
    title: 'Cobertura duplex',
    neighborhood: 'Moema',
    city: 'São Paulo',
    price: 3500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    parking: 3,
    type: 'penthouse',
    image: '/properties/cobertura-moema.jpg',
    featured: true,
  },
  {
    id: '4',
    title: 'Apartamento 2 quartos',
    neighborhood: 'Pinheiros',
    city: 'São Paulo',
    price: 850000,
    bedrooms: 2,
    bathrooms: 1,
    area: 75,
    parking: 1,
    type: 'apartment',
    image: '/properties/apt-pinheiros.jpg',
    featured: false,
  },
  {
    id: '5',
    title: 'Sobrado 3 suítes',
    neighborhood: 'Granja Viana',
    city: 'Cotia',
    price: 1650000,
    bedrooms: 3,
    bathrooms: 3,
    area: 220,
    parking: 2,
    type: 'house',
    image: '/properties/sobrado-granja.jpg',
    featured: false,
  },
  {
    id: '6',
    title: 'Studio moderno',
    neighborhood: 'Jardins',
    city: 'São Paulo',
    price: 650000,
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    parking: 1,
    type: 'apartment',
    image: '/properties/studio-jardins.jpg',
    featured: false,
  },
];

export const propertyTypes = {
  apartment: 'Apartamento',
  house: 'Casa',
  penthouse: 'Cobertura',
} as const;