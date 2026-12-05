import bcrypt from 'bcryptjs';

// Pre-hashed passwords for 'password123'
const defaultHashedPassword = bcrypt.hashSync('password123', 10);

export const initialCategories = [
  { _id: 'cat_1', name: 'Electronics & Audio', slug: 'electronics-audio', description: 'Premium headphones, audio equipment and smart tech', itemCount: 6 },
  { _id: 'cat_2', name: 'Smart Wearables', slug: 'smart-wearables', description: 'Smartwatches, fitness bands and augmented gear', itemCount: 4 },
  { _id: 'cat_3', name: 'Laptops & Workstations', slug: 'laptops-workstations', description: 'Pro creator laptops and high-performance rigs', itemCount: 4 },
  { _id: 'cat_4', name: 'Gaming Gear', slug: 'gaming-gear', description: 'Mechanical keyboards, mice and gaming monitors', itemCount: 4 }
];

export const initialUsers = [
  {
    _id: '6601a1b2c3d4e5f6a7b8c9d0',
    name: 'Admin Nexus',
    email: 'admin@nexus.com',
    password: defaultHashedPassword,
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    addresses: [
      {
        _id: 'addr_1',
        street: '100 Silicon Boulevard',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560001',
        country: 'India',
        phone: '+91 9876543210',
        isDefault: true
      }
    ],
    createdAt: new Date('2026-01-15')
  },
  {
    _id: '6601a1b2c3d4e5f6a7b8c9d1',
    name: 'Aarav Sharma',
    email: 'aarav@gmail.com',
    password: defaultHashedPassword,
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    addresses: [
      {
        _id: 'addr_2',
        street: '42 Cyber City, DLF Phase 2',
        city: 'Gurugram',
        state: 'Haryana',
        postalCode: '122002',
        country: 'India',
        phone: '+91 9811223344',
        isDefault: true
      }
    ],
    createdAt: new Date('2026-02-10')
  }
];

export const initialProducts = [
  {
    _id: '6601b1b2c3d4e5f6a7b8c901',
    name: 'AeroPulse Wireless Studio Pro',
    slug: 'aeropulse-wireless-studio-pro',
    description: 'Flagship active noise-cancelling over-ear headphones with 45-hour battery life, high-res lossless audio, spatial surround sound and memory foam ear cushions.',
    price: 18999,
    originalPrice: 24999,
    category: 'Electronics & Audio',
    brand: 'AeroPulse',
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 4.8,
    numReviews: 42,
    specs: [
      { key: 'Driver Size', value: '45mm Custom Neodymium' },
      { key: 'Battery Life', value: '45 Hours (ANC On)' },
      { key: 'Connectivity', value: 'Bluetooth 5.3 + Lossless USB-C' },
      { key: 'Weight', value: '254g' }
    ],
    status: 'active',
    reviews: [
      {
        user: '6601a1b2c3d4e5f6a7b8c9d1',
        name: 'Aarav Sharma',
        rating: 5,
        comment: 'Crystal clear acoustics and the noise cancellation blocks subway train noises effortlessly!',
        createdAt: new Date('2026-03-01')
      }
    ],
    createdAt: new Date('2026-01-20')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c902',
    name: 'OmniWatch Ultra Titanium X',
    slug: 'omniwatch-ultra-titanium-x',
    description: 'Precision aerospace titanium aerospace smartwatch featuring ECG monitor, dual-frequency GPS, AMOLED 2000-nit display and 100m dive resistance.',
    price: 32999,
    originalPrice: 39999,
    category: 'Smart Wearables',
    brand: 'Omni',
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 4.9,
    numReviews: 28,
    specs: [
      { key: 'Material', value: 'Grade 5 Aerospace Titanium' },
      { key: 'Screen', value: '1.96-inch Sapphire Glass AMOLED' },
      { key: 'Battery', value: 'Up to 7 Days Extreme Mode' },
      { key: 'Sensors', value: 'SpO2, ECG, Skin Temp, Altimeter' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-01-22')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c903',
    name: 'CyberBook Pro 16 M-Edition',
    slug: 'cyberbook-pro-16-m-edition',
    description: 'Ultimate workstation laptop powered by a 16-core CPU, 32GB Unified RAM, 1TB NVMe Gen4 SSD, and a 120Hz Liquid Retina XDR display for engineers and video editors.',
    price: 149999,
    originalPrice: 169999,
    category: 'Laptops & Workstations',
    brand: 'CyberSys',
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 5.0,
    numReviews: 19,
    specs: [
      { key: 'Processor', value: '16-Core Quantum Silicon' },
      { key: 'Memory', value: '32GB LPDDR5X' },
      { key: 'Storage', value: '1TB Ultra-Fast SSD' },
      { key: 'Display', value: '16.2" Mini-LED 3456x2234 @ 120Hz' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-01-25')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c904',
    name: 'Vortex Mechanical Keyboard RGB',
    slug: 'vortex-mechanical-keyboard-rgb',
    description: 'Hot-swappable custom linear switch mechanical keyboard with CNC aluminum chassis, sound-dampening silicone gasket mount and PBT doubleshot keycaps.',
    price: 9499,
    originalPrice: 12999,
    category: 'Gaming Gear',
    brand: 'VortexTech',
    stock: 22,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.7,
    numReviews: 35,
    specs: [
      { key: 'Switches', value: 'Pre-lubed Cream Linear Switches' },
      { key: 'Mounting', value: 'Gasket Mounted with Poron Foam' },
      { key: 'Backlight', value: 'South-facing Per-key RGB' },
      { key: 'Layout', value: '75% Compact Layout' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-01')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c905',
    name: 'Lumio Spatial Smart Speaker',
    slug: 'lumio-spatial-smart-speaker',
    description: 'Room-filling 360-degree acoustic speaker with ambient aura LED halo lighting, voice assistant integration and multi-room WiFi stream synchronization.',
    price: 11499,
    originalPrice: 14999,
    category: 'Electronics & Audio',
    brand: 'Lumio',
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.6,
    numReviews: 14,
    specs: [
      { key: 'Audio Output', value: '80W Peak 360° Sound' },
      { key: 'Connectivity', value: 'AirPlay 2, Spotify Connect, BT 5.2' },
      { key: 'Aura Light', value: '16M Color reactive lighting' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-05')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c906',
    name: 'Phantom Wireless Gaming Mouse 8K',
    slug: 'phantom-wireless-gaming-mouse-8k',
    description: 'Ultralight 49g esports gaming mouse equipped with 30,000 DPI optical sensor, 8000Hz hyper-polling rate and zero-latency optical microswitches.',
    price: 6999,
    originalPrice: 8999,
    category: 'Gaming Gear',
    brand: 'VortexTech',
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.8,
    numReviews: 53,
    specs: [
      { key: 'Weight', value: '49 Grams Featherweight' },
      { key: 'Sensor', value: 'PixArt Flagship 30K Optical' },
      { key: 'Polling Rate', value: '8000Hz (0.125ms latency)' },
      { key: 'Battery', value: '90 Hours continuous gaming' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-12')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c907',
    name: 'Apex 34" Curved QD-OLED 240Hz Gaming Display',
    slug: 'apex-34-curved-qd-oled-240hz',
    description: 'Ultrawide 3440x1440p QD-OLED monitor with 0.03ms response time, infinite 1,500,000:1 contrast ratio, DisplayHDR True Black 400, and 99.3% DCI-P3 color gamut.',
    price: 64999,
    originalPrice: 79999,
    category: 'Gaming Gear',
    brand: 'ApexVision',
    stock: 9,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 4.9,
    numReviews: 24,
    specs: [
      { key: 'Panel Type', value: 'Quantum Dot OLED (QD-OLED)' },
      { key: 'Refresh Rate', value: '240Hz G-Sync & FreeSync Premium' },
      { key: 'Resolution', value: '3440 x 1440 Ultrawide 21:9' },
      { key: 'Response Time', value: '0.03ms GtG' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-14')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c908',
    name: 'StreamPro XLR Studio Broadcast Mic',
    slug: 'streampro-xlr-studio-broadcast-mic',
    description: 'Dynamic cardioid broadcast studio microphone tuned for rich podcast voice clarity, integrated pop filter, shock-mount rejection and dual XLR/USB-C interface.',
    price: 14499,
    originalPrice: 17999,
    category: 'Electronics & Audio',
    brand: 'StreamPro',
    stock: 14,
    images: [
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.8,
    numReviews: 31,
    specs: [
      { key: 'Polar Pattern', value: 'Cardioid Directional' },
      { key: 'Sample Rate', value: '24-bit / 96kHz High-Res' },
      { key: 'Connector', value: 'Dual XLR & USB-C with zero-latency jack' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-16')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c909',
    name: 'AuraSync Ambient RGB Screenbar Light',
    slug: 'aurasync-ambient-rgb-screenbar',
    description: 'Auto-dimming monitor lightbar with rear reactive ambient RGB backlighting, wireless rotary touch puck controller and zero screen glare asymmetrical optical design.',
    price: 4999,
    originalPrice: 6999,
    category: 'Electronics & Audio',
    brand: 'Lumio',
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.7,
    numReviews: 44,
    specs: [
      { key: 'Illumination', value: 'Asymmetric 500 Lux Anti-Glare' },
      { key: 'Color Temp', value: '2700K - 6500K Stepless' },
      { key: 'Controls', value: 'Wireless 2.4GHz Rotary Dial' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-18')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c910',
    name: 'NeuralGlass AR Vision Smart Eyewear',
    slug: 'neuralglass-ar-vision-smart-eyewear',
    description: 'Next-gen titanium frame AR smart glasses featuring dual 4K Micro-OLED displays, 120Hz spatial bone-conduction audio, real-time AI live translator, and heads-up route navigation.',
    price: 44999,
    originalPrice: 54999,
    category: 'Smart Wearables',
    brand: 'NeuralTech',
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 4.9,
    numReviews: 38,
    specs: [
      { key: 'Optics', value: 'Dual Micro-OLED 4K 120Hz' },
      { key: 'Frame Material', value: '68g Ultra-light Titanium Alloy' },
      { key: 'Audio', value: 'Directional Binaural Bone Conduction' },
      { key: 'AI Copilot', value: 'On-device Neural Engine with Whisper' }
    ],
    status: 'active',
    reviews: [
      {
        user: '6601a1b2c3d4e5f6a7b8c9d1',
        name: 'Aarav Sharma',
        rating: 5,
        comment: 'The HUD heads-up display and real-time translation feels like living in 2035!',
        createdAt: new Date('2026-03-02')
      }
    ],
    createdAt: new Date('2026-02-20')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c911',
    name: 'Titanium MechPad Custom Macro Deck',
    slug: 'titanium-mechpad-custom-macro-deck',
    description: 'Precision CNC machined aluminum macro deck with 12 hot-swap tactile switches, 3 stepped rotary encoders, and individualized mini OLED key displays for developers & editors.',
    price: 8999,
    originalPrice: 11999,
    category: 'Gaming Gear',
    brand: 'VortexTech',
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 4.8,
    numReviews: 29,
    specs: [
      { key: 'Encoders', value: '3 Stepped CNC Aluminum Rotary Dials' },
      { key: 'Keys', value: '12 Programmable Mechanical Hot-Swap Keys' },
      { key: 'Displays', value: 'Individual 72x72 OLED icon displays' },
      { key: 'Software', value: 'Open-source VIA & QMK Firmware support' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-22')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c912',
    name: 'CyberCore Liquid eGPU 4090 Workstation Dock',
    slug: 'cybercore-liquid-egpu-4090-dock',
    description: 'Thunderbolt 5 desktop external graphics enclosure featuring an integrated 360mm copper radiator liquid loop, 850W Platinum power supply, and front status telemetry screen.',
    price: 89999,
    originalPrice: 109999,
    category: 'Laptops & Workstations',
    brand: 'CyberSys',
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 5.0,
    numReviews: 16,
    specs: [
      { key: 'Interface', value: 'Thunderbolt 5 (80Gbps Bi-directional)' },
      { key: 'Cooling', value: 'Custom 360mm AIO Liquid Loop' },
      { key: 'Power Delivery', value: '100W Host Laptop Charging + 850W PSU' },
      { key: 'Compatibility', value: 'Windows 11 & macOS Sonoma' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-24')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c913',
    name: 'PulseRing Horizon Smart Health Ring',
    slug: 'pulsering-horizon-smart-health-ring',
    description: 'Featherlight 3.8-gram medical-grade titanium biometric ring with continuous heart-rate variability, clinical sleep architecture analysis, and 8-day uninterrupted battery life.',
    price: 19999,
    originalPrice: 24999,
    category: 'Smart Wearables',
    brand: 'Omni',
    stock: 16,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.8,
    numReviews: 47,
    specs: [
      { key: 'Weight', value: '3.8 Grams (Barely noticeable)' },
      { key: 'Water Resistance', value: '100m Submersible (Titanium PVD)' },
      { key: 'Sensors', value: 'Photoplethysmography (PPG) + Skin Temp' },
      { key: 'Battery', value: '8 Days on single inductive charge' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-25')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c914',
    name: 'AeroShield MagSafe Cyberpunk 100W PowerBank',
    slug: 'aeroshield-magsafe-cyberpunk-100w-powerbank',
    description: 'Transparent visual cyberpunk chassis enclosing high-density EV-grade battery cells, dual 100W USB-C bi-directional fast charging, and live active wattage status OLED display.',
    price: 5499,
    originalPrice: 7999,
    category: 'Electronics & Audio',
    brand: 'Lumio',
    stock: 35,
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
    rating: 4.9,
    numReviews: 62,
    specs: [
      { key: 'Capacity', value: '25,600mAh (Airline TSA Approved)' },
      { key: 'Power Output', value: '100W PD 3.0 / PPS Fast Charging' },
      { key: 'Display', value: 'Real-time Wattage & Battery Health OLED' },
      { key: 'Wireless', value: '15W Qi2 / MagSafe Magnetic' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-26')
  },
  {
    _id: '6601b1b2c3d4e5f6a7b8c915',
    name: 'NovaArc Wireless Hi-Fi Planar Earbuds',
    slug: 'novaarc-wireless-hi-fi-planar-earbuds',
    description: 'Audiophile dual-driver planar magnetic wireless earbuds supporting Sony LDAC 990kbps lossless streaming, 45dB intelligent noise cancelling, and multipoint Bluetooth 5.4.',
    price: 12999,
    originalPrice: 16999,
    category: 'Electronics & Audio',
    brand: 'AeroPulse',
    stock: 24,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
    rating: 4.8,
    numReviews: 33,
    specs: [
      { key: 'Drivers', value: '10mm Planar Magnetic + 6mm Dynamic' },
      { key: 'Codecs', value: 'LDAC, aptX Adaptive, AAC Lossless' },
      { key: 'ANC', value: '45dB Hybrid Adaptive cancellation' },
      { key: 'Battery', value: '38 Hours total with wireless case' }
    ],
    status: 'active',
    reviews: [],
    createdAt: new Date('2026-02-28')
  }
];

export const validCoupons = {
  'CAPSTONE20': { code: 'CAPSTONE20', discountPercent: 20, description: '20% Capstone Special Discount' },
  'NEXUS10': { code: 'NEXUS10', discountPercent: 10, description: '10% Storewide Welcome Discount' },
  'STUDENT500': { code: 'STUDENT500', flatDiscount: 500, description: '₹500 Flat Student Hardware Grant' }
};

export const initialOrders = [
  {
    _id: '6601c1b2c3d4e5f6a7b8c001',
    user: '6601a1b2c3d4e5f6a7b8c9d1',
    orderNumber: 'ORD-892144',
    orderItems: [
      {
        product: '6601b1b2c3d4e5f6a7b8c901',
        name: 'AeroPulse Wireless Studio Pro',
        price: 18999,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
      }
    ],
    shippingAddress: {
      fullName: 'Aarav Sharma',
      street: '42 Cyber City, DLF Phase 2',
      city: 'Gurugram',
      state: 'Haryana',
      postalCode: '122002',
      country: 'India',
      phone: '+91 9811223344'
    },
    paymentMethod: 'Mock Payment Sandbox',
    paymentResult: {
      id: 'TXN_TEST_998124',
      status: 'COMPLETED',
      updateTime: new Date('2026-03-01').toISOString(),
      emailAddress: 'aarav@gmail.com'
    },
    itemsPrice: 18999,
    taxPrice: 3419,
    shippingPrice: 0,
    totalPrice: 22418,
    isPaid: true,
    paidAt: new Date('2026-03-01T10:15:00Z'),
    orderStatus: 'Delivered',
    deliveredAt: new Date('2026-03-03T14:30:00Z'),
    timeline: [
      { status: 'Placed', timestamp: new Date('2026-03-01T10:15:00Z'), note: 'Order placed by customer' },
      { status: 'Confirmed', timestamp: new Date('2026-03-01T11:00:00Z'), note: 'Order approved & packed' },
      { status: 'Shipped', timestamp: new Date('2026-03-02T09:30:00Z'), note: 'Dispatched via Express Courier' },
      { status: 'Delivered', timestamp: new Date('2026-03-03T14:30:00Z'), note: 'Handed over to recipient' }
    ],
    createdAt: new Date('2026-03-01T10:15:00Z')
  }
];

// In-Memory store instance for offline fallback
class MemoryStore {
  constructor() {
    this.users = [...initialUsers];
    this.products = [...initialProducts];
    this.categories = [...initialCategories];
    this.orders = [...initialOrders];
  }
}

export const memoryStore = new MemoryStore();
