import mongoose from 'mongoose';

const reviewSummarySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    slug: { type: String, lowercase: true },
    description: { type: String, required: [true, 'Description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    originalPrice: { type: Number, default: 0 },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    brand: { type: String, default: 'Nexus' },
    stock: { type: Number, required: true, default: 10, min: 0 },
    images: {
      type: [String],
      default: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80']
    },
    featured: { type: Boolean, default: false },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    reviews: [reviewSummarySchema],
    specs: [
      {
        key: { type: String },
        value: { type: String }
      }
    ],
    status: { type: String, enum: ['active', 'draft', 'out_of_stock'], default: 'active' }
  },
  { timestamps: true }
);

// Auto slug generation
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
  next();
});

const Product = mongoose.model('Product', productSchema);
export default Product;
