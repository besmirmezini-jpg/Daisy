import { Product, ProductFormData } from "../types";
import { SEED_PRODUCTS, STORAGE_KEY_PRODUCTS } from "../constants";

// Initialize DB if empty
const initDB = () => {
  const stored = localStorage.getItem(STORAGE_KEY_PRODUCTS);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(SEED_PRODUCTS));
  }
};

export const productService = {
  getAll: (): Product[] => {
    initDB();
    const stored = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    return stored ? JSON.parse(stored) : [];
  },

  getById: (id: string): Product | undefined => {
    const products = productService.getAll();
    return products.find(p => p.id === id);
  },

  create: (data: ProductFormData): Product => {
    const products = productService.getAll();
    const newProduct: Product = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
    };
    products.push(newProduct);
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    return newProduct;
  },

  update: (id: string, data: Partial<ProductFormData>): Product => {
    const products = productService.getAll();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error("Product not found");

    const updatedProduct = { ...products[index], ...data };
    products[index] = updatedProduct;
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    return updatedProduct;
  },

  delete: (id: string): void => {
    const products = productService.getAll();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(filtered));
  }
};