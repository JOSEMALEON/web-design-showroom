const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Antepone la ruta base del despliegue a una ruta interna que empieza por «/». */
export const url = (path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`;
