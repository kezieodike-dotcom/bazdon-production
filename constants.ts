
import { Service, ServiceCategory, Order, Stat, OrderStatus } from './types';

export const SERVICES: Service[] = [
  {
    id: 'business-cards',
    title: 'Business Cards',
    description: 'Premium business cards with various finishes and paper stocks.',
    category: ServiceCategory.PRINT,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtotlC3RtLZ1qX5rEbQT4lIPaa1CqvQNheFNGGBNpcpt8je-hV-S8hil3DuLZXarB2FOft9TMfU-lIMPvCLQa6OIuBKKh_ecZFqFAE3YWl4Q65-_r6osGDIqzpLXpmmzyuoW-J-RzfaW0nv8pSNWFmbefbD1wQ9LJcaK7Rom5YhRYS_DBjlAP-InLQeTRUIPO-UcBfbueCRBRZgnPq20mGe85-AhLeiDvvbrl6i5R0FCLFhCV4bObaa1QXo8MfsA9gGHeBf4pxv4',
    icon: 'credit_card',
    basePrice: 50,
    options: {
      sizes: [
        { id: 'standard', name: 'Standard (3.5" x 2")', price: 0 },
        { id: 'square', name: 'Square (2.5" x 2.5")', price: 10 },
      ],
      materials: [
        { id: 'matte', name: 'Matte Cardstock', price: 0 },
        { id: 'glossy', name: 'Premium Glossy', price: 15 },
        { id: 'recycled', name: 'Recycled Fiber', price: 5 },
      ],
      finishes: [
        { id: 'none', name: 'None', price: 0 },
        { id: 'foil', name: 'Gold Foil', price: 20 },
        { id: 'spot-uv', name: 'Spot UV', price: 25 },
      ]
    }
  },
  {
    id: 'banners',
    title: 'Banners & Signage',
    description: 'High-visibility banners for indoor and outdoor use.',
    category: ServiceCategory.SIGNAGE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhok_9-wKkFcVuIYFX38EYEAhqaCqlOcfJ3oTRYsQ4DXXJIXEAgzPhFwxXQKNkZn_85behF2cPeq1_pRIFzswjDZRudM99Mk6pHbd_KtjGyUoPgPIPK8eRFdhQaYPFnheybTEvDf3jO6oSwkLhUlXfTDpPeall7UQzOiLcOvgH8UUgKw7QhKAleod0-AIqMb200HgHhqTViMvATn_oe9XKxdz0vhzlE2l-VDpS8D36smwsqiXNmME9tFdGhUAQxC_4jY9YgtqY7Fc',
    icon: 'settings_brightness',
    basePrice: 120,
    options: {
      sizes: [
        { id: 'small', name: '2ft x 4ft', price: 0 },
        { id: 'medium', name: '4ft x 8ft', price: 80 },
        { id: 'large', name: '8ft x 12ft', price: 200 },
      ],
      materials: [
        { id: 'vinyl', name: 'Standard Vinyl', price: 0 },
        { id: 'mesh', name: 'Mesh (Windproof)', price: 30 },
      ],
      finishes: [
        { id: 'grommets', name: 'Grommets Only', price: 0 },
        { id: 'hems', name: 'Hems & Grommets', price: 15 },
      ]
    }
  },
  {
    id: 'uniforms',
    title: 'Corporate Uniforms',
    description: 'Professional embroidered or printed apparel for your team.',
    category: ServiceCategory.APPAREL,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArv7PAj_DoHpqa5u6gGU_axVyTcgbWSJpJAybxTO804mf9ub7ljXRUupYLXCh4tGHwsF_8Ap_8d41LMWyAHbhbFX030DfLHzRS16UwcFgTHHClJRYCpOAYaPFR_Wkq0xLcm21MP7XYo2syzEvXQ_itYFGJXg3FP9-quFklOZvZ6VctkSx2cRM2UBYU2G4mfS3mIoES9jGbRlPGj-S3IrkE06y1I84918BD6xRTdNrsveRLTtDolkPhDmDP4lrfE-ZmPL2l9591riw',
    icon: 'apparel',
    basePrice: 25,
    options: {
      sizes: [
        { id: 's', name: 'Small', price: 0 },
        { id: 'm', name: 'Medium', price: 0 },
        { id: 'l', name: 'Large', price: 0 },
        { id: 'xl', name: 'XL', price: 5 },
      ],
      materials: [
        { id: 'cotton', name: '100% Cotton', price: 0 },
        { id: 'polyester', name: 'Dri-Fit Polyester', price: 10 },
      ],
      finishes: [
        { id: 'print', name: 'Screen Print', price: 0 },
        { id: 'embroidery', name: 'Embroidery', price: 12 },
      ]
    }
  },
  {
    id: 'packaging',
    title: 'Custom Packaging',
    description: 'Eco-friendly and premium packaging solutions for physical products.',
    category: ServiceCategory.PACKAGING,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5kSxmpyI7pqAhXD4hdb3y8vhg3bpEGXZ60L3PlEAzxaapFZzNI39M4ihdESeYQ7A4bEpEBSNZ2CA-xzPRvY20AHtEZmiBqBHDdM4g2qp5AtDjE9Ga0yqZKtL5s-VgzFfT_u3lS1PkZ_PFwtpB-qZ_yRkDQkslA1cOe2t_h3JzUOtO5bpVrHZrfsSgLj96xHjB28y4grRLeC_J6JmX-ZrSEEZJ29Q5_BObN7u2-ZrGkFlWOoYgbnFcYifKjw4MGsHTpHRGvORdJGE',
    icon: 'inventory_2',
    basePrice: 85,
    options: {
      sizes: [
        { id: 'small', name: 'Small Box', price: 0 },
        { id: 'medium', name: 'Medium Box', price: 40 },
        { id: 'large', name: 'Large Box', price: 100 },
      ],
      materials: [
        { id: 'cardboard', name: 'Corrugated Cardboard', price: 0 },
        { id: 'luxury', name: 'Rigid Luxury Box', price: 60 },
      ],
      finishes: [
        { id: 'matte', name: 'Matte Lamination', price: 0 },
        { id: 'glossy', name: 'Glossy Lamination', price: 5 },
      ]
    }
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    userId: 'user-1',
    serviceId: 'business-cards',
    title: 'TechCorp Business Cards',
    amount: 145,
    status: OrderStatus.IN_PRODUCTION,
    createdAt: new Date().toISOString(),
    customization: {
      size: 'standard',
      quantity: 500,
      material: 'matte',
      finish: 'foil',
      deliveryType: 'standard',
      designHelp: false
    },
    tracking: [
      { stage: 'Order Placed', updatedAt: new Date().toISOString() },
      { stage: 'Payment Confirmed', updatedAt: new Date().toISOString() },
      { stage: 'In Production', updatedAt: new Date().toISOString() }
    ]
  }
];

export const STATS: Stat[] = [
  { label: 'Total Orders', value: '1,284', trend: '↑ 12% from last month', trendUp: true },
  { label: 'In Production', value: '42', trend: '8 Priority items', trendUp: true },
  { label: 'Shipping Today', value: '15', trend: '2 Expedited', trendUp: true },
  { label: 'Revenue', value: '$42.5k', trend: '↑ 24% year over year', trendUp: true }
];

// Simple preview data for the DashboardPreview landing page widget
export const ORDER_ITEMS = [
  { id: 'BZ-4821', title: 'TechCorp Business Cards', client: 'TechCorp Inc.', status: 'Printing', amount: 2450 },
  { id: 'BZ-4820', title: 'NovaBrand Packaging', client: 'NovaBrand Ltd.', status: 'Design', amount: 8200 },
  { id: 'BZ-4819', title: 'Summit Banners (x12)', client: 'Summit Events', status: 'Printing', amount: 3100 },
];

