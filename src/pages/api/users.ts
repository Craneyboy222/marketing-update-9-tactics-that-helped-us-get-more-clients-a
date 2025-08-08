import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { authMiddleware } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const db = await connectToDatabase();

  switch (method) {
    case 'GET':
      try {
        const users = await db.collection('users').find({}).toArray();
        res.status(200).json(users);
      } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal server error' });
      }
      break;
    case 'POST':
      authMiddleware(req, res, async () => {
        const { name, email } = req.body;

        if (!name || !email) {
          return res.status(400).json({ error: 'Name and email are required' });
        }

        try {
          const newUser = await db.collection('users').insertOne({ name, email, createdAt: new Date() });
          res.status(201).json(newUser.ops[0]);
        } catch (error) {
          console.error('Error creating user:', error);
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