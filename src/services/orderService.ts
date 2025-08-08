import { Request, Response, NextFunction } from 'express';
import { Order } from '../models/order';
import { validateOrder, validateOrderId } from '../validators/orderValidator';
import { authorizeUser, authenticateUser } from '../middleware/auth';
import { createLogger } from '../utils/logger';
import { OrderError } from '../utils/errors';

const logger = createLogger('OrderService');

export class OrderService {
  public async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'createOrder');
      const { error } = validateOrder(req.body);
      if (error) return res.status(400).send(error.details[0].message);

      const order = new Order(req.body);
      await order.save();

      logger.info(`Order created with ID: ${order.id}`);
      res.status(201).send(order);
    } catch (err) {
      logger.error('Error creating order:', err);
      next(new OrderError('Failed to create order', err));
    }
  }

  public async getOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'getOrder');
      const { error } = validateOrderId(req.params.id);
      if (error) return res.status(400).send(error.details[0].message);

      const order = await Order.findById(req.params.id);
      if (!order) {
        logger.warn(`Order not found with ID: ${req.params.id}`);
        return res.status(404).send('Order not found');
      }

      logger.info(`Order retrieved with ID: ${order.id}`);
      res.send(order);
    } catch (err) {
      logger.error('Error retrieving order:', err);
      next(new OrderError('Failed to retrieve order', err));
    }
  }

  public async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'updateOrder');
      const { error } = validateOrder(req.body);
      if (error) return res.status(400).send(error.details[0].message);

      const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!order) {
        logger.warn(`Order not found for update with ID: ${req.params.id}`);
        return res.status(404).send('Order not found');
      }

      logger.info(`Order updated with ID: ${order.id}`);
      res.send(order);
    } catch (err) {
      logger.error('Error updating order:', err);
      next(new OrderError('Failed to update order', err));
    }
  }

  public async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      authenticateUser(req);
      authorizeUser(req, 'deleteOrder');
      const { error } = validateOrderId(req.params.id);
      if (error) return res.status(400).send(error.details[0].message);

      const order = await Order.findByIdAndDelete(req.params.id);
      if (!order) {
        logger.warn(`Order not found for deletion with ID: ${req.params.id}`);
        return res.status(404).send('Order not found');
      }

      logger.info(`Order deleted with ID: ${order.id}`);
      res.send(order);
    } catch (err) {
      logger.error('Error deleting order:', err);
      next(new OrderError('Failed to delete order', err));
    }
  }
}

export default new OrderService();
