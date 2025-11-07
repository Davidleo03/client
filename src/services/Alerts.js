// services/alertService.js
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

export const AlertService = {
  // Confirmación para eliminar
  confirmDelete: (productName) => {
    return MySwal.fire({
      title: '¿Estás seguro?',
      text: `Vas a eliminar el producto "${productName}". Esta acción no se puede deshacer.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      reverseButtons: true,
      customClass: {
        popup: 'rounded-lg',
        confirmButton: 'px-4 py-2 text-sm font-medium',
        cancelButton: 'px-4 py-2 text-sm font-medium'
      }
    });
  },

  // Éxito
  success: (title, text = '') => {
    return MySwal.fire({
      title,
      text,
      icon: 'success',
      confirmButtonColor: '#10b981',
      confirmButtonText: 'Aceptar',
      customClass: {
        popup: 'rounded-lg'
      }
    });
  },

  // Error
  error: (title, text = '') => {
    return MySwal.fire({
      title,
      text,
      icon: 'error',
      confirmButtonColor: '#ef4444',
      confirmButtonText: 'Aceptar',
      customClass: {
        popup: 'rounded-lg'
      }
    });
  },

  // Información
  info: (title, text = '') => {
    return MySwal.fire({
      title,
      text,
      icon: 'info',
      confirmButtonColor: '#3b82f6',
      confirmButtonText: 'Aceptar',
      customClass: {
        popup: 'rounded-lg'
      }
    });
  },

  // Advertencia
  warning: (title, text = '') => {
    return MySwal.fire({
      title,
      text,
      icon: 'warning',
      confirmButtonColor: '#f59e0b',
      confirmButtonText: 'Aceptar',
      customClass: {
        popup: 'rounded-lg'
      }
    });
  },

  // Carga
  showLoading: (title = 'Cargando...') => {
    MySwal.fire({
      title,
      allowOutsideClick: false,
      didOpen: () => {
        MySwal.showLoading();
      },
    });
  },

  // Cerrar cualquier alerta
  close: () => {
    MySwal.close();
  }
};