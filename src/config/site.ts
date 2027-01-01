/**
 * IDENTIDAD COMERCIAL Y DATOS DE CONTACTO
 * ---------------------------------------
 * Este es el único archivo que hay que editar para cambiar el nombre, los colores,
 * los textos generales, los datos de contacto y el servicio de formularios.
 * Los campos vacíos ('') no se muestran en la web: nada se inventa.
 */
export const site = {
  brand: {
    /** Siglas: el elemento principal de la marca. */
    name: 'LWS',
    /** Nombre comercial completo. */
    fullName: 'León Web Studio',
    slogan: 'Tu negocio merece una web a su altura.',
    /** Descriptor corto que acompaña al nombre. */
    descriptor: 'Diseño y desarrollo web a medida.',
    title: 'LWS — León Web Studio | Diseño y desarrollo web a medida',
    description:
      'Diseño y desarrollo web profesional a medida. Descubre nuestras demostraciones Essential, Professional y Premium y encuentra la solución digital que mejor se adapta a tu negocio.',
    /** El dibujo del logotipo está en src/brand/geometry.json; «npm run brand» genera todas sus variantes. */
  },

  /** Paleta del showroom. Cada demostración tiene la suya en src/demos. */
  theme: {
    /** Colores de marca */
    night: '#111827',
    gold: '#d4b77a',
    warm: '#f7f5ef',
    slate: '#334155',
    /** Derivados */
    nightDeep: '#0b111c',
    goldSoft: '#ecdfc2',
    /** Dorado para textos y líneas sobre fondo claro: el principal no contrasta lo suficiente. */
    goldDeep: '#7a5c24',
    line: '#d8d3c5',
  },

  /** Rellena lo que quieras mostrar. Vacío = no aparece. */
  contact: {
    email: 'josem.leon.99@gmail.com',
    phone: '',
    /** Número con prefijo internacional, solo cifras. */
    whatsapp: '34674744656',
    location: '',
    social: [] as { label: string; url: string }[],
  },

  /**
   * FORMULARIO DE PRESUPUESTO
   * provider: 'none'      → el visitante la envía por WhatsApp o correo (contact), ya redactada.
   *                           Sin contacto configurado, solo puede copiarla.
   *           'web3forms' → rellena accessKey (es una clave pública, pensada para el navegador).
   *           'formspree' → rellena endpoint: https://formspree.io/f/XXXXXXXX
   *           'custom'    → rellena endpoint: cualquier URL que acepte JSON por POST.
   */
  forms: {
    provider: 'none' as 'none' | 'web3forms' | 'formspree' | 'custom',
    endpoint: '',
    accessKey: '',
  },

  /** Quién está detrás. Los campos vacíos no se muestran: no se inventa experiencia, fotografía ni perfiles. */
  founder: {
    name: 'José Manuel León',
    role: 'Fundador y responsable de LWS',
    experience: '',
    technologies: [] as string[],
    portfolio: '',
    linkedin: '',
    /** Ruta de una fotografía real dentro de public, por ejemplo '/fundador.jpg'. */
    photo: '',
  },

  /**
   * ANALÍTICA (docs/ANALITICA.md)
   * provider: 'none'      → no se envía nada a nadie. Es el valor por defecto.
   *           'plausible' → rellena domain y endpoint (https://plausible.io/api/event o tu propio servidor).
   *           'custom'    → rellena endpoint: recibe { name, props, path } por POST.
   * Antes de activarla, actualiza la página de privacidad.
   */
  analytics: { provider: 'none' as 'none' | 'plausible' | 'custom', domain: '', endpoint: '' },

  /** Titular legal para la página de privacidad. */
  legal: { owner: '', taxId: '' },
};

export type SiteConfig = typeof site;

/** URL a la que se envía el formulario, o null si no hay servicio configurado. */
export function formTarget(): string | null {
  const { provider, endpoint, accessKey } = site.forms;
  if (provider === 'web3forms') return accessKey ? 'https://api.web3forms.com/submit' : null;
  if (provider === 'formspree' || provider === 'custom') return endpoint || null;
  return null;
}
