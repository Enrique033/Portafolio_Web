const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejegee';

export async function submitContactForm({ name, email, phone, service, message }) {
  const body = new FormData();
  body.set('name', name);
  body.set('email', email);
  body.set('_replyto', email);
  body.set('phone', phone || '');
  body.set('service', service);
  body.set('message', message || '');
  body.set('_subject', `[WENBYA] Nueva solicitud de contacto - ${service}`);

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
  });
  const result = await response.json();

  if (!response.ok) {
    const details = Array.isArray(result.errors)
      ? result.errors.map((error) => error.message).filter(Boolean).join(' ')
      : '';
    throw new Error(details || result.error || 'No se pudo enviar la solicitud.');
  }

  return result;
}
