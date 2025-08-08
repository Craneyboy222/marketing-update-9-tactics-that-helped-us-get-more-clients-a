import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { authMiddleware } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const db = await connectToDatabase();

  switch (method) {
    case 'GET':
      authMiddleware(req, res, async () => {
        try {
          const orders = await db.collection('orders').find({ userId: req.userId }).toArray();
          res.status(200).json(orders);
        } catch (error) {
          console.error('Error fetching orders:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      });
      break;
    case 'POST':
      authMiddleware(req, res, async () => {
        const { productIds } = req.body;

        if (!productIds || !Array.isArray(productIds)) {
          return res.status(400).json({ error: 'Invalid product IDs' });
        }

        try {
          const newOrder = await db.collection('orders').insertOne({ userId: req.userId, productIds, createdAt: new Date() });
          res.status(201).json(newOrder.ops[0]);
        } catch (error) {
          console.error('Error creating order:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
      });
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}