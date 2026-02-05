export enum MainCategory {
  FOOD = 'Food',
  DRINKS = 'Drinks'
}

export enum SubCategory {
  BREAKFAST = 'Breakfast',
  LUNCH_DINNER = 'Lunch & Dinner',
  DESSERTS = 'Desserts',
  COFFEE = 'Coffee',
  TEA = 'Tea',
  COLD_DRINKS = 'Cold Drinks'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  mainCategory: MainCategory;
  subCategory: SubCategory;
  imageUrl: string;
  isFeatured: boolean;
  isAvailable: boolean;
}

export type ProductFormData = Omit<Product, 'id'>;

export interface User {
  id: string;
  email: string;
  name: string;
}