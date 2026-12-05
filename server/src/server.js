import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB, getDbStatus } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.get('/favicon.ico', (req, res) => res.status(204).end());

// Root route
app.get('/', (req, res) => {
  const payload = {
    status: 'ONLINE',
    project: 'Nexus Mart - MERN Capstone E-Commerce Platform',
    version: '1.0.0',
    database: getDbStatus() ? 'MongoDB Connected' : 'Resilient In-Memory Mode (Active)',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      auth: '/api/auth',
      orders: '/api/orders',
      admin: '/api/admin'
    },
    frontend: process.env.CLIENT_URL || 'http://localhost:5173'
  };

  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    return res.send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Nexus Mart Backend API</title></head>
<body style="font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:2rem;line-height:1.6">
  <h1 style="color:#38bdf8;margin-top:0">Nexus Mart - Backend REST API (ONLINE)</h1>
  <p><strong>Database:</strong> ${payload.database}</p>
  <ul>
    <li><a style="color:#7dd3fc" href="/api/health">/api/health</a></li>
    <li><a style="color:#7dd3fc" href="/api/products">/api/products</a></li>
    <li><a style="color:#7dd3fc" href="/api/products/categories/all">/api/products/categories/all</a></li>
    <li>Frontend App: <a style="color:#7dd3fc" href="${payload.frontend}">${payload.frontend}</a></li>
  </ul>
</body>
</html>`);
  }

  res.json(payload);
});

// Health check & Capstone metadata route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    project: 'Nexus Mart - MERN Capstone E-Commerce Platform',
    version: '1.0.0',
    database: getDbStatus() ? 'MongoDB Connected' : 'Resilient In-Memory Mode (Active)',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Error Handling Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to Database & start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Nexus Mart Server running in ${process.env.NODE_ENV || 'development'} mode`);
    console.log(`📡 Backend API: http://localhost:${PORT}`);
    console.log(`🌐 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`🔑 Demo Admin: admin@nexus.com | password123`);
    console.log(`👤 Demo Customer: aarav@gmail.com | password123`);
    console.log(`======================================================\n`);
  });
};

startServer();

export default app;
