import Swal from 'sweetalert2';

export const swalAlert = {
  success: (title, text) => {
    return Swal.fire({
      icon: 'success',
      title: title,
      text: text,
      confirmButtonColor: '#16A34A',
      customClass: {
        popup: 'rounded-2xl shadow-xl border-0',
        title: 'text-2xl font-bold text-gray-800',
        htmlContainer: 'text-gray-600',
        confirmButton: 'rounded-xl px-6 py-2 font-semibold'
      }
    });
  },
  error: (title, text) => {
    return Swal.fire({
      icon: 'error',
      title: title,
      text: text,
      confirmButtonColor: '#EF4444',
      customClass: {
        popup: 'rounded-2xl shadow-xl border-0'
      }
    });
  },
  loading: (title) => {
    return Swal.fire({
      title: title,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
      customClass: {
        popup: 'rounded-2xl shadow-xl border-0'
      }
    });
  },
  close: () => {
    Swal.close();
  }
};
