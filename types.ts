

import React from 'react';

// Centralizing type definitions and augmentations in this file, which is widely
// imported, helps ensure TypeScript processes it early and makes the types
// available globally.
// The manual JSX global augmentation is removed as @types/react will provide these types
// when installed via package.json.

export interface Category {
  id: number;
  name: string;
  imageUrl: string;
}

export interface BundleOffer {
  id: number;
  buy: number;
  getPercentOff: number;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  categoryId: number;
  costOfProduct: number; // For admin profit calculation
  sellingPrice: number; // The price customers see
  comparePrice?: number; // The "strikethrough" or "original" price
  deliveryCost: number; // 0 for free delivery
  rating: number;
  imageUrls: string[];
  videoUrl?: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  status: 'Active' | 'Inactive';
  stock: number;
  relatedDiseases?: string[];
  bundleOfferId?: number;
  // New fields for Smart Recommender
  ingredients: string[];
  indications: string[];
  contraindications?: string[];
  dosageInstructions: {
    dose: string;
    frequency: string;
    duration?: string;
  };
  isPrescription: boolean;
  // New field for "Buy X Get Free Delivery" rule
  freeDeliveryOnTwo?: boolean;
}


export interface CartItem extends Product {
  quantity: number;
}


export interface AIRecommendation {
  productId: number;
  productName: string;
  confidenceScore: number;
  reasoning: string;
  matchedFields: string[];
  // Fields from Rule 5
  howToUse: string;
  frequency: string;
  duration: string;
  benefits: string[];
  sideEffects: string[];
  // Added for convenience
  product?: Product;
}

export interface AIResponse {
  language: string;
  query_summary: string;
  image_analysis?: {
    type: "product" | "disease" | "unknown";
    label: string;
    confidence: number;
  };
  recommendations: AIRecommendation[];
  advice: string;
  disclaimer: string;
  isEmergency?: boolean;
  emergencySuggestion?: string;
}


export interface Order {
    id: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    address: string;
    items: CartItem[];
    subtotal: number;
    deliveryCharge: number;
    discount: number; // General discount
    bundleDiscount: number; // Specific bundle discount
    total: number;
    status: 'Placed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Payment Cancelled By Admin';
    date: string;
    paymentMethod: 'COD' | 'UPI';
    paymentStatus: 'Pending' | 'Paid' | 'Cancelled';
    paymentReferenceId?: string;
    transactionTime?: string;
    upiId?: string;
    customerUpiId?: string;
    expectedDeliveryDate?: string;
    customerNotes?: string;
    courierName?: string;
    trackingNumber?: string;
    // New fields for UPI verification flow
    upiPaidAmount?: number;
    adminCancelReason?: string;
    showInPendingUpi?: boolean; // Controls visibility in the verification queue
}

export interface Review {
  id: number;
  productId: number;
  name: string;
  avatarUrl: string;
  rating: number;
  comment: string;
  videoUrl?: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}

export interface DeliveryAddress {
    name: string;
    contactNumber: string;
    house: string;
    area: string;
    pincode: string;
    city: string;
    state: string;
    email: string;
}

// Fix: Added Banner interface to resolve missing type errors across the application.
export interface Banner {
  id: number;
  imageUrl: string;
  caption?: string;
}

// New interface for the notification system
export interface Notification {
  id: number;
  orderId: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}