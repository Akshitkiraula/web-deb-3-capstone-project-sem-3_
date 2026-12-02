import express from 'express';
import {
  getProducts,
  getProductById,
  getCategories,
  createProductReview
} from '../controllers/productController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/categories/all', getCategories);
router.get('/:id', getProductById);
router.post('/:id/reviews', protect, createProductReview);

export default router;
