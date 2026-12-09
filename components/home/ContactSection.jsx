'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Check, ChevronDown } from 'lucide-react';
import {
  getWhatsAppLink,
} from '@/data/portfolioData';

const SERVICE_OPTIONS = [
  { value: 'web-informativa', label: 'Web Informativa', category: 'Desarrollo web' },
  {
    value: 'wordpress-elementor',
    label: 'Desarrollo o rediseño web con WordPress + Elementor',
    category: 'Desarrollo web',
  },
  { value: 'catalogo-digital', label: 'Catálogo Digital', category: 'Desarrollo web' },
  { value: 'tienda-online', label: 'Tienda Online', category: 'Desarrollo web' },
  {
    value: 'excel-sheets',
    label: 'Automatizaciones con Excel y Google Sheets',
    category: 'Soluciones digitales',
  },
  { value: 'aplicacion-web', label: 'Aplicaciones web a medida', category: 'Soluciones digitales' },
  { value: 'instalacion-controladores', label: 'Instalación de controladores', category: 'Soporte TI' },
  { value: 'instalacion-microsoft-365', label: 'Instalación de Microsoft 365', category: 'Soporte TI' },
  { value: 'activacion-windows', label: 'Activación de Windows', category: 'Soporte TI' },
  { value: 'consulta-general', label: 'Consulta general', category: 'General' },
];

const SERVICE_VALUE_MAP = {
  'Web Informativa': 'web-informativa',
  'Desarrollo o rediseño web con WordPress + Elementor': 'wordpress-elementor',
  'Catálogo Digital': 'catalogo-digital',
  'Tienda Online': 'tienda-online',
  'Automatizaciones con Excel y Google Sheets': 'excel-sheets',
  'Aplicaciones web a medida': 'aplicacion-web',
  'Instalación de controladores': 'instalacion-controladores',
  'Instalación de Microsoft 365': 'instalacion-microsoft-365',
  'Activación de Windows': 'activacion-windows',
};

const contactSchema = z.object({
  service: z.string().min(1),
  name: z.string().trim().min(2, 'Escribe tu nombre (mínimo 2 caracteres).').max(100),
  phone: z
    .string()
    .trim()
    .max(30, 'El teléfono es demasiado largo.')
    .refine((value) => value.replace(/\D/g, '').length >= 7, 'Ingresa un teléfono válido.'),
  email: z.string().trim().email('Revisa el formato de tu correo.').max(254),
  message: z.string().trim().max(2000, 'El mensaje no puede superar los 2000 caracteres.'),
});

function FieldError({ id, message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="mt-2 text-xs text-red-400"
          role="alert"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export default function ContactSection({ initialService }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const serviceTriggerRef = useRef(null);
  const serviceOptionRefs = useRef([]);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: 'consulta-general',
      name: '',
      phone: '',
      email: '',
      message: '',
    },
  });

  const values = watch();
  const selectedServiceIndex = Math.max(
    SERVICE_OPTIONS.findIndex((option) => option.value === values.service),
    0,
  );
  const selectedService = SERVICE_OPTIONS[selectedServiceIndex];

  const openServiceOptions = () => {
    setActiveServiceIndex(selectedServiceIndex);
    setServiceOpen(true);
  };

  const selectServiceOption = (option) => {
    setValue('service', option.value, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
    setServiceOpen(false);
    serviceTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!initialService) return;
    setValue('service', SERVICE_VALUE_MAP[initialService] || 'consulta-general');
    document.getElementById('contact-name')?.focus();
  }, [initialService, setValue]);

  useEffect(() => {
    if (serviceOpen) serviceOptionRefs.current[activeServiceIndex]?.focus();
  }, [activeServiceIndex, serviceOpen]);

  const handleSend = async (form) => {
    setSending(true);
    setSent(false);
    setSendFailed(false);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          ...form,
          service:
            SERVICE_OPTIONS.find((option) => option.value === form.service)?.label ||
            'Consulta general',
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || 'No se pudo enviar la solicitud.');
      }

      setSent(true);
      reset({ service: form.service, name: '', phone: '', email: '', message: '' });
    } catch (error) {
      console.error('Error al enviar el formulario de contacto:', error);
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  const serviceLabel =
    SERVICE_OPTIONS.find((option) => option.value === values.service)?.label ||
    'Consulta general';
  const whatsMessage = `Hola, WENBYA. Quiero información sobre sus servicios.

— Datos de contacto —
• Nombre: ${values.name || '—'}
• Correo: ${values.email || '—'}
• Teléfono / WhatsApp: ${values.phone || '—'}

— Servicio de interés —
• ${serviceLabel}

— Consulta —
${values.message || '—'}`;

  const fieldClass =
    'peer w-full rounded-2xl border border-white/15 bg-white/[0.03] px-4 pb-3 pt-5 text-sm text-ink outline-none transition-colors placeholder:text-transparent focus:border-cobalt aria-[invalid=true]:border-red-400';
  const fieldLabelClass =
    'pointer-events-none absolute left-4 top-2 text-[9px] font-medium uppercase tracking-[0.16em] text-slate transition-all peer-placeholder-shown:top-[1.05rem] peer-placeholder-shown:text-xs peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[9px] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-cobalt';

  return (
    <section id="contacto" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-[#0d0e0b] py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-48 top-0 h-[34rem] w-[34rem] rounded-full bg-cobalt/[0.06] blur-[120px]" />
      <div className="relative mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-14">
        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-cobalt">
            03 / El siguiente paso
          </p>
          <h2 className="max-w-2xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] text-ink sm:text-7xl">
            Hablemos de
            <br />
            <span className="text-slate">lo que imaginas.</span>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-slate">
            Cuéntanos un poco sobre tu proyecto. Te responderemos con una
            propuesta clara, sin compromisos.
          </p>

          <div className="mt-12 space-y-3 border-t border-line pt-5 text-xs">
            <p className="flex items-center gap-3 text-slate">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
              Respuesta en menos de 24 horas
            </p>
            <p className="flex items-center gap-3 text-slate">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
              Atención remota en Perú y Latinoamérica
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(handleSend)} noValidate className="space-y-5">
          <div>
            <p id="contact-service-label" className="mb-2 block text-[9px] font-medium uppercase tracking-[0.16em] text-slate">
              Servicio de interés
            </p>
            <input type="hidden" {...register('service')} />
            <div
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setServiceOpen(false);
                }
              }}
            >
              <button
                ref={serviceTriggerRef}
                type="button"
                role="combobox"
                aria-labelledby="contact-service-label contact-service-value"
                aria-haspopup="listbox"
                aria-expanded={serviceOpen}
                aria-controls="contact-service-options"
                onClick={() => (serviceOpen ? setServiceOpen(false) : openServiceOptions())}
                onKeyDown={(event) => {
                  if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
                    event.preventDefault();
                    openServiceOptions();
                  }
                  if (event.key === 'Escape') setServiceOpen(false);
                }}
                className={`flex min-h-[4.25rem] w-full items-center justify-between gap-4 rounded-2xl border bg-[#11120f] px-4 py-3 text-left outline-none transition-all focus-visible:ring-2 focus-visible:ring-cobalt/60 ${
                  serviceOpen
                    ? 'border-cobalt/70 shadow-[0_0_24px_rgba(204,255,0,0.08)]'
                    : 'border-white/15 hover:border-white/30'
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cobalt/10 font-mono text-xs text-cobalt">
                    {String(selectedServiceIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[8px] font-semibold uppercase tracking-[0.18em] text-slate">
                      {selectedService.category}
                    </span>
                    <span id="contact-service-value" className="mt-1 block truncate text-sm font-medium text-ink">
                      {selectedService.label}
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-cobalt transition-transform duration-200 ${
                    serviceOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {serviceOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.99 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#11120f]/95 p-2 shadow-2xl backdrop-blur-xl"
                  >
                    <div
                      id="contact-service-options"
                      role="listbox"
                      aria-labelledby="contact-service-label"
                      className="max-h-72 space-y-1 overflow-y-auto"
                    >
                      {SERVICE_OPTIONS.map((option, index) => {
                        const isSelected = values.service === option.value;
                        const isActive = activeServiceIndex === index;

                        return (
                          <button
                            key={option.value}
                            ref={(element) => {
                              serviceOptionRefs.current[index] = element;
                            }}
                            id={`contact-service-option-${option.value}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            tabIndex={isActive ? 0 : -1}
                            onFocus={() => setActiveServiceIndex(index)}
                            onClick={() => selectServiceOption(option)}
                            onKeyDown={(event) => {
                              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                                event.preventDefault();
                                const direction = event.key === 'ArrowDown' ? 1 : -1;
                                setActiveServiceIndex(
                                  (index + direction + SERVICE_OPTIONS.length) % SERVICE_OPTIONS.length,
                                );
                              } else if (event.key === 'Home' || event.key === 'End') {
                                event.preventDefault();
                                setActiveServiceIndex(
                                  event.key === 'Home' ? 0 : SERVICE_OPTIONS.length - 1,
                                );
                              } else if (event.key === 'Escape') {
                                event.preventDefault();
                                setServiceOpen(false);
                                serviceTriggerRef.current?.focus();
                              }
                            }}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                              isActive
                                ? 'bg-white/[0.08]'
                                : 'hover:bg-white/[0.05]'
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] ${
                                isSelected ? 'bg-cobalt text-black' : 'bg-white/[0.05] text-slate'
                              }`}
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[8px] uppercase tracking-[0.16em] text-slate">
                                {option.category}
                              </span>
                              <span
                                className={`mt-0.5 block text-xs ${
                                  isSelected ? 'font-medium text-ink' : 'text-slate'
                                }`}
                              >
                                {option.label}
                              </span>
                            </span>
                            {isSelected && <Check className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <div className="relative">
                <input
                  id="contact-name"
                  {...register('name')}
                  placeholder=" "
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={fieldClass}
                />
                <label htmlFor="contact-name" className={fieldLabelClass}>Nombre</label>
              </div>
              <FieldError id="contact-name-error" message={errors.name?.message} />
            </div>

            <div>
              <div className="relative">
                <input
                  id="contact-phone"
                  {...register('phone')}
                  placeholder=" "
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                  className={fieldClass}
                />
                <label htmlFor="contact-phone" className={fieldLabelClass}>Teléfono / WhatsApp</label>
              </div>
              <FieldError id="contact-phone-error" message={errors.phone?.message} />
            </div>
          </div>

          <div>
            <div className="relative">
              <input
                id="contact-email"
                {...register('email')}
                type="email"
                placeholder=" "
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={fieldClass}
              />
              <label htmlFor="contact-email" className={fieldLabelClass}>Correo electrónico</label>
            </div>
            <FieldError id="contact-email-error" message={errors.email?.message} />
          </div>

          <div>
            <div className="relative">
              <textarea
                id="contact-message"
                {...register('message')}
                rows={4}
                placeholder=" "
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${fieldClass} resize-y`}
              />
              <label htmlFor="contact-message" className={fieldLabelClass}>Cuéntanos sobre tu proyecto</label>
            </div>
            <FieldError id="contact-message-error" message={errors.message?.message} />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-cobalt px-5 text-[10px] font-bold uppercase tracking-[0.15em] text-black transition-colors hover:bg-transparent hover:text-cobalt disabled:cursor-wait disabled:opacity-60"
            >
              {sending ? 'Enviando…' : 'Enviar solicitud'} <span aria-hidden="true">↗</span>
            </button>
            <a
              href={getWhatsAppLink(whatsMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-5 text-[10px] font-bold uppercase tracking-[0.15em] text-black transition-colors hover:bg-white/85"
            >
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>

          <AnimatePresence mode="wait">
            {sent && (
              <motion.p
                key="sent"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className="text-sm text-cobalt"
              >
                Recibimos tu mensaje. Te responderemos pronto.
              </motion.p>
            )}
            {sendFailed && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="alert"
                className="text-sm text-red-400"
              >
                No se pudo enviar. Inténtalo nuevamente o escríbenos por WhatsApp.
              </motion.p>
            )}
          </AnimatePresence>

        </form>
      </div>
    </section>
  );
}
