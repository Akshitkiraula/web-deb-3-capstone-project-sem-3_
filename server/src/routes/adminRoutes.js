import express from 'express';
import {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllUsers
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// Apply protect & admin to all routes in this router
router.use(protect, admin);

router.get('/stats', getDashboardStats);
router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.route('/products')
  .post(createProduct);
router.route('/products/:id')
  .put(updateProduct)
  .delete(deleteProduct);
router.get('/users', getAllUsers);

export default router;
