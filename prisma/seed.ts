import "dotenv/config"
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../generated/prisma/client'

const connectionString = process.env.DATABASE_URL ?? 'file:./dev.db'
const adapter = new PrismaBetterSqlite3({ url: connectionString })
const prisma = new PrismaClient({ adapter })

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio.',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
  },
  {
    name: 'Ultra-Slim Laptop 15"',
    description: 'Powerful laptop with 16GB RAM, 512GB SSD, and a stunning 4K display for work and play.',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
  },
  {
    name: 'Smartwatch Pro',
    description: 'Track your fitness, receive notifications, and monitor your health with this sleek smartwatch.',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546868871-af0de0ae72e4?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Adjustable lumbar support, breathable mesh back, and premium cushioning for all-day comfort.',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1596162954151-c4ac6356f42f?w=600&h=600&fit=crop',
    ],
    category: 'Furniture',
  },
  {
    name: 'Minimalist Desk Lamp',
    description: 'LED desk lamp with adjustable brightness, color temperature, and a sleek modern design.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1534105615256-13919f9d0c5c?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1573097735919-1fa2129cc1e1?w=600&h=600&fit=crop',
    ],
    category: 'Furniture',
  },
  {
    name: 'Premium Running Shoes',
    description: 'Lightweight, responsive cushioning with breathable mesh upper for peak performance.',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop',
    ],
    category: 'Sports',
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip, eco-friendly TPE material with alignment lines and 6mm thickness for comfort.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&h=600&fit=crop',
    ],
    category: 'Sports',
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Double-wall insulated, keeps drinks cold 24h or hot 12h. BPA-free, 750ml capacity.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605774337664-7a846e9cdf17?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=600&fit=crop',
    ],
    category: 'Sports',
  },
  {
    name: 'Leather Crossbody Bag',
    description: 'Genuine leather bag with adjustable strap, multiple compartments, and a timeless design.',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=600&fit=crop',
    ],
    category: 'Fashion',
  },
  {
    name: 'Aviator Sunglasses',
    description: 'Classic aviator style with polarized UV400 lenses and a lightweight titanium frame.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1607355734121-c58845af47a5?w=600&h=600&fit=crop',
    ],
    category: 'Fashion',
  },
  {
    name: 'Cashmere Blend Scarf',
    description: 'Luxuriously soft cashmere-blend scarf, perfect for adding warmth and style to any outfit.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609234656388-0e5f78fb79e6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1584030373081-f37b235486e5?w=600&h=600&fit=crop',
    ],
    category: 'Fashion',
  },
  {
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charger compatible with all Qi devices. Sleek, compact, and efficient.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1647390582120-1d7b0f2f6f0a?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1618410322386-8e3a5b3f3a0b?w=600&h=600&fit=crop',
    ],
    category: 'Electronics',
  },
]

async function main() {
  console.log('Seeding database...')

  await prisma.product.deleteMany()

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        images: JSON.stringify(product.images),
      },
    })
  }

  console.log(`Seeded ${products.length} products.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
