// components/ModalVenta.jsx
import React, { useState, useEffect } from 'react';
import { useVentaStore } from '../stores/ventas';
import { useProductStore } from '../stores/products';
import { AlertService } from '../services/Alerts';

const ModalVenta = ({ isOpen, onClose, venta = null }) => {
  const { agregarVenta, actualizarVenta, procesarVenta } = useVentaStore();
  const { products } = useProductStore();

  const [formData, setFormData] = useState({
    cliente: '',
    metodoPago: 'efectivo',
    productos: [],
    total: 0
  });

  const [productoSeleccionado, setProductoSeleccionado] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [errors, setErrors] = useState({});

  const metodosPago = ['efectivo', 'transferencia', 'tarjeta', 'pago_movil'];

  useEffect(() => {
    if (venta) {
      setFormData({
        cliente: venta.cliente || '',
        metodoPago: venta.metodoPago || 'efectivo',
        productos: venta.productos || [],
        total: venta.total || 0
      });
    } else {
      setFormData({
        cliente: '',
        metodoPago: 'efectivo',
        productos: [],
        total: 0
      });
    }
    setErrors({});
    setProductoSeleccionado('');
    setCantidad(1);
  }, [venta, isOpen]);

  const calcularTotal = (productos) => {
    return productos.reduce((total, item) => {
      const producto = products.find(p => p.id === item.productoId);
      return total + (producto ? producto.precio_bs * item.cantidad : 0);
    }, 0);
  };

  const agregarProducto = () => {
    if (!productoSeleccionado || cantidad < 1) {
      AlertService.error('Error', 'Selecciona un producto y una cantidad válida');
      return;
    }

    const producto = products.find(p => p.id === parseInt(productoSeleccionado));
    if (!producto) {
      AlertService.error('Error', 'Producto no encontrado');
      return;
    }

    if (producto.stock < cantidad) {
      AlertService.error('Stock insuficiente', `Solo hay ${producto.stock} unidades disponibles`);
      return;
    }

    const productoExistente = formData.productos.find(item =>
      item.productoId === parseInt(productoSeleccionado)
    );

    let nuevosProductos;
    if (productoExistente) {
      nuevosProductos = formData.productos.map(item =>
        item.productoId === parseInt(productoSeleccionado)
          ? { ...item, cantidad: item.cantidad + cantidad }
          : item
      );
    } else {
      nuevosProductos = [
        ...formData.productos,
        {
          productoId: parseInt(productoSeleccionado),
          cantidad: cantidad,
          precioUnitario: producto.precio_bs
        }
      ];
    }

    const total = calcularTotal(nuevosProductos);

    setFormData({
      ...formData,
      productos: nuevosProductos,
      total
    });

    setCantidad(1);
  };

  const removerProducto = (productoId) => {
    const nuevosProductos = formData.productos.filter(item =>
      item.productoId !== productoId
    );

    const total = calcularTotal(nuevosProductos);

    setFormData({
      ...formData,
      productos: nuevosProductos,
      total
    });
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (formData.productos.length === 0) {
      nuevosErrores.productos = 'Debe agregar al menos un producto';
    }

    if (!formData.metodoPago) {
      nuevosErrores.metodoPago = 'Selecciona un método de pago';
    }

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    if (venta) {
      // Editar venta existente
      actualizarVenta(venta.id, formData);
      AlertService.success('Venta actualizada', 'La venta ha sido actualizada correctamente');
    } else {
      // Crear nueva venta
      procesarVenta(formData);
      AlertService.success('Venta registrada', 'La venta ha sido registrada correctamente');
    }

    onClose();
  };

  const productosDisponibles = products.filter(producto => producto.stock > 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            {venta ? `Venta #${venta.id}` : 'Nueva Venta'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Información del Cliente */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cliente (Opcional)
            </label>
            <input
              type="text"
              value={formData.cliente}
              onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nombre del cliente"
            />
          </div>

          {/* Agregar Productos */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Agregar Productos
            </label>
            <div className="flex gap-2">
              <select
                value={productoSeleccionado}
                onChange={(e) => setProductoSeleccionado(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecciona un producto</option>
                {productosDisponibles.map(producto => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre} - {producto.precio_bs.toLocaleString()} BS (Stock: {producto.stock})
                  </option>
                ))}
              </select>

              <input
                type="number"
                min="1"
                value={cantidad}
                onChange={(e) => setCantidad(parseInt(e.target.value))}
                className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Cant."
              />

              <button
                type="button"
                onClick={agregarProducto}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Agregar
              </button>
            </div>
            {errors.productos && (
              <p className="mt-1 text-sm text-red-600">{errors.productos}</p>
            )}
          </div>

          {/* Lista de Productos */}
          {formData.productos.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Productos en la venta</h3>
              <div className="border border-gray-200 rounded-md divide-y divide-gray-200">
                {formData.productos.map((item) => {
                  const producto = products.find(p => p.id === item.productoId);
                  return producto ? (
                    <div key={item.productoId} className="flex items-center justify-between p-3">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{producto.nombre}</p>
                        <p className="text-sm text-gray-500">
                          {item.cantidad} x {producto.precio_bs.toLocaleString()} BS
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">
                          {(producto.precio_bs * item.cantidad).toLocaleString()} BS
                        </p>
                        <button
                          type="button"
                          onClick={() => removerProducto(item.productoId)}
                          className="text-sm text-red-600 hover:text-red-800"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {/* Método de Pago */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Método de Pago *
            </label>
            <select
              value={formData.metodoPago}
              onChange={(e) => setFormData({ ...formData, metodoPago: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {metodosPago.map(metodo => (
                <option key={metodo} value={metodo}>
                  {metodo.charAt(0).toUpperCase() + metodo.slice(1).replace('_', ' ')}
                </option>
              ))}
            </select>
            {errors.metodoPago && (
              <p className="mt-1 text-sm text-red-600">{errors.metodoPago}</p>
            )}
          </div>

          {/* Total */}
          <div className="bg-gray-50 p-4 rounded-md">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-green-600">
                {formData.total.toLocaleString()} BS
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {venta ? 'Actualizar Venta' : 'Registrar Venta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalVenta;