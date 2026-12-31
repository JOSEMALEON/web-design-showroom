/**
 * IDENTIDAD COMERCIAL Y DATOS DE CONTACTO
 * ---------------------------------------
 * Este es el único archivo que hay que editar para cambiar el nombre, los colores,
 * los textos generales, los datos de contacto y el servicio de formularios.
 * Los campos vacíos ('') no se muestran en la web: nada se inventa.
 */
export const site = {
  brand: {
    /** Nombre comercial provisional. */
    name: 'Tríptico',
    /** Descriptor corto que acompaña al nombre. */
    descriptor: 'Estudio de diseño y desarrollo web',
    title: 'Tríptico, diseño y desarrollo web en tres niveles',
    description:
      'Recorre tres webs completas de una misma empresa ficticia, Essential, Professional y Premium, y decide qué nivel de diseño y desarrollo web necesita la tuya.',
    /** Dibujo del logotipo: tres hojas de un tríptico (viewBox 0 0 48 40). */
    logoPaths: ['M2 8 13 3v34L2 32Z', 'M16 3h16v34H16Z', 'M35 3 46 8v24l-11 5Z'],
  },

  /** Paleta del showroom. Cada demostración tiene la suya en src/demos. */
  theme: {
    ink: '#2b1230',
    inkSoft: '#5e4763',
    sky: '#c3dcec',
    skyLight: '#e3eff7',
    paper: '#ffffff',
    porcelain: '#f1f4f6',
    line: '#cfd6dc',
    signal: '#ffd84d',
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
