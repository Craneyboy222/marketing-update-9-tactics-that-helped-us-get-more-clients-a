import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { ProductController } from '../controllers/ProductController';
import { errorLogger, requestLogger } from '../middleware/logging';

const router = express.Router();
const productController = new ProductController();

// Validation Middleware
const validateProductCreation = [
  body('name').isString().notEmpty(),
  body('description').isString(),
  body('price').isFloat({ gt: 0 }),
  body('features').isArray(),
];

const validateProductId = [
  param('id').isUUID(),
];

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Routes

// Create a new product
router.post(
  '/products',
  authenticate,
  authorize('admin'),
  validateProductCreation,
  handleErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      requestLogger(req);
      const product = await productController.createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      errorLogger(error, req);
      next(error);
    }
  }
);

// Get a product by ID
router.get(
  '/products/:id',
  authenticate,
  authorize('user', 'admin'),
  validateProductId,
  handleErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      requestLogger(req);
      const product = await productController.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      errorLogger(error, req);
      next(error);
    }
  }
);

// Update a product by ID
router.put(
  '/products/:id',
  authenticate,
  authorize('admin'),
  validateProductId,
  validateProductCreation,
  handleErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      requestLogger(req);
      const updatedProduct = await productController.updateProduct(req.params.id, req.body);
      if (!updatedProduct) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (error) {
      errorLogger(error, req);
      next(error);
    }
  }
);

// Delete a product by ID
router.delete(
  '/products/:id',
  authenticate,
  authorize('admin'),
  validateProductId,
  handleErrors,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      requestLogger(req);
      const deleted = await productController.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      errorLogger(error, req);
      next(error);
    }
  }
);

export default router;
