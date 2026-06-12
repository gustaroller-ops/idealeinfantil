export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  images: string[];
  sizes: string[];
  inStock: boolean;
  featured: boolean;
  tags: string[];
};

export const CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'moda-infantil', label: 'Moda Infantil' },
  { id: 'moda-juvenil', label: 'Moda Juvenil' },
  { id: 'fantasias', label: 'Fantasias' },
  { id: 'acessorios', label: 'Acessórios' },
];

export const products: Product[] = [
  {
    id: '1',
    slug: 'conjunto-floral-menina',
    name: 'Conjunto Floral Menina',
    price: 89.90,
    originalPrice: 119.90,
    category: 'moda-infantil',
    description: 'Conjunto infantil com estampa floral delicada, perfeito para o dia a dia. Tecido confortável e lavável. Disponível do tamanho P ao 10.',
    images: ['/products/conjunto-floral.jpg'],
    sizes: ['P', 'M', 'G', '4', '6', '8', '10'],
    inStock: true,
    featured: true,
    tags: ['menina', 'conjunto', 'floral'],
  },
  {
    id: '2',
    slug: 'calca-jeans-infantil',
    name: 'Calça Jeans Infantil',
    price: 69.90,
    category: 'moda-infantil',
    description: 'Calça jeans infantil clássica com elastano para maior conforto e mobilidade. Ideal para o dia a dia na escola.',
    images: ['/products/calca-jeans.jpg'],
    sizes: ['2', '4', '6', '8', '10', '12'],
    inStock: true,
    featured: true,
    tags: ['menino', 'menina', 'jeans'],
  },
  {
    id: '3',
    slug: 'fantasia-fada-princesa',
    name: 'Fantasia Fada Princesa',
    price: 129.90,
    originalPrice: 159.90,
    category: 'fantasias',
    description: 'Fantasia completa de Fada Princesa com vestido, asas e tiara. Ideal para festas, aniversários e Dia das Crianças. Tecido de alta qualidade.',
    images: ['/products/fantasia-fada.jpg'],
    sizes: ['P', 'M', 'G'],
    inStock: true,
    featured: true,
    tags: ['fantasia', 'fada', 'princesa', 'festa'],
  },
  {
    id: '4',
    slug: 'vestido-festa-infantil',
    name: 'Vestido de Festa Infantil',
    price: 149.90,
    category: 'moda-infantil',
    description: 'Vestido de festa elegante para meninas, ideal para aniversários e ocasiões especiais. Com laço e detalhes em renda.',
    images: ['/products/vestido-festa.jpg'],
    sizes: ['2', '4', '6', '8', '10'],
    inStock: true,
    featured: true,
    tags: ['menina', 'vestido', 'festa'],
  },
  {
    id: '5',
    slug: 'conjunto-juvenil-menino',
    name: 'Conjunto Juvenil Menino',
    price: 99.90,
    category: 'moda-juvenil',
    description: 'Conjunto camiseta + bermuda juvenil. Visual moderno para o dia a dia. Tecido premium resistente a lavagens.',
    images: ['/products/conjunto-juvenil.jpg'],
    sizes: ['10', '12', '14', '16'],
    inStock: true,
    featured: false,
    tags: ['menino', 'juvenil', 'conjunto'],
  },
  {
    id: '6',
    slug: 'mochila-infantil-dinossauro',
    name: 'Mochila Infantil Dinossauro',
    price: 79.90,
    originalPrice: 99.90,
    category: 'acessorios',
    description: 'Mochila escolar infantil com estampa de dinossauro. Resistente, com bolso frontal e alças acolchoadas. Tamanho ideal para pré-escola e 1ª série.',
    images: ['/products/mochila-dino.jpg'],
    sizes: ['Único'],
    inStock: true,
    featured: false,
    tags: ['mochila', 'escola', 'dinossauro'],
  },
  {
    id: '7',
    slug: 'fantasia-super-heroi',
    name: 'Fantasia Super-Herói',
    price: 109.90,
    category: 'fantasias',
    description: 'Fantasia de super-herói completa com capa, máscara e símbolo no peito. Perfeita para festas de aniversário e carnaval.',
    images: ['/products/fantasia-heroi.jpg'],
    sizes: ['P', 'M', 'G'],
    inStock: true,
    featured: false,
    tags: ['fantasia', 'heroi', 'menino', 'festa'],
  },
  {
    id: '8',
    slug: 'tiara-infantil-flores',
    name: 'Tiara Infantil com Flores',
    price: 29.90,
    category: 'acessorios',
    description: 'Tiara infantil delicada com flores coloridas. Feita à mão, confortável e não machuca o cabelo. Ótima opção de presente.',
    images: ['/products/tiara-flores.jpg'],
    sizes: ['Único'],
    inStock: true,
    featured: false,
    tags: ['tiara', 'acessorio', 'menina'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'todos') return products;
  return products.filter(p => p.category === category);
}
