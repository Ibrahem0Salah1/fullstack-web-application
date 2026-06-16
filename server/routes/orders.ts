import { Router } from 'express'
import type { PrismaClient } from '@prisma/client'

export function orderRouter(prisma: PrismaClient) {
  const router = Router()

  router.post('/', async (req, res) => {
    const { firstName, lastName, email, address, city, state, zip, total, items } = req.body

    if (!firstName || !lastName || !email || !address || !city || !state || !zip || total == null || !items) {
      res.status(400).json({ error: 'Missing required fields' })
      return
    }

    const order = await prisma.order.create({
      data: {
        firstName,
        lastName,
        email,
        address,
        city,
        state,
        zip,
        total,
        items: JSON.stringify(items),
      },
    })

    res.status(201).json(order)
  })

  router.get('/', async (_req, res) => {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.json(orders)
  })

  return router
}
