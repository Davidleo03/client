// components/Ventas.jsx
import React, { useState, useEffect } from 'react';
import { useVentaStore } from '../stores/ventas';
import { useProductStore } from '../stores/products';
import { AlertService } from '../services/Alerts';
import ModalVenta from './ModalVenta';

const Ventas = () => {
  const { ventas, eliminarVenta, getVentasDelDia, getTotalVentas } = useVentaStore();
  const { products } = useProductStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVenta, setEditingVenta] = useState(null);
  const [filtroFecha, setFiltroFecha] = useState('');
  const [ventasFiltradas, setVentasFiltradas] = useState([]);

  useEffect(() => {
    if (filtroFecha) {
      const filtered = ventas.filter(venta => 
        venta.fecha.split('T')[0] === filtroFecha
      );
      setVentasFiltradas(filtered);
    } else {
      setVentasFiltradas(ventas);
    }
  }, [filtroFecha, ventas]);

  const ventasDelDia = getVentasDelDia();
  const totalVentas = getTotalVentas();

  const handleEliminarVenta = async (venta) => {
    const result = await AlertService.confirmDelete(`la venta #${venta.id}`);
    
    if (result.isConfirmed) {
      eliminarVenta(venta.id);
      AlertService.success('Venta eliminada', 'La venta ha sido eliminada correctamente');
    }
  };

  const handleNuevaVenta = () => {
    setEditingVenta(null);
    setIsModalOpen(true);
  };

  const handleEditarVenta = (venta) => {
    setEditingVenta(venta);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingVenta(null);
  };

  const formatFecha = (fechaISO) => {
    return new Date(fechaISO).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatMoneda = (monto) => {
    return new Intl.NumberFormat('es-VE', {
      style: 'currency',
      currency: 'VES'
    }).format(monto);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6 space-y-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Gestión de Ventas</h2>
              <p className="text-gray-600">Registro y control de ventas</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleNuevaVenta}
                className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors flex items-center gap-2"
              >
                <span>+</span>
                Nueva Venta
              </button>
            </div>
          </div>
        </div>

        {/* Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-blue-600 text-2xl">💰</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-blue-800">Total Ventas</p>
                <p className="text-2xl font-bold text-blue-900">
                  {formatMoneda(totalVentas)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-green-600 text-2xl">📊</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-green-800">Ventas Totales</p>
                <p className="text-2xl font-bold text-green-900">{ventas.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-orange-600 text-2xl">📅</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-orange-800">Ventas Hoy</p>
                <p className="text-2xl font-bold text-orange-900">{ventasDelDia.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Filtrar por fecha
              </label>
              <input
                type="date"
                value={filtroFecha}
                onChange={(e) => setFiltroFecha(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex gap-2 mt-4 sm:mt-6">
              <button
                onClick={() => setFiltroFecha('')}
                className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Limpiar filtro
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Ventas */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Productos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {ventasFiltradas.map((venta) => (
                <tr key={venta.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">#{venta.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatFecha(venta.fecha)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {venta.productos.length} productos
                    </div>
                    <div className="text-xs text-gray-500">
                      {venta.productos.slice(0, 2).map(item => {
                        const producto = products.find(p => p.id === item.productoId);
                        return producto ? `${producto.nombre} (${item.cantidad})` : 'Producto no encontrado';
                      }).join(', ')}
                      {venta.productos.length > 2 && '...'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {venta.cliente || 'Cliente general'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-600">
                      {formatMoneda(venta.total)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      venta.estado === 'completada' 
                        ? 'bg-green-100 text-green-800'
                        : venta.estado === 'pendiente'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {venta.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditarVenta(venta)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                      >
                        Ver
                      </button>
                      <button
                        onClick={() => handleEliminarVenta(venta)}
                        className="text-red-600 hover:text-red-900 text-sm font-medium"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {ventasFiltradas.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🛒</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {filtroFecha ? 'No hay ventas en esta fecha' : 'No hay ventas registradas'}
              </h3>
              <p className="text-gray-500 mb-4">
                {filtroFecha 
                  ? 'No se encontraron ventas para la fecha seleccionada.'
                  : 'Comienza registrando tu primera venta.'
                }
              </p>
              {!filtroFecha && (
                <button
                  onClick={handleNuevaVenta}
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  Crear primera venta
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Venta */}
      <ModalVenta
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        venta={editingVenta}
      />
    </div>
  );
};

export default Ventas;