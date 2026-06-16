export interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Ultra-Slim Laptop 15"',
    description: 'Powerful laptop with 16GB RAM, 512GB SSD, and a stunning 4K display for work and play.',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
  {
    id: 3,
    name: 'Smartwatch Pro',
    description: 'Track your fitness, receive notifications, and monitor your health with this sleek smartwatch.',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
  {
    id: 4,
    name: 'Ergonomic Office Chair',
    description: 'Adjustable lumbar support, breathable mesh back, and premium cushioning for all-day comfort.',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop',
    category: 'Furniture',
  },
  {
    id: 5,
    name: 'Minimalist Desk Lamp',
    description: 'LED desk lamp with adjustable brightness, color temperature, and a sleek modern design.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop',
    category: 'Furniture',
  },
  {
    id: 6,
    name: 'Premium Running Shoes',
    description: 'Lightweight, responsive cushioning with breathable mesh upper for peak performance.',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Sports',
  },
  {
    id: 7,
    name: 'Yoga Mat Premium',
    description: 'Non-slip, eco-friendly TPE material with alignment lines and 6mm thickness for comfort.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    category: 'Sports',
  },
  {
    id: 8,
    name: 'Stainless Steel Water Bottle',
    description: 'Double-wall insulated, keeps drinks cold 24h or hot 12h. BPA-free, 750ml capacity.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    category: 'Sports',
  },
  {
    id: 9,
    name: 'Leather Crossbody Bag',
    description: 'Genuine leather bag with adjustable strap, multiple compartments, and a timeless design.',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
    category: 'Fashion',
  },
  {
    id: 10,
    name: 'Aviator Sunglasses',
    description: 'Classic aviator style with polarized UV400 lenses and a lightweight titanium frame.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    category: 'Fashion',
  },
  {
    id: 11,
    name: 'Cashmere Blend Scarf',
    description: 'Luxuriously soft cashmere-blend scarf, perfect for adding warmth and style to any outfit.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    category: 'Fashion',
  },
  {
    id: 12,
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charger compatible with all Qi devices. Sleek, compact, and efficient.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
]
