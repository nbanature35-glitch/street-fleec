export interface Product {
  id: string;
  name: string;
  category: 'hoodies' | 'caps' | 'singlets' | 'boxers' | 'joggers' | 'beanies' | 'shirts' | 'shorts';
  price: number;
  image: string;
}

export const PRODUCTS: Product[] = [
  // Hoodies
  { id: 'h1', name: 'Core Fleece Hoodie', category: 'hoodies', price: 185, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
  { id: 'h2', name: 'Distressed Logo Hoodie', category: 'hoodies', price: 210, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800' },
  
  // Joggers
  { id: 'j1', name: 'Luxury Cargo Jogger', category: 'joggers', price: 160, image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800' },
  { id: 'j2', name: 'Slim Fit Sweatpant', category: 'joggers', price: 145, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800' },

  // Caps & Beanies
  { id: 'c1', name: 'Embroidered Trucker Cap', category: 'caps', price: 65, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800' },
  { id: 'b1', name: 'Ribbed Knit Beanie', category: 'beanies', price: 55, image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=800' },

  // Shirts
  { id: 's1', name: 'Over-sized Box Tee', category: 'shirts', price: 85, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800' },
  { id: 's2', name: 'Premium Cotton Shirt', category: 'shirts', price: 120, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800' },

  // Shorts
  { id: 'sh1', name: 'Summer Nylon Short', category: 'shorts', price: 95, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=800' },

  // Singlets & Boxers
  { id: 'si1', name: 'Essential Ribbed Tank', category: 'singlets', price: 45, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800' },
  { id: 'bx1', name: 'Silk Blend Boxer', category: 'boxers', price: 50, image: 'https://images.unsplash.com/photo-1583944640183-500e775a339b?auto=format&fit=crop&q=80&w=800' },
];
