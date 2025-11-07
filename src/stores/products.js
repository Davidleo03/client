// stores/productStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import productos from '../data/productos';


export const useProductStore = create(
  persist(
    (set, get) => ({
      products: productos,
      dollarPrice: 200,
      
      // Actions
      setDollarPrice: (newPrice) => set({ dollarPrice: newPrice }),
      
      addProduct: (newProduct) => set((state) => ({
        products: [...state.products, { 
          ...newProduct, 
          id: Math.max(...state.products.map(p => p.id), 0) + 1 
        }]
      })),
      
      updateProduct: (id, updatedProduct) => set((state) => ({
        products: state.products.map(product =>
          product.id === id ? { ...product, ...updatedProduct } : product
        )
      })),
      
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter(product => product.id !== id)
      })),
      
      updateStock: (id, newStock) => set((state) => ({
        products: state.products.map(product =>
          product.id === id ? { ...product, stock: newStock } : product
        )
      })),
      
      // Getters
      getProductById: (id) => {
        return get().products.find(product => product.id === id);
      },
      
      getProductsByCategory: (category) => {
        return get().products.filter(product => product.categoria === category);
      },
      
      getLowStockProducts: () => {
        return get().products.filter(product => product.stock <= product.min_stock);
      },
      
      calculateDollarPrice: (precioBs) => {
        const dollarPrice = get().dollarPrice;
        return (precioBs / dollarPrice).toFixed(2);
      },
      
      // Validaciones
      productExists: (nombre, excludeId = null) => {
        return get().products.some(product => 
          product.nombre.toLowerCase() === nombre.toLowerCase() && 
          product.id !== excludeId
        );
      }
    }),
    {
      name: 'product-storage',
    }
  )
);