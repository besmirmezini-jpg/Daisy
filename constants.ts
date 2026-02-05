import { MainCategory, Product, SubCategory } from "./types";

export const STORAGE_KEY_PRODUCTS = 'fresh_daisy_products';
export const STORAGE_KEY_AUTH = 'fresh_daisy_auth';

export const SEED_PRODUCTS: Product[] = [
  // FOOD - Breakfast
  {
    id: '1',
    name: 'Avocado Toast Royale',
    description: 'Sourdough bread, smashed avocado, poached egg, chili flakes, and microgreens.',
    price: 14.50,
    mainCategory: MainCategory.FOOD,
    subCategory: SubCategory.BREAKFAST,
    imageUrl: 'https://images.unsplash.com/photo-1588137372308-15f75323ca8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isAvailable: true
  },
  {
    id: '2',
    name: 'Buttermilk Pancakes',
    description: 'Stack of three fluffy pancakes with maple syrup and fresh berries.',
    price: 12.00,
    mainCategory: MainCategory.FOOD,
    subCategory: SubCategory.BREAKFAST,
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isAvailable: true
  },
  // FOOD - Lunch & Dinner
  {
    id: '3',
    name: 'Daisy Burger',
    description: 'Wagyu beef patty, brioche bun, caramelized onions, gruyere cheese, and house sauce.',
    price: 18.00,
    mainCategory: MainCategory.FOOD,
    subCategory: SubCategory.LUNCH_DINNER,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isAvailable: true
  },
  {
    id: '4',
    name: 'Quinoa Harvest Bowl',
    description: 'Quinoa, roasted sweet potato, kale, chickpeas, avocado, and tahini dressing.',
    price: 16.50,
    mainCategory: MainCategory.FOOD,
    subCategory: SubCategory.LUNCH_DINNER,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isAvailable: true
  },
  // FOOD - Desserts
  {
    id: '5',
    name: 'Classic Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone cream, and cocoa powder.',
    price: 9.00,
    mainCategory: MainCategory.FOOD,
    subCategory: SubCategory.DESSERTS,
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isAvailable: true
  },
  // DRINKS - Coffee
  {
    id: '6',
    name: 'Signature Flat White',
    description: 'Double shot of espresso with silky micro-foam milk.',
    price: 4.50,
    mainCategory: MainCategory.DRINKS,
    subCategory: SubCategory.COFFEE,
    imageUrl: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isAvailable: true
  },
  {
    id: '7',
    name: 'Cold Brew',
    description: 'Steeped for 18 hours, served over ice.',
    price: 5.00,
    mainCategory: MainCategory.DRINKS,
    subCategory: SubCategory.COFFEE,
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b5aa611b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isAvailable: true
  },
  // DRINKS - Tea
  {
    id: '8',
    name: 'Earl Grey Reserve',
    description: 'Premium black tea with bergamot oil.',
    price: 4.00,
    mainCategory: MainCategory.DRINKS,
    subCategory: SubCategory.TEA,
    imageUrl: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isAvailable: true
  },
  // DRINKS - Cold Drinks
  {
    id: '9',
    name: 'Fresh Lemonade',
    description: 'House-made with organic lemons and mint.',
    price: 5.50,
    mainCategory: MainCategory.DRINKS,
    subCategory: SubCategory.COLD_DRINKS,
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isAvailable: true
  }
];