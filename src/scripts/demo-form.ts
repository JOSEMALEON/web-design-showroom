import { t } from './i18n';
/**
 * Formularios de las empresas ficticias: validan de verdad, pero no envían nada.
 * Marca el formulario con data-demo-form y añade un [data-form-result] vacío.
 */
export function firstInvalid(scope: ParentNode): HTMLElement | null {
  let first: HTMLElement | null = null;
  scope.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select').forEach((field) => {
    if (!field.name || field.closest('[hidden]')) return;
    const ok = validate(field);
    if (!ok && !first) first = field;
  });
  return first;
}

export function validate(field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): boolean {
  const ok = field.checkValidity();
  const id = `${field.id}-error`;
  let error = document.getElementById(id);
  if (!error && !ok) {
    error = document.createElement('p');
    error.id = id;
    error.className = 'field-error';
    (field.closest('[data-field]') ?? field.parentElement)!.append(error);
  }
  field.setAttribute('aria-invalid', String(!ok));
  if (error) {
    // Al corregirse conserva su hueco: así nada se mueve bajo el dedo al pulsar.
    error.style.visibility = ok ? 'hidden' : '';
    if (ok) field.removeAttribute('aria-describedby');
    else { error.textContent = message(field); field.setAttribute('aria-describedby', id); }
  }
  return ok;
}

function message(field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string {
  const v = field.validity;
  if (v.valueMissing) return field.dataset.required ?? t('Completa este campo.');
  if (v.typeMismatch) return t('Escribe un correo con este formato: nombre@dominio.com');
  if (v.tooShort) return t('Cuéntanos un poco más.');
  return v.customError ? field.validationMessage : t('Revisa este campo.');
}

export function wireValidation(form: HTMLFormElement) {
  form.noValidate = true;
  // Si el foco cambia por una pulsación, se valida al soltar para no desplazar el destino.
  let pressing = false;
  const queue = new Set<HTMLInputElement>();
  const flush = () => { pressing = false; setTimeout(() => { queue.forEach((f) => { if (f.isConnected && (f.value || f.getAttribute('aria-invalid') === 'true')) validate(f); }); queue.clear(); }, 80); };
  addEventListener('pointerdown', () => (pressing = true), true);
  addEventListener('pointerup', flush, true);
  addEventListener('pointercancel', flush, true);
  form.addEventListener('focusout', (e) => {
    const f = e.target as HTMLInputElement;
    if (!f.name || f.type === 'radio' || f.type === 'checkbox') return;
    if (!f.value && f.getAttribute('aria-invalid') !== 'true') return;
    if (pressing) queue.add(f); else validate(f);
  });
  form.addEventListener('change', (e) => { const f = e.target as HTMLInputElement; if (f.getAttribute('aria-invalid') === 'true') validate(f); });
}

document.querySelectorAll<HTMLFormElement>('[data-demo-form]').forEach((form) => {
  wireValidation(form);
  const result = form.querySelector<HTMLElement>('[data-form-result]')!;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = firstInvalid(form);
    if (bad) { result.hidden = true; bad.focus(); return; }
    result.hidden = false;
    result.textContent = t('El formulario funciona. Es una demostración, así que tus datos no han salido de este navegador.');
    result.focus();
    form.reset();
  });
});
