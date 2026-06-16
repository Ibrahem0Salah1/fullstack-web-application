import { Router } from 'express'
import type { PrismaClient } from '@prisma/client'

export function productRouter(prisma: PrismaClient) {
  const router = Router()

  router.get('/', async (_req, res) => {
    const products = await prisma.product.findMany({
      orderBy: { id: 'asc' },
    })
    res.json(products)
  })

  router.get('/:id', async (req, res) => {
    const id = Number(req.params.id)
    if (isNaN(id)) {
      res.status(400).json({ error: 'Invalid ID' })
      return
    }
    const product = await prisma.product.findUnique({ where: { id } })
    if (!product) {
      res.status(404).json({ error: 'Product not found' })
      return
    }
    res.json(product)
  })

  return router
}
