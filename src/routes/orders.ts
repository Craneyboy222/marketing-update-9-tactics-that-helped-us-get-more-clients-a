import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { Order } from '../models/Order';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Create a new order
router.post(
  '/',
  authenticateToken,
  authorizeRole(['admin', 'user']),
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { productId, quantity } = req.body;

      const newOrder = await Order.create({
        userId: req.user.id,
        productId,
        quantity
      });

      res.status(201).json(newOrder);
    } catch (err) {
      next(err);
    }
  }
);

// Get order by ID
router.get(
  '/:orderId',
  authenticateToken,
  authorizeRole(['admin', 'user']),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { orderId } = req.params;
      const order = await Order.findOne({ where: { id: orderId, userId: req.user.id } });

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      res.json(order);
    } catch (err) {
      next(err);
    }
  }
);

// Update order
router.put(
  '/:orderId',
  authenticateToken,
  authorizeRole(['admin', 'user']),
  body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { orderId } = req.params;
      const { quantity } = req.body;

      const order = await Order.findOne({ where: { id: orderId, userId: req.user.id } });

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      if (quantity) {
        order.quantity = quantity;
      }

      await order.save();

      res.json(order);
    } catch (err) {
      next(err);
    }
  }
);

// Delete order
router.delete(
  '/:orderId',
  authenticateToken,
  authorizeRole(['admin']),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { orderId } = req.params;
      const order = await Order.findOne({ where: { id: orderId } });

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      await order.destroy();
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

router.use(errorHandler);

export default router;
