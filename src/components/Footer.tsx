/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck } from "lucide-react";
import GoogleRatingCard from "./GoogleRatingCard";
import { GOOGLE_REVIEWS } from "../config/googleReviews";
import { contactChannels } from "../config/contact";
import { localityIndex } from "../config/localityPages";
import { publishedNationalRoutes } from "../config/nationalRoutePages";
import {
  aboutPath,
  contactPath,
  economicMovesPath,
  legalPaths,
  serviceIndexPath,
} from "../config/sitePaths";

const LEGAL_LINKS = [
  { label: "Aviso Legal", to: legalPaths["aviso-legal"] },
  { label: "Política de Privacidad", to: legalPaths.privacidad },
  { label: "Términos y Condiciones del Servicio", to: legalPaths.terminos },
  { label: "Política de Cookies", to: legalPaths.cookies },
];

export default function Footer({
  home = false,
  serviceCatalog = false,
}: {
  home?: boolean;
  serviceCatalog?: boolean;
}) {
  return (
    <footer className="bg-brand-black border-t border-brand-peach/10 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-brand-peach/5">
          {/* Branding Column */}
          <div className="flex flex-col items-center md:col-span-5 space-y-4">
            <span className="font-display font-extrabold text-3xl uppercase text-gradient-gold">
              NANDO
              <span className="font-sans font-light text-brand-coral ml-1">
                -GP
              </span>
            </span>
            {!serviceCatalog && (
              <>
                <p className="text-xs text-brand-peach/75 max-w-sm leading-relaxed font-sans">
                  Líderes en servicios de transporte y logística integral en
                  España. Llevamos su hogar, oficina, o bulto express a destino
                  velando por la absoluta seguridad de cada componente.
                </p>
                <div className="flex items-center space-x-2 text-xs font-mono text-brand-sand">
                  <ShieldCheck className="w-4 h-4 text-brand-coral" />
                  <span>Empresa Certificada y Asegurada</span>
                </div>
              </>
            )}
          </div>

          {/* Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-white">
              EXPLORAR
            </h2>
            <ul className="space-y-2 text-xs text-brand-peach/70 font-sans">
              <li>
                <a
                  href={home ? "#inicio" : "/#inicio"}
                  className="hover:text-brand-white transition-all"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href={serviceIndexPath}
                  className="hover:text-brand-white transition-all"
                >
                  Servicios de Mudanza
                </a>
              </li>
              {[
                { href: localityIndex.path, label: "Zonas de mudanzas" },
                { href: economicMovesPath, label: "Mudanzas económicas" },
                { href: aboutPath, label: "Sobre nosotros" },
                { href: contactPath, label: "Contacto" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-brand-white transition-all"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={home ? "#faq" : "/#faq"}
                  className="hover:text-brand-white transition-all"
                >
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a
                  href={home ? "#opiniones" : "/#opiniones"}
                  className="hover:text-brand-white transition-all"
                >
                  Opiniones Reales de Google
                </a>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-white">
              NANDO-GP MUDANZAS ESPAÑA
            </h2>
            <p className="text-xs text-brand-peach/75 leading-normal font-sans">
              Para reservas extraordinarias, incidencias o reclamaciones
              directas:
            </p>
            <div className="font-mono text-xs space-y-1 text-brand-sand">
              <p>
                <a
                  href={contactChannels.phone.href}
                  data-contact="phone"
                  className="text-brand-white underline"
                >
                  Llamar al {contactChannels.phone.display}
                </a>
              </p>
              <p>
                <a
                  href={contactChannels.whatsapp.href}
                  data-contact="whatsapp"
                  className="text-brand-white underline"
                >
                  Escribir por WhatsApp
                </a>
              </p>
              <p>
                <a
                  href={contactChannels.email.href}
                  className="break-all text-brand-white underline"
                >
                  {contactChannels.email.display}
                </a>
              </p>
            </div>
          </div>

          <nav aria-labelledby="footer-destinations" className="md:col-span-12">
            <h2
              id="footer-destinations"
              className="font-mono text-xs font-bold uppercase tracking-wider text-brand-white"
            >
              Rutas nacionales desde Pamplona
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 sm:grid-cols-3 lg:grid-cols-5">
              {publishedNationalRoutes.map(({ path, destination }) => (
                <li key={path}>
                  <a
                    href={path}
                    className="inline-flex min-h-11 items-center px-2 text-sm text-brand-sand underline underline-offset-4 hover:text-brand-white"
                  >
                    {destination}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-12 flex justify-center pt-4">
            <GoogleRatingCard
              rating={GOOGLE_REVIEWS.rating}
              reviewCount={GOOGLE_REVIEWS.reviewCount}
              href={GOOGLE_REVIEWS.viewReviewsUrl}
              businessName={GOOGLE_REVIEWS.businessName}
              size="md"
            />
          </div>
        </div>

        {/* Legal / Bottom footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-brand-peach/75 font-mono gap-4">
          <p>
            © 2026 NANDO-GP Mudanzas y Transportes. Todos los derechos
            reservados. Diseñado con total fluidez y dinamismo.
          </p>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <span key={link.to} className="flex items-center">
                <a
                  href={link.to}
                  className="hover:text-brand-white transition-all"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
