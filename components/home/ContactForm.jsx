'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { getWhatsAppLink } from '@/data/portfolioData';
import { submitContactForm } from '@/data/submitContactForm';

const SERVICE_OPTIONS = [
  { value: 'soporte-ti', label: 'Soporte TI' },
  { value: 'desarrollo-web', label: 'Desarrollo web' },
  { value: 'soluciones-digitales', label: 'Soluciones digitales' },
  { value: 'general', label: 'Consulta general' },
];

/**
 * Formulario de contacto adaptado por área de servicio.
 * Si la URL incluye ?servicio=xxx, preselecciona esa categoría.
 */
export default function ContactForm({ accent }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', service: 'general' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const preset = new URLSearchParams(window.location.search).get('servicio');
    const valid = SERVICE_OPTIONS.some((o) => o.value === preset);
    if (preset && valid) setForm((f) => ({ ...f, service: preset }));
  }, []);

  const serviceLabel = SERVICE_OPTIONS.find((o) => o.value === form.service)?.label || 'Consulta general';

  const handleSend = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendFailed(false);
    try {
      await submitContactForm({
        name: form.name,
        email: form.email,
        phone: form.phone,
        service: serviceLabel,
        message: form.message,
      });
      setSent(true);
      setTimeout(() => setSent(false), 5000);
    } catch (error) {
      console.error('Error al enviar el formulario de contacto:', error);
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  const whatsMessage = `Hola, WENBYA ?? Quiero información sobre sus servicios.

— Datos de contacto —
• Nombre: ${form.name || '—'}
• Correo: ${form.email || '—'}
• Teléfono / WhatsApp: ${form.phone || '—'}

— Servicio de interés —
• ${serviceLabel}

— Consulta —
${form.message || '—'}`;

  const inputCls =
    'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-600/10';

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-emerald-600/25 bg-emerald-600/5 p-10 text-center shadow-soft">
        <CheckCircle2 className="h-12 w-12 text-emerald-600" />
        <h3 className="text-lg font-bold text-slate-900">Mensaje enviado</h3>
        <p className="text-sm text-slate-600">
          Gracias por contactarnos. Hemos recibido tu solicitud y te responderemos a la brevedad.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-600/30 px-4 py-2 text-sm font-bold text-emerald-700 hover:bg-emerald-600/5 transition-colors"
        >
          <Send className="h-4 w-4" /> Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Hablemos de tu proyecto</h3>
      <p className="mt-2 text-sm text-slate-600">
        Cuéntanos qué necesitas y te contactaremos para una cotización
        personalizada. Sin compromisos.
      </p>

      <form onSubmit={handleSend} className="mt-6 grid gap-4">
        {/* Servicio de interés */}
        <div>
          <label className="text-xs font-semibold text-slate-700">
            ¿Qué servicio necesitas? *
          </label>
          <select
            required
            value={form.service}
            onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
            className={`mt-1.5 ${inputCls}`}
          >
            {SERVICE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Datos */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-700">Nombre *</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Tu nombre"
              className={`mt-1.5 ${inputCls}`}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Teléfono / WhatsApp *
            </label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="+51 9XX XXX XXX"
              className={`mt-1.5 ${inputCls}`}
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700">Correo *</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="tucorreo@mail.com"
            className={`mt-1.5 ${inputCls}`}
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700">
            Cuéntanos de tu proyecto
          </label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            placeholder="¿Qué necesitas? Cuéntanos los detalles de tu consulta."
            className={`mt-1.5 resize-none ${inputCls}`}
          />
        </div>

        {/* Acciones */}
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="submit"
            disabled={sending}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all hover:scale-[1.02] ${(accent || { button: 'bg-indigo-600 hover:bg-indigo-700 text-white' }).button} disabled:opacity-60`}
          >
            <Send className="h-4 w-4" /> {sending ? 'Enviando...' : 'Enviar solicitud'}
          </button>
          <a
            href={getWhatsAppLink(whatsMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/40 px-4 py-3 text-sm font-bold text-emerald-700 transition-colors hover:bg-emerald-600/10"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp directo
          </a>
        </div>
        {sendFailed && (
          <p role="alert" className="flex items-center gap-2 text-sm text-red-600">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            No se pudo enviar. Inténtalo nuevamente o escríbenos por WhatsApp.
          </p>
        )}
      </form>
    </div>
  );
}
