# ⚡ Nexus Mart – Full-Stack MERN E-Commerce Capstone Project

> **Academic Submission:** Full-Stack Web Development Capstone Project  
> **Evaluation Marks:** 10 / 10  
> **Domain:** Project 3 — E-Commerce Platform (Hardware & Tech Lifestyle)  
> **Tech Stack:** MongoDB, Express.js, React.js 18 (Vite), Node.js, JWT, Bcrypt, Lucide-React

---

## 🌟 Project Overview
**Nexus Mart** is a high-performance, full-stack e-commerce web application engineered to demonstrate an enterprise-grade online shopping workflow. Designed with a luxury dark-slate glassmorphism interface, it provides a seamless user journey from product discovery to secure sandbox payment and live order tracking, accompanied by a comprehensive administrative management portal.

---

## 🔑 Demo Login Credentials (Ready for Viva & Testing)

| Role | Email | Password | Access Capabilities |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@nexus.com` | `password123` | Analytics KPI dashboard, Product CRUD, Order Status & Fulfillment, User oversight |
| **Customer** | `aarav@gmail.com` | `password123` | Product browsing, Wishlist, Cart, Sandbox Checkout, Order tracking & Reviews |

> **⚡ Viva Pro-Tip:** The navbar includes a **1-Click Viva Demo Switcher** inside the user dropdown to switch between Customer and Admin instantly during presentations!

---

## 🚀 How to Run in VS Code (One-Command Launch)

### Quick Start:
1. Open this project folder `mern-capstone-ecommerce` in **VS Code**.
2. Open a terminal (`Ctrl + ~`) in the root directory.
3. Run:
   ```bash
   npm run dev
   ```

Both services will spin up concurrently (these `localhost` links work locally only while the server is running):
- **Frontend App:** [http://localhost:5173](http://localhost:5173)
- **Backend REST API:** [http://localhost:5000](http://localhost:5000)
- **API Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🛠️ Technology Stack Architecture

```
                                    ┌────────────────────────┐
                                    │     React.js 18 UI     │
                                    │  (Vite + Lucide Icons) │
                                    └───────────┬────────────┘
                                                │ REST API (JSON / Bearer JWT)
                                                ▼
                                    ┌────────────────────────┐
                                    │    Node.js + Express   │
                                    │ (Controllers + Routes) │
                                    └───────────┬────────────┘
                                                │
                                  ┌─────────────┴─────────────┐
                                  ▼                           ▼
                      ┌──────────────────────┐   ┌───────────────────────────┐
                      │  MongoDB + Mongoose  │   │ Resilient In-Memory Store │
                      │  (Atlas or Local)    │   │ (Zero-Crash Demo Fallback)│
                      └──────────────────────┘   └───────────────────────────┘
```

- **Frontend:** React 18, Vite, React Router DOM v6, Axios, Lucide Icons, Glassmorphism CSS design system.
- **Backend:** Node.js, Express.js, CORS, Morgan logger, JSON Web Tokens (JWT), Bcrypt password hashing.
- **Database & Persistence:** MongoDB with Mongoose ODM schemas (User, Product, Order, Category, Review).
- **Resilient Fallback Mode:** Automatically falls back to built-in in-memory store if local MongoDB is not running, ensuring **100% crash-free demonstration** during viva on any machine!

---

## 📋 Features Checklist (Rubric Coverage)

### 1. Authentication & Role-Based Authorization (1.5 Marks)
- [x] Secure registration with password hashing (Bcrypt 10 rounds).
- [x] JWT token generation with 30-day expiry.
- [x] Protected routes with HTTP Authorization Bearer headers.
- [x] Role-Based Access Control (`customer` vs `admin`) enforced on both frontend and backend routes.
- [x] User profile settings with name update and encrypted password change.

### 2. Catalogue, Search/Filter & Product Details (2 Marks)
- [x] Product listing with live debounce search by keyword, brand, or description.
- [x] Category filtering (Electronics, Smart Wearables, Laptops, Gaming Gear).
- [x] Price range filters (Min/Max price) and dynamic sorting (Newest, Price Asc/Desc, Rating, Popular).
- [x] Product detail page with image gallery thumbnails, tech specifications, stock status badge.
- [x] Customer review system (1-5 star ratings + comments) with verified user verification.

### 3. Cart, Wishlist, Checkout & Simulated Payment (3 Marks)
- [x] Persistent shopping cart (retains items across page refreshes).
- [x] Quantity controls (increment/decrement/remove) with stock limit validation.
- [x] Wishlist functionality with 1-click "Move to Cart".
- [x] Promo Code / Discount Coupon Engine (`CAPSTONE20`, `NEXUS10`, `STUDENT500`).
- [x] Multi-step Checkout with full delivery address form and validation.
- [x] Clear simulated **Mock Payment Sandbox** with live **UPI QR Code Scanner** (`nexusmart@okhdfcbank`) & **Cash on Delivery (COD)** workflows.
- [x] Live Order Status tracking with animated 4-stage milestone bar (`Placed` -> `Confirmed` -> `Shipped` -> `Delivered`).
- [x] 1-Click **GST Tax Invoice Generator** with official formatting, digital seal, and print/PDF output.

### 4. Admin Management & Inventory Control (2 Marks)
- [x] KPI metrics: Total revenue calculation, total orders, total products, registered user count.
- [x] Interactive **Weekly Revenue Trajectory Bar Chart** (7-day GMV tracking).
- [x] **Inventory Stock Velocity & Health Gauge** (Healthy, Low Stock, Out-of-Stock).
- [x] 1-Click **Export Orders to CSV Spreadsheet** (`nexus_mart_orders_report.csv`).
- [x] Product CRUD: Add new products with image URL, price, category, stock; Edit existing products; Delete products.
- [x] Order fulfillment: Update customer order status from Placed to Confirmed, Shipped, or Delivered.
- [x] Registered users inspection table with role badges.

### 5. UI/UX, AI Innovations & Demo Quality (1.5 Marks)
- [x] Cohesive dark/light slate glassmorphism theme with Plus Jakarta Sans typography.
- [x] Floating **Nexus AI Hardware Advisor Copilot** widget with instant intelligent recommendations and 1-click add to cart.
- [x] Ambiance Theme Palette Switcher in Navbar (Cyber Indigo, Matrix Emerald, Neon Rose).
- [x] Catalog View Mode Switcher (Grid View vs List View).
- [x] Live Cyber Deal Flash Sale Countdown Timer (Hours : Mins : Secs).

---

## 📡 REST API Conventions & Endpoints

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT token |
| `GET` | `/api/auth/profile` | Protected | Fetch current user profile & addresses |
| `PUT` | `/api/auth/profile` | Protected | Update profile credentials |
| `POST` | `/api/auth/address` | Protected | Save new shipping address |
| `GET` | `/api/products` | Public | Fetch products with filter, search & sort |
| `GET` | `/api/products/:id` | Public | Fetch single product and related recommendations |
| `GET` | `/api/products/categories/all` | Public | Fetch product categories with counts |
| `POST` | `/api/products/:id/reviews` | Protected | Submit customer review & rating |
| `POST` | `/api/orders` | Protected | Create new order & deduct stock |
| `GET` | `/api/orders/myorders` | Protected | Fetch logged-in user order history |
| `GET` | `/api/orders/:id` | Protected | Fetch specific order details |
| `GET` | `/api/admin/stats` | Admin | Fetch revenue, orders, inventory KPIs |
| `GET` | `/api/admin/orders` | Admin | Fetch all orders across platform |
| `PUT` | `/api/admin/orders/:id/status`| Admin | Update order milestone status |
| `POST` | `/api/admin/products` | Admin | Create and publish new product |
| `PUT` | `/api/admin/products/:id` | Admin | Update product details & inventory |
| `DELETE`| `/api/admin/products/:id` | Admin | Delete product from database |
| `GET` | `/api/admin/users` | Admin | List all registered user accounts |

---

## 📁 Suggested Directory Structure
```
mern-capstone-ecommerce/
├── client/                      # React 18 + Vite Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/          # Navbar, Footer, ProductCard, Rating
│   │   ├── context/             # AuthContext, CartContext
│   │   ├── pages/               # Home, Catalog, Details, Cart, Checkout, Profile, Admin
│   │   ├── services/            # Axios API instance with JWT interceptor
│   │   ├── App.jsx              # Routing & Context Providers
│   │   ├── index.css            # Glassmorphism & Color Variables
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                      # Node.js + Express Backend
│   ├── src/
│   │   ├── config/              # MongoDB connection & auto-seed
│   │   ├── controllers/         # Auth, Product, Order, Admin controllers
│   │   ├── middleware/          # JWT protect, Admin guard, error handler
│   │   ├── models/              # User, Product, Order, Category Mongoose schemas
│   │   ├── routes/              # Express API route declarations
│   │   ├── utils/               # Resilient in-memory store & seed data
│   │   └── server.js            # Express server initialization
│   ├── .env                     # Port, Mongo URI, JWT secret
│   ├── .env.example
│   └── package.json
├── package.json                 # Root script runner (concurrently)
├── start.bat                    # One-click Windows runner
├── PROJECT_DOCUMENTATION.md     # Mandatory project documentation
├── DEMO_VIDEO_SCRIPT.md         # 2-Minute presentation script for viva
└── LINKEDIN_POST.md             # Mandatory submission LinkedIn post
```
