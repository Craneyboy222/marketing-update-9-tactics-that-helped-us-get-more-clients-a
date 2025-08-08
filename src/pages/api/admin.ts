import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { adminAuthMiddleware } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const db = await connectToDatabase();

  adminAuthMiddleware(req, res, async () => {
    switch (method) {
      case 'GET':
        try {
          const adminData = await db.collection('admin').find({}).toArray();
          res.status(200).json(adminData);
        } catch (error) {
          console.error('Error fetching admin data:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
        break;
      case 'POST':
        const { action, data } = req.body;

        if (!action || !data) {
          return res.status(400).json({ error: 'Action and data are required' });
        }

        try {
          const result = await db.collection('admin').insertOne({ action, data, performedAt: new Date() });
          res.status(201).json(result.ops[0]);
        } catch (error) {
          console.error('Error performing admin action:', error);
          res.status(500).json({ error: 'Internal server error' });
        }
        break;
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end(`Method ${method} Not Allowed`);
        break;
    }
  });
}