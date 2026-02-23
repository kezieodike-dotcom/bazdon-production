
export enum OrderStatus {
  DRAFT = 'DRAFT',
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  PAYMENT_CONFIRMED = 'PAYMENT_CONFIRMED',
  IN_PRODUCTION = 'IN_PRODUCTION',
  QUALITY_CHECK = 'QUALITY_CHECK',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface ServiceOption {
  id: string;
  name: string;
  price: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  image: string;
  icon: string;
  basePrice: number;
  options?: {
    sizes: ServiceOption[];
    materials: ServiceOption[];
    finishes: ServiceOption[];
  };
}

export enum ServiceCategory {
  IDENTITY = 'Identity',
  PRINT = 'Printing',
  DIGITAL = 'Digital Assets',
  PACKAGING = 'Packaging',
  APPAREL = 'Apparel',
  SIGNAGE = 'Signage'
}

export interface Order {
  id: string;
  userId: string;
  serviceId: string;
  title: string;
  amount: number;
  status: OrderStatus;
  createdAt: string;
  customization: {
    size?: string;
    quantity: number;
    material?: string;
    finish?: string;
    deliveryType: 'standard' | 'express';
    fileUrl?: string;
    designHelp: boolean;
  };
  tracking?: {
    stage: string;
    updatedAt: string;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin' | 'staff';
}

export interface Stat {
  label: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
}
