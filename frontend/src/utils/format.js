export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value ?? 0);

// Imagen por defecto para productos sin foto.
export const PLACEHOLDER_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
       <rect width="300" height="300" fill="#f5f5f7"/>
       <text x="50%" y="50%" font-family="Helvetica, Arial" font-size="20" fill="#86868b"
             text-anchor="middle" dominant-baseline="middle">Sin imagen</text>
     </svg>`
  );

// Si una imagen no carga, la reemplaza por el placeholder.
export const handleImgError = (e) => {
  if (e.currentTarget.src !== PLACEHOLDER_IMG) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMG;
  }
};

export const getProductImage = (producto) => {
  if (producto?.fotos && producto.fotos.length > 0) {
    const ordenadas = [...producto.fotos].sort(
      (a, b) => (a.orden ?? 0) - (b.orden ?? 0)
    );
    return ordenadas[0].urlImagen;
  }
  return PLACEHOLDER_IMG;
};

export const formatDate = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
};
