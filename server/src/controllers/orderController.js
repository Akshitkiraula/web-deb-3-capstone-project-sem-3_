import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore, validCoupons } from '../utils/mockStore.js';

export const verifyCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, message: 'Please provide a coupon code' });
    }

    const cleanCode = code.toUpperCase().trim();
    const coupon = validCoupons[cleanCode];

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: 'Invalid or expired promo code. Try CAPSTONE20 or NEXUS10'
      });
    }

    res.json({
      success: true,
      message: `Coupon applied: ${coupon.description}`,
      data: coupon
    });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, paymentResult, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No order items received' });
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({ success: false, message: 'Shipping address is incomplete' });
    }

    if (getDbStatus()) {
      for (const item of orderItems) {
        const product = await Product.findById(item.product);
        if (product) {
          if (product.stock < item.quantity) {
            return res.status(400).json({
              success: false,
              message: `Insufficient stock for product: ${product.name}. Available: ${product.stock}`
            });
          }
          product.stock -= item.quantity;
          if (product.stock === 0) product.status = 'out_of_stock';
          await product.save();
        }
      }

      const order = new Order({
        user: req.user._id,
        orderItems,
        shippingAddress,
        paymentMethod: paymentMethod || 'Mock Payment Sandbox',
        paymentResult,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        isPaid: paymentMethod !== 'COD',
        paidAt: paymentMethod !== 'COD' ? Date.now() : null,
        orderStatus: 'Placed',
        timeline: [
          {
            status: 'Placed',
            timestamp: new Date(),
            note: paymentMethod === 'COD' ? 'Order placed with Cash on Delivery' : 'Payment confirmed via Mock Payment Sandbox'
          }
        ]
      });

      const createdOrder = await order.save();
      return res.status(201).json({ success: true, message: 'Order placed successfully', data: createdOrder });
    } else {
      // Memory Store fallback
      for (const item of orderItems) {
        const product = memoryStore.products.find((p) => p._id.toString() === item.product.toString());
        if (product) {
          if (product.stock < item.quantity) {
            return res.status(400).json({
              success: false,
              message: `Insufficient stock for product: ${product.name}. Available: ${product.stock}`
            });
          }
          product.stock -= item.quantity;
          if (product.stock === 0) product.status = 'out_of_stock';
        }
      }

      const newOrder = {
        _id: 'ord_' + Date.now(),
        user: req.user,
        orderNumber: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
        orderItems,
        shippingAddress,
        paymentMethod: paymentMethod || 'Mock Payment Sandbox',
        paymentResult: paymentResult || { id: 'TXN_' + Date.now(), status: 'COMPLETED' },
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        isPaid: paymentMethod !== 'COD',
        paidAt: paymentMethod !== 'COD' ? new Date() : null,
        orderStatus: 'Placed',
        timeline: [
          {
            status: 'Placed',
            timestamp: new Date(),
            note: paymentMethod === 'COD' ? 'Order placed with Cash on Delivery' : 'Payment confirmed via Mock Payment Sandbox'
          }
        ],
        createdAt: new Date()
      };

      memoryStore.orders.unshift(newOrder);
      return res.status(201).json({ success: true, message: 'Order placed successfully', data: newOrder });
    }
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const order = await Order.findById(id).populate('user', 'name email');
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
      }

      return res.json({ success: true, data: order });
    } else {
      const order = memoryStore.orders.find((o) => o._id.toString() === id || o.orderNumber === id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      const orderUserId = typeof order.user === 'object' ? order.user._id.toString() : order.user.toString();
      if (orderUserId !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
      }

      return res.json({ success: true, data: order });
    }
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
      return res.json({ success: true, data: orders });
    } else {
      const orders = memoryStore.orders
        .filter((o) => {
          const uid = typeof o.user === 'object' ? o.user._id.toString() : o.user.toString();
          return uid === req.user._id.toString();
        })
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      return res.json({ success: true, data: orders });
    }
  } catch (error) {
    next(error);
  }
};

export const updateOrderToPaid = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const order = await Order.findById(id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: req.body.id || 'MOCK_TXN_' + Date.now(),
        status: 'COMPLETED',
        updateTime: new Date().toISOString(),
        emailAddress: req.user.email
      };

      order.timeline.push({ status: 'Paid', timestamp: new Date(), note: 'Payment verified' });
      const updated = await order.save();
      return res.json({ success: true, message: 'Payment recorded', data: updated });
    } else {
      const order = memoryStore.orders.find((o) => o._id.toString() === id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.isPaid = true;
      order.paidAt = new Date();
      order.paymentResult = {
        id: req.body.id || 'MOCK_TXN_' + Date.now(),
        status: 'COMPLETED',
        updateTime: new Date().toISOString(),
        emailAddress: req.user.email
      };
      order.timeline.push({ status: 'Paid', timestamp: new Date(), note: 'Payment verified' });

      return res.json({ success: true, message: 'Payment recorded', data: order });
    }
  } catch (error) {
    next(error);
  }
};
