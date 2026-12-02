import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../utils/mockStore.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const totalUsers = await User.countDocuments();
      const totalProducts = await Product.countDocuments();
      const totalOrders = await Order.countDocuments();

      const paidOrders = await Order.find({ isPaid: true });
      const totalRevenue = paidOrders.reduce((acc, order) => acc + (order.totalPrice || 0), 0);

      const recentOrders = await Order.find()
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(5);

      const orderStatusCounts = await Order.aggregate([
        { $group: { _id: '$orderStatus', count: { $sum: 1 } } }
      ]);

      const featuredProducts = await Product.find().sort({ rating: -1 }).limit(5);

      return res.json({
        success: true,
        data: {
          totalRevenue: Math.round(totalRevenue),
          totalOrders,
          totalProducts,
          totalUsers,
          recentOrders,
          orderStatusCounts,
          featuredProducts
        }
      });
    } else {
      const totalUsers = memoryStore.users.length;
      const totalProducts = memoryStore.products.length;
      const totalOrders = memoryStore.orders.length;

      const totalRevenue = memoryStore.orders
        .filter((o) => o.isPaid)
        .reduce((acc, o) => acc + (o.totalPrice || 0), 0);

      const recentOrders = memoryStore.orders.slice(0, 5);

      const statusMap = {};
      memoryStore.orders.forEach((o) => {
        statusMap[o.orderStatus] = (statusMap[o.orderStatus] || 0) + 1;
      });
      const orderStatusCounts = Object.keys(statusMap).map((k) => ({ _id: k, count: statusMap[k] }));

      const featuredProducts = [...memoryStore.products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

      return res.json({
        success: true,
        data: {
          totalRevenue: Math.round(totalRevenue),
          totalOrders,
          totalProducts,
          totalUsers,
          recentOrders,
          orderStatusCounts,
          featuredProducts
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    const { status } = req.query;

    if (getDbStatus()) {
      const query = status ? { orderStatus: status } : {};
      const orders = await Order.find(query).populate('user', 'name email').sort({ createdAt: -1 });
      return res.json({ success: true, data: orders });
    } else {
      let orders = [...memoryStore.orders];
      if (status) {
        orders = orders.filter((o) => o.orderStatus === status);
      }
      return res.json({ success: true, data: orders });
    }
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const { id } = req.params;

    if (getDbStatus()) {
      const order = await Order.findById(id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.orderStatus = status;
      if (status === 'Delivered') order.deliveredAt = Date.now();

      order.timeline.push({
        status,
        timestamp: new Date(),
        note: note || `Order updated to ${status} by admin`
      });

      const updated = await order.save();
      return res.json({ success: true, message: `Order updated to ${status}`, data: updated });
    } else {
      const order = memoryStore.orders.find((o) => o._id.toString() === id || o.orderNumber === id);
      if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

      order.orderStatus = status;
      if (status === 'Delivered') order.deliveredAt = new Date();

      order.timeline.push({
        status,
        timestamp: new Date(),
        note: note || `Order updated to ${status} by admin`
      });

      return res.json({ success: true, message: `Order updated to ${status}`, data: order });
    }
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, originalPrice, category, brand, stock, images, featured, specs } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'Name, price, and category are required' });
    }

    const imgList = images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'];

    if (getDbStatus()) {
      const product = new Product({
        name,
        description: description || 'Premium high quality product.',
        price: Number(price),
        originalPrice: Number(originalPrice) || Number(price),
        category,
        brand: brand || 'Nexus',
        stock: Number(stock) || 10,
        images: imgList,
        featured: Boolean(featured),
        specs: specs || []
      });

      const created = await product.save();
      return res.status(201).json({ success: true, message: 'Product created successfully', data: created });
    } else {
      const newProd = {
        _id: 'prod_' + Date.now(),
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        description: description || 'Premium high quality product.',
        price: Number(price),
        originalPrice: Number(originalPrice) || Number(price),
        category,
        brand: brand || 'Nexus',
        stock: Number(stock) || 10,
        images: imgList,
        featured: Boolean(featured),
        rating: 5.0,
        numReviews: 1,
        reviews: [],
        specs: specs || [],
        status: 'active',
        createdAt: new Date()
      };

      memoryStore.products.unshift(newProd);
      return res.status(201).json({ success: true, message: 'Product created successfully', data: newProd });
    }
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, originalPrice, category, brand, stock, images, featured, status, specs } = req.body;

    if (getDbStatus()) {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      if (name) product.name = name;
      if (description) product.description = description;
      if (price !== undefined) product.price = Number(price);
      if (originalPrice !== undefined) product.originalPrice = Number(originalPrice);
      if (category) product.category = category;
      if (brand) product.brand = brand;
      if (stock !== undefined) product.stock = Number(stock);
      if (images) product.images = images;
      if (featured !== undefined) product.featured = featured;
      if (status) product.status = status;
      if (specs) product.specs = specs;

      const updated = await product.save();
      return res.json({ success: true, message: 'Product updated successfully', data: updated });
    } else {
      const product = memoryStore.products.find((p) => p._id.toString() === id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      if (name) product.name = name;
      if (description) product.description = description;
      if (price !== undefined) product.price = Number(price);
      if (originalPrice !== undefined) product.originalPrice = Number(originalPrice);
      if (category) product.category = category;
      if (brand) product.brand = brand;
      if (stock !== undefined) product.stock = Number(stock);
      if (images) product.images = images;
      if (featured !== undefined) product.featured = featured;
      if (status) product.status = status;
      if (specs) product.specs = specs;

      return res.json({ success: true, message: 'Product updated successfully', data: product });
    }
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      await Product.findByIdAndDelete(id);
      return res.json({ success: true, message: 'Product deleted successfully' });
    } else {
      const idx = memoryStore.products.findIndex((p) => p._id.toString() === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Product not found' });

      memoryStore.products.splice(idx, 1);
      return res.json({ success: true, message: 'Product deleted successfully' });
    }
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const users = await User.find({}).select('-password').sort({ createdAt: -1 });
      return res.json({ success: true, data: users });
    } else {
      const users = memoryStore.users.map(({ password, ...u }) => u);
      return res.json({ success: true, data: users });
    }
  } catch (error) {
    next(error);
  }
};
