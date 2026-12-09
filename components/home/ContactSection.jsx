'use client';

import { useState } from 'react';
import { Send, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import { getWhatsAppLink } from '@/data/portfolioData';

const SERVICE_OPTIONS = [
  { value: 'web-informativa', label: 'Web Informativa' },
  { value: 'catalogo-digital', label: 'Catálogo Digital' },
  { value: 'tienda-online', label: 'Tienda Online' },
  { value: 'excel-sheets', label: 'Excel y Google Sheets' },
  { value: 'aplicacion-web', label: 'Aplicación Web' },
  { value: 'sistema-personalizado', label: 'Sistema Personalizado' },
  { value: 'soporte-ti', label: 'Soporte TI Remoto' },
  { value: 'consulta-general', label: 'Consulta general' },
];

const CONFIDENCE_POINTS = [
  { text: 'Respuesta en menos de 24h' },
  { text: 'Cotización sin compromiso' },
  { text: 'Atención remota en Perú y Latinoamérica' },
];

const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '966766495';

export default function ContactSection() {
  const [form, setForm] = useState({
    service: 'consulta-general',
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      setTimeout(() => setSent(false), 5000);
    } catch {
      // Fallback silencioso: el formulario sigue funcionando por WhatsApp
    } finally {
      setSending(false);
    }
  };

  const serviceLabel =
    SERVICE_OPTIONS.find((o) => o.value === form.service)?.label || 'Consulta general';

  const whatsMessage = `Hola, WENBYA. Quiero información sobre sus servicios.

— Datos de contacto —
• Nombre: ${form.name || '—'}
• Correo: ${form.email || '—'}
• Teléfono / WhatsApp: ${form.phone || '—'}

— Servicio de interés —
• ${serviceLabel}

— Consulta —
${form.message || '—'}`;

  const inputCls =
    'w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-cobalt focus:ring-1 focus:ring-cobalt';

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-10 text-center shadow-soft">
        <Send className="h-10 w-10 text-emerald-600" />
        <h3 className="text-lg font-bold text-ink">Mensaje enviado</h3>
        <p className="text-sm text-slate">
          Gracias por contactarnos. Hemos recibido tu solicitud y te responderemos a la brevedad.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
        >
          <Send className="h-3.5 w-3.5" /> Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <section id="contacto" className="relative scroll-mt-24 py-24 border-t border-border bg-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Columna izquierda: confianza */}
          <div className="lg:sticky lg:top-24">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink">
              Hablemos de tu proyecto
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate">
              Cuéntanos qué necesitas y te contactaremos con una cotización
              personalizada. Sin compromisos.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              {CONFIDENCE_POINTS.map((p, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-cobalt/10 text-[10px] font-bold text-cobalt">
                    {i + 1}
                  </span>
                  <span className="text-slate leading-relaxed">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna derecha: formulario */}
          <div className="rounded-xl border border-border bg-white p-8 sm:p-12 shadow-soft">
            <form onSubmit={handleSend} className="grid gap-5">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate block mb-2">
                  ¿Qué servicio necesitas?
                </label>
                <select
                  id="contact-service-select"
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputCls}
                >
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate block mb-2">
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Tu nombre"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate block mb-2">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+51 9XX XXX XXX"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate block mb-2">
                  Correo
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="tucorreo@mail.com"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate block mb-2">
                  Cuéntanos de tu proyecto
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="¿Qué necesitas? Cuéntanos los detalles."
                  className={`mt-1.5 resize-none ${inputCls}`}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-cobalt-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" /> {sending ? 'Enviando...' : 'Enviar solicitud'}
                </button>
                <a
                  href={getWhatsAppLink(whatsMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-cobalt hover:bg-smoke"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Datos de contacto bajo el formulario */}
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-4 items-start">
          {[
            { icon: <Phone className="h-5 w-5" />, label: 'WhatsApp', value: '+51 966 766 495', href: `https://wa.me/51${WHATSAPP_PHONE}` },
            { icon: <Mail className="h-5 w-5" />, label: 'Correo', value: 'elvissebas39@gmail.com', href: 'mailto:elvissebas39@gmail.com' },
            { icon: <MapPin className="h-5 w-5" />, label: 'Ubicación', value: 'Lima, Perú · Atención remota', href: '#' },
            { icon: <Phone className="h-5 w-5" />, label: 'Horario', value: 'Lun — Sáb · 9:00 — 20:00', href: '#' },
          ].map((c) => (
            <div key={c.label} className="flex items-start gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt/10 text-cobalt">
                {c.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate">{c.label}</p>
                <a
                  href={c.href}
                  className="text-sm text-ink hover:text-cobalt transition-colors"
                  {...(c.href !== '#' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {c.value}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
