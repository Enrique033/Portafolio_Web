import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Facebook, Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/shared/WhatsAppFloating';
import {
  AGENCY_NAME,
  CONTACT_EMAIL,
  getFloatingWhatsAppMessage,
  getWhatsAppNumber,
  getWhatsAppLink,
} from '@/data/portfolioData';

const YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { label: 'Proyectos', href: '#portafolio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#contacto' },
];

const DEMO_LINKS = [
  { label: 'Estudio Morada', href: 'https://morada-estudio.vercel.app/' },
  { label: 'Catálogo Lumbre', href: 'https://lumbre-catalogo.vercel.app/' },
  { label: 'CUMBRE Tostaduría', href: 'https://cumbretostaduria.vercel.app/' },
];

export default function SiteFooter() {
  return (
    <footer id="footer" className="overflow-hidden border-t border-line">
      <div className="mx-auto max-w-[90rem] px-5 pb-8 pt-16 sm:px-8 sm:pt-24 lg:px-14">
        <div className="grid gap-12 border-b border-line pb-14 md:grid-cols-[1.4fr_0.6fr_0.8fr] lg:gap-20">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-cobalt">
              ¿Tienes algo en mente?
            </p>
            <Link
              href="#contacto"
              className="group inline-flex items-center gap-4 text-4xl font-semibold tracking-[-0.06em] text-ink transition-colors hover:text-cobalt sm:text-6xl"
            >
              Hagámoslo real
              <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <p className="mt-7 max-w-md text-sm leading-6 text-slate">
              Diseño, desarrollo web y soluciones digitales pensadas para
              negocios con ganas de avanzar.
            </p>
          </div>

          <div>
            <h2 className="mb-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate">
              Explora
            </h2>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink transition-colors hover:text-cobalt">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate">
              Demos en vivo
            </h2>
            <ul className="space-y-3">
              {DEMO_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-cobalt"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 text-slate transition-colors group-hover:text-cobalt" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Image
              src="/brand/wenbya-logo-navidad.png"
              alt={AGENCY_NAME}
              width={732}
              height={285}
              className="h-auto w-full max-w-[20rem]"
            />
            <p className="mt-4 text-[9px] uppercase tracking-[0.16em] text-slate">
              © {YEAR} {AGENCY_NAME} · Lima, Perú
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-slate">
            <div className="flex items-center gap-2">
              <a
                href={`tel:+${getWhatsAppNumber()}`}
                aria-label="Llamar al número de WhatsApp de WENBYA"
                title="Llamar a WENBYA"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-cobalt hover:text-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Redactar un correo a WENBYA en Gmail"
                title="Gmail"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-cobalt hover:text-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={getWhatsAppLink(getFloatingWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar a WENBYA por WhatsApp"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-cobalt hover:text-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61597204420927"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar WENBYA en Facebook"
                title="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:border-cobalt hover:text-cobalt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <Link href="#inicio" className="inline-flex items-center gap-1 text-ink transition-colors hover:text-cobalt">
              Volver arriba <span aria-hidden="true">↑</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
