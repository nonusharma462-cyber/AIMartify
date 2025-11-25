



import { Product, Category, Order, Review, Banner, BundleOffer, Notification } from './types';

export const DUMMY_BUNDLE_OFFERS: BundleOffer[] = [
    { id: 1, buy: 2, getPercentOff: 5, description: "Buy 2, Get 5% Off" },
    { id: 2, buy: 2, getPercentOff: 10, description: "Buy 2, Get 10% Off" },
    { id: 3, buy: 3, getPercentOff: 15, description: "Buy 3, Get 15% Off" },
    { id: 4, buy: 5, getPercentOff: 20, description: "Buy 5, Get 20% Off" },
];

export const DUMMY_CATEGORIES: Category[] = [
  { id: 1, name: 'Supplements', imageUrl: 'https://images.unsplash.com/photo-1575024357670-2b5164f47061?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Diagnostics', imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Skincare', imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Fitness', imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop' },
];

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "MediFoam Cleanser",
    categoryId: 3,
    costOfProduct: 150,
    sellingPrice: 299,
    comparePrice: 399,
    deliveryCost: 50,
    rating: 4.8,
    imageUrls: [
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1599305090499-a46d33de0898?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620916566398-39f1686d707d?q=80&w=800&auto=format&fit=crop"
    ],
    shortDescription: "Gentle foam cleanser for all skin types.",
    longDescription: "Our MediFoam Cleanser provides a deep yet gentle cleanse, removing impurities without stripping the skin's natural moisture. Formulated for all skin types, including sensitive skin.",
    tags: ["skincare", "cleanser", "face wash", "sensitive skin", "acne"],
    status: "Active",
    stock: 150,
    bundleOfferId: 2, // Buy 2, Get 10% Off
    freeDeliveryOnTwo: true, // Special Offer!
    ingredients: ["Aqua", "Glycerin", "Salicylic Acid", "Cocamidopropyl Betaine"],
    indications: ["Acne treatment", "Daily facial cleansing", "Oil control"],
    contraindications: ["Do not use on broken skin."],
    dosageInstructions: {
      dose: "A small amount",
      frequency: "Twice daily (morning and night)",
      duration: "Continuous use"
    },
    isPrescription: false,
  },
  {
    id: 2,
    name: "MediMulti Vitamins",
    categoryId: 1,
    costOfProduct: 250,
    sellingPrice: 499,
    deliveryCost: 0,
    rating: 4.9,
    imageUrls: ["https://images.unsplash.com/photo-1628102490712-ad286435f271?q=80&w=800&auto=format&fit=crop"],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    shortDescription: "Complete daily multivitamin for overall health.",
    longDescription: "MediMulti Vitamins are packed with essential vitamins and minerals to support your daily health. Clinically proven to boost immunity and improve energy levels. Take one capsule daily.",
    tags: ["vitamins", "health", "supplements", "immunity", "energy"],
    status: "Active",
    stock: 75,
    bundleOfferId: 3, // Buy 3, Get 15% Off
    freeDeliveryOnTwo: false,
    ingredients: ["Vitamin A", "Vitamin C", "Vitamin D3", "Zinc", "Magnesium"],
    indications: ["General wellness", "Immunity support", "Energy boost", "Nutritional deficiency"],
    dosageInstructions: {
      dose: "One capsule",
      frequency: "Once daily with a meal",
      duration: "3 months"
    },
    isPrescription: false,
  },
  {
    id: 3,
    name: "MediSkin Cream",
    categoryId: 3,
    costOfProduct: 180,
    sellingPrice: 349,
    comparePrice: 450,
    deliveryCost: 50,
    rating: 4.7,
    imageUrls: ["https://images.unsplash.com/photo-1620916566398-39f1686d707d?q=80&w=800&auto=format&fit=crop"],
    shortDescription: "Hydrating and restorative skin cream.",
    longDescription: "MediSkin Cream provides intense hydration and helps restore the skin's natural barrier. Suitable for daily use on face and body to combat dryness and improve skin texture.",
    tags: ["skincare", "cream", "moisturizer", "health", "dry skin", "eczema"],
    status: "Active",
    stock: 200,
    ingredients: ["Ceramides", "Hyaluronic Acid", "Glycerin", "Niacinamide"],
    indications: ["Dry skin", "Eczema relief", "Skin hydration", "Barrier repair"],
    dosageInstructions: {
      dose: "Apply liberally as needed",
      frequency: "1-2 times daily",
      duration: "As required"
    },
    isPrescription: false,
  },
  {
    id: 4,
    name: "ImmunoBoost Elderberry Syrup",
    categoryId: 1,
    costOfProduct: 500,
    sellingPrice: 899,
    deliveryCost: 0,
    rating: 4.6,
    imageUrls: ["https://picsum.photos/seed/immunoboost/800/800"],
    shortDescription: "Natural immune system support with elderberry and zinc.",
    longDescription: "Strengthen your body's defenses with our potent ImmunoBoost syrup. Made from organic elderberries, zinc, and vitamin C, it's a great-tasting way to stay healthy year-round. Ideal for preventing common colds and reducing flu symptoms.",
    tags: ["immune", "health", "cold", "flu", "vitamins", "syrup"],
    status: "Inactive",
    stock: 0,
    ingredients: ["Elderberry Extract", "Zinc Gluconate", "Vitamin C", "Honey"],
    indications: ["Immune support", "Cold and flu prevention", "Sore throat relief"],
    contraindications: ["Not for children under 2 years."],
    dosageInstructions: {
      dose: "10ml for adults, 5ml for children",
      frequency: "Once daily for prevention, twice for symptoms",
      duration: "Up to 7 days"
    },
    isPrescription: false,
  },
  {
    id: 5,
    name: "Digital Blood Pressure Monitor",
    categoryId: 2,
    costOfProduct: 1500,
    sellingPrice: 2499,
    comparePrice: 2999,
    deliveryCost: 100,
    rating: 4.8,
    imageUrls: ["https://picsum.photos/seed/bpm/800/800"],
    shortDescription: "Accurate and easy-to-use home blood pressure monitor.",
    longDescription: "Keep track of your cardiovascular health with our clinically validated Digital Blood Pressure Monitor. It features a large, easy-to-read display, memory for two users, and an irregular heartbeat detector. Syncs with our mobile app for easy tracking.",
    tags: ["health", "blood pressure", "heart", "monitor", "hypertension"],
    status: "Active",
    stock: 50,
    ingredients: ["N/A - Medical Device"],
    indications: ["Blood pressure monitoring", "Hypertension management", "Heart rate tracking"],
    dosageInstructions: {
      dose: "N/A",
      frequency: "As per doctor's advice",
      duration: "Long-term monitoring"
    },
    isPrescription: false,
  },
  {
    id: 6,
    name: "MediMoist Hydrating Cream",
    categoryId: 3,
    costOfProduct: 220,
    sellingPrice: 499,
    deliveryCost: 0,
    rating: 4.7,
    imageUrls: ["https://picsum.photos/seed/medimoist/800/800"],
    shortDescription: "Intense hydration for dry and sensitive skin.",
    longDescription: "Formulated with hyaluronic acid and ceramides, MediMoist provides 24-hour hydration without clogging pores. Its gentle, fragrance-free formula is perfect for individuals with eczema or chronically dry skin. A small amount is enough to restore your skin's natural moisture barrier.",
    tags: ["skincare", "dry skin", "moisturizer", "sensitive", "eczema"],
    status: "Active",
    stock: 120,
    bundleOfferId: 1, // Buy 2, Get 5% Off
    ingredients: ["Hyaluronic Acid", "Ceramides", "Glycerin", "Dimethicone"],
    indications: ["Severe dryness", "Eczema", "Sensitive skin", "Post-procedure skin care"],
    contraindications: ["Avoid contact with eyes."],
    dosageInstructions: {
      dose: "Generous amount",
      frequency: "Apply twice daily to affected areas",
      duration: "Continuous for best results"
    },
    isPrescription: false,
  }
];

// Fix: Added dummy banner data to be used in the new banner management feature.
export const DUMMY_BANNERS: Banner[] = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop',
    caption: 'Quality Healthcare Products at Your Doorstep',
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1593340099304-c36183a15a86?q=80&w=1200&auto=format&fit=crop',
    caption: 'Congratulations! You unlocked FREE Delivery for orders over ₹5000.',
  }
];


export const DUMMY_ORDERS: Order[] = [
    {
        id: 'ORD-101',
        customerName: 'John Doe',
        customerEmail: 'john.doe@example.com',
        customerPhone: '9876543210',
        address: '123 Main St, Anytown, USA, 12345',
        items: [
            {...DUMMY_PRODUCTS[0], quantity: 2},
            {...DUMMY_PRODUCTS[2], quantity: 1}
        ],
        subtotal: 947,
        deliveryCharge: 100,
        discount: 0,
        bundleDiscount: 59.8,
        total: 987.2,
        status: 'Delivered',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        paymentMethod: 'UPI',
        paymentStatus: 'Paid',
        paymentReferenceId: 'UPI-123456789',
        customerUpiId: 'johndoe@okbank',
        transactionTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        expectedDeliveryDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        courierName: 'Delhivery',
        trackingNumber: 'DEL123456789'
    },
    {
        id: 'ORD-102',
        customerName: 'Jane Smith',
        customerEmail: 'jane.smith@example.com',
        customerPhone: '8765432109',
        address: '456 Oak Ave, Anytown, USA, 12345',
        items: [
            {...DUMMY_PRODUCTS[1], quantity: 1}
        ],
        subtotal: 499,
        deliveryCharge: 0,
        discount: 0,
        bundleDiscount: 0,
        total: 499,
        status: 'Shipped',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        paymentMethod: 'COD',
        paymentStatus: 'Pending',
        courierName: 'Blue Dart',
        trackingNumber: 'BLD987654321'
    },
    {
        id: 'ORD-103',
        customerName: 'Peter Jones',
        customerEmail: 'peter.jones@example.com',
        customerPhone: '7654321098',
        address: '789 Pine Ln, Anytown, USA, 12345',
        items: [
            {...DUMMY_PRODUCTS[5], quantity: 3}
        ],
        subtotal: 1497,
        deliveryCharge: 0,
        discount: 0,
        bundleDiscount: 224.55,
        total: 1272.45,
        status: 'Processing',
        date: new Date().toISOString(),
        paymentMethod: 'UPI',
        paymentStatus: 'Paid',
        paymentReferenceId: 'UPI-987654321',
        customerUpiId: 'peterj@mypsp',
        transactionTime: new Date().toISOString(),
    },
    {
        id: 'ORD-104',
        customerName: 'Sita Kumari',
        customerEmail: 'sita.k@example.com',
        customerPhone: '6543210987',
        address: '111 Banyan Ct, Sometown, USA, 54321',
        items: [
            {...DUMMY_PRODUCTS[2], quantity: 1},
            {...DUMMY_PRODUCTS[4], quantity: 1}
        ],
        subtotal: 2848,
        deliveryCharge: 150,
        discount: 100,
        bundleDiscount: 0,
        total: 2898,
        status: 'Placed',
        date: new Date().toISOString(),
        paymentMethod: 'COD',
        paymentStatus: 'Pending',
        customerNotes: 'Please deliver between 10 AM and 2 PM.'
    },
    {
        id: 'ORD-105',
        customerName: 'Amit Singh',
        customerEmail: 'amit.s@example.com',
        customerPhone: '5432109876',
        address: '222 Cedar Dr, Villagetown, USA, 67890',
        items: [
            {...DUMMY_PRODUCTS[0], quantity: 1}
        ],
        subtotal: 299,
        deliveryCharge: 50,
        discount: 0,
        bundleDiscount: 0,
        total: 349,
        status: 'Cancelled',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        paymentMethod: 'UPI',
        paymentStatus: 'Paid',
        paymentReferenceId: 'UPI-555666777',
        customerUpiId: 'amitsingh@ybl',
        transactionTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    }
];

export const DUMMY_REVIEWS: Review[] = [
  {
    id: 1,
    productId: 2,
    name: 'Priya Sharma',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    comment: 'MediSphere has been a game-changer for my family. The AI assistant helped me find the right vitamins for my parents, and the product visuals are incredibly helpful. Fast delivery and great prices!'
  },
  {
    id: 2,
    productId: 1,
    name: 'Rohan Gupta',
    avatarUrl: 'https://i.pravatar.cc/150?img=2',
    rating: 5,
    comment: 'As a fitness enthusiast, I rely on quality supplements. MediSphere offers a fantastic range, and the product descriptions are very detailed. The checkout process was seamless.'
  },
  {
    id: 3,
    productId: 6,
    name: 'Anjali Verma',
    avatarUrl: 'https://i.pravatar.cc/150?img=3',
    rating: 4,
    comment: 'I ordered the MediMoist cream for my sensitive skin, and it works wonders. My only suggestion would be to offer more bundle deals. Otherwise, a fantastic experience.'
  }
];

export const DUMMY_NOTIFICATIONS: Notification[] = [
    {
        id: 1,
        orderId: 'ORD-101',
        message: 'Order #ORD-101 has been delivered.',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        isRead: true,
    },
    {
        id: 2,
        orderId: 'ORD-102',
        message: 'Order #ORD-102 has been shipped.',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        isRead: false,
    },
    {
        id: 3,
        orderId: 'ORD-103',
        message: 'Payment for order #ORD-103 has been verified.',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        isRead: false,
    }
];
