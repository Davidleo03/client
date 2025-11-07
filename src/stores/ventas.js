// stores/ventaStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useProductStore } from './products';

export const useVentaStore = create(
  persist(
    (set, get) => ({
      // Estado
      ventas: [],
      ventaActual: null,
      
      // Actions
      agregarVenta: (nuevaVenta) => set((state) => ({
        ventas: [...state.ventas, { 
          ...nuevaVenta, 
          id: Math.max(...state.ventas.map(v => v.id), 0) + 1,
          fecha: new Date().toISOString()
        }]
      })),
      
      actualizarVenta: (id, ventaActualizada) => set((state) => ({
        ventas: state.ventas.map(venta =>
          venta.id === id ? { ...venta, ...ventaActualizada } : venta
        )
      })),
      
      eliminarVenta: (id) => set((state) => ({
        ventas: state.ventas.filter(venta => venta.id !== id)
      })),
      
      setVentaActual: (venta) => set({ ventaActual: venta }),
      
      limpiarVentaActual: () => set({ ventaActual: null }),
      
      // Getters
      getVentaById: (id) => {
        return get().ventas.find(venta => venta.id === id);
      },
      
      getVentasDelDia: () => {
        const hoy = new Date().toISOString().split('T')[0];
        return get().ventas.filter(venta => 
          venta.fecha.split('T')[0] === hoy
        );
      },
      
      getTotalVentas: () => {
        return get().ventas.reduce((total, venta) => total + venta.total, 0);
      },
      
      getVentasPorFecha: (fecha) => {
        return get().ventas.filter(venta => 
          venta.fecha.split('T')[0] === fecha
        );
      },
      
      // Procesar venta y actualizar stock
      procesarVenta: (ventaData) => {
        const { productos, total, cliente, metodoPago } = ventaData;
        const { updateStock } = useProductStore.getState();
        
        // Actualizar stock de productos
        productos.forEach(item => {
          const productoActual = useProductStore.getState().getProductById(item.productoId);
          if (productoActual) {
            const nuevoStock = productoActual.stock - item.cantidad;
            updateStock(item.productoId, Math.max(0, nuevoStock));
          }
        });
        
        // Agregar venta
        get().agregarVenta({
          productos,
          total,
          cliente,
          metodoPago,
          estado: 'completada'
        });
      }
    }),
    {
      name: 'ventas-storage',
    }
  )
);