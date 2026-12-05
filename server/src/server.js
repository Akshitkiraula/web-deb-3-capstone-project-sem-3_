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

let dbReadyPromise = null;
app.use(async (req, res, next) => {
  if (!dbReadyPromise) {
    dbReadyPromise = connectDB();
  }
  await dbReadyPromise;
  next();
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

const sendStatusResponse = (req, res, heading, payload) => {
  if (req.headers.accept && req.headers.accept.includes('text/html')) {
    const frontendUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    return res.send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${heading}</title></head>
<body style="font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:2rem;line-height:1.6">
  <h1 style="color:#38bdf8;margin-top:0">${heading}</h1>
  <p><strong>Status:</strong> <span style="color:#34d399">${payload.status}</span> | <strong>Database:</strong> ${payload.database}</p>
  <pre style="background:#1e293b;padding:1rem;border-radius:8px;overflow:auto">${JSON.stringify(payload, null, 2)}</pre>
  <ul>
    <li><a style="color:#7dd3fc" href="/">API Root (/)</a></li>
    <li><a style="color:#7dd3fc" href="/api/health">/api/health</a></li>
    <li><a style="color:#7dd3fc" href="/api/products">/api/products</a></li>
    <li><a style="color:#7dd3fc" href="/api/products/categories/all">/api/products/categories/all</a></li>
    <li>Frontend App: <a style="color:#7dd3fc" href="${frontendUrl}">${frontendUrl}</a></li>
  </ul>
</body>
</html>`);
  }

  return res.json(payload);
};

// Root route
app.get('/', (req, res) => {
  sendStatusResponse(req, res, 'Nexus Mart - Backend REST API (ONLINE)', {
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
  });
});

// Health check & Capstone metadata route
app.get('/api/health', (req, res) => {
  sendStatusResponse(req, res, 'Nexus Mart - API Health Check (ONLINE)', {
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
  dbReadyPromise = connectDB();
  await dbReadyPromise;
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

if (!process.env.VERCEL) {
  startServer();
}

export default app;
