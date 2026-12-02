import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../utils/mockStore.js';

export const getProducts = async (req, res, next) => {
  try {
    const pageSize = Number(req.query.limit) || 12;
    const page = Number(req.query.page) || 1;
    const { keyword, category, minPrice, maxPrice, featured, sort } = req.query;

    if (getDbStatus()) {
      const query = { status: 'active' };

      if (keyword) {
        query.$or = [
          { name: { $regex: keyword, $options: 'i' } },
          { description: { $regex: keyword, $options: 'i' } },
          { brand: { $regex: keyword, $options: 'i' } }
        ];
      }

      if (category && category !== 'all') {
        query.category = { $regex: `^${category}$`, $options: 'i' };
      }

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      if (featured === 'true') {
        query.featured = true;
      }

      let sortOption = { createdAt: -1 };
      if (sort === 'price_asc') sortOption = { price: 1 };
      else if (sort === 'price_desc') sortOption = { price: -1 };
      else if (sort === 'rating') sortOption = { rating: -1 };
      else if (sort === 'popular') sortOption = { numReviews: -1 };

      const count = await Product.countDocuments(query);
      const products = await Product.find(query)
        .sort(sortOption)
        .limit(pageSize)
        .skip(pageSize * (page - 1));

      return res.json({
        success: true,
        data: products,
        page,
        pages: Math.ceil(count / pageSize),
        totalProducts: count
      });
    } else {
      // Memory fallback
      let filtered = memoryStore.products.filter((p) => p.status === 'active');

      if (keyword) {
        const kw = keyword.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(kw) ||
            p.description.toLowerCase().includes(kw) ||
            (p.brand && p.brand.toLowerCase().includes(kw))
        );
      }

      if (category && category !== 'all') {
        filtered = filtered.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
      }

      if (minPrice) {
        filtered = filtered.filter((p) => p.price >= Number(minPrice));
      }
      if (maxPrice) {
        filtered = filtered.filter((p) => p.price <= Number(maxPrice));
      }

      if (featured === 'true') {
        filtered = filtered.filter((p) => p.featured === true);
      }

      if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
      else if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
      else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
      else if (sort === 'popular') filtered.sort((a, b) => b.numReviews - a.numReviews);
      else filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      const totalProducts = filtered.length;
      const startIndex = (page - 1) * pageSize;
      const paginated = filtered.slice(startIndex, startIndex + pageSize);

      return res.json({
        success: true,
        data: paginated,
        page,
        pages: Math.ceil(totalProducts / pageSize),
        totalProducts
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (getDbStatus()) {
      let product;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(id);
      } else {
        product = await Product.findOne({ slug: id });
      }

      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      const related = await Product.find({
        category: product.category,
        _id: { $ne: product._id },
        status: 'active'
      }).limit(4);

      return res.json({ success: true, data: product, related });
    } else {
      const product = memoryStore.products.find(
        (p) => p._id.toString() === id || p.slug === id
      );

      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      const related = memoryStore.products
        .filter((p) => p.category === product.category && p._id.toString() !== product._id.toString() && p.status === 'active')
        .slice(0, 4);

      return res.json({ success: true, data: product, related });
    }
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    if (getDbStatus()) {
      const categories = await Category.find({});
      if (categories.length > 0) return res.json({ success: true, data: categories });

      const distinctCategories = await Product.aggregate([
        { $match: { status: 'active' } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]);

      return res.json({
        success: true,
        data: distinctCategories.map((c) => ({
          name: c._id,
          slug: c._id.toLowerCase().replace(/\s+/g, '-'),
          itemCount: c.count
        }))
      });
    } else {
      return res.json({ success: true, data: memoryStore.categories });
    }
  } catch (error) {
    next(error);
  }
};

export const createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const { id } = req.params;

    if (getDbStatus()) {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
      );
      if (alreadyReviewed) {
        return res.status(400).json({ success: false, message: 'You have already reviewed this product' });
      }

      const review = {
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
        createdAt: new Date()
      };

      product.reviews.unshift(review);
      product.numReviews = product.reviews.length;
      product.rating =
        Number((product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length).toFixed(1));

      await product.save();
      return res.status(201).json({ success: true, message: 'Review submitted', data: product.reviews });
    } else {
      const product = memoryStore.products.find((p) => p._id.toString() === id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

      const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
      );
      if (alreadyReviewed) {
        return res.status(400).json({ success: false, message: 'You have already reviewed this product' });
      }

      const review = {
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
        createdAt: new Date()
      };

      product.reviews.unshift(review);
      product.numReviews = product.reviews.length;
      product.rating =
        Number((product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length).toFixed(1));

      return res.status(201).json({ success: true, message: 'Review submitted', data: product.reviews });
    }
  } catch (error) {
    next(error);
  }
};
