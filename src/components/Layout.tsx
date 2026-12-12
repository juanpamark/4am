import React, { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { OrderDrawer } from './OrderDrawer';
import { SiteHeader } from './SiteHeader';
import { useStore } from '../context/store';
import {
  DISPLAY_PHONE,
  formatCOP,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  RAPPI_URL,
  STORE_INFO,
} from '../data/catalog';
import {
  CREATOR_NAME,
  LEGAL_CITY,
  LEGAL_PROVIDER_NAME,
  SIC_URL,
} from '../data/legal';
import { applyRouteSeo } from '../utils/seo';

const ROUTES_WITHOUT_MOBILE_CART_BAR = new Set(['/cotizar', '/terminos', '/privacidad']);

export const Layout: React.FC = () => {
  const { totalUnits, subtotal, openDrawer, toast } = useStore();
  const location = useLocation();

  const showMobileCartBar =
    totalUnits > 0 && !ROUTES_WITHOUT_MOBILE_CART_BAR.has(location.pathname);

  useEffect(() => {
    applyRouteSeo(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    if (location.pathname !== '/') {
      window.setTimeout(() => {
        const heading = document.querySelector<HTMLElement>('main h1');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }, 40);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <SiteHeader />

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <BrandMark variant="seal" size={52} className="footer-seal" />
            <div>
              <strong>4AM Croissanterie</strong>
              <p>
                La primera croissanterie artesanal de Bogotá desde {STORE_INFO.foundedYear}.
                Mantequilla real, fermentación lenta y horneo cada madrugada.
              </p>
            </div>
          </div>

          <div className="footer-col">
            <h4>Catálogo</h4>
            <ul>
              <li>
                <Link to="/#menu">Menú completo</Link>
              </li>
              <li>
                <Link to="/producto/croissant-de-almendras">Croissant de Almendras</Link>
              </li>
              <li>
                <Link to="/producto/millessant">Millessant 4AM</Link>
              </li>
              <li>
                <Link to="/cotizar">Eventos y corporativos</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Tienda y canales</h4>
            <ul>
              <li>
                <Link to="/tienda">Historia, horarios y cafetería</Link>
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  {STORE_INFO.address}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a href={RAPPI_URL} target="_blank" rel="noopener noreferrer">
                  Rappi ({STORE_INFO.rappiRating} ★)
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Pedidos y horarios</h4>
            <p className="footer-phone num">{DISPLAY_PHONE}</p>
            <p className="footer-note">
              Lun – Sáb: {STORE_INFO.weekdayHours}
              <br />
              Dom y Festivos: {STORE_INFO.weekendHours}
            </p>
            <p className="footer-note">
              Domicilios en Bogotá o recogida en tienda (Puente Largo).
            </p>
          </div>
        </div>

        <div className="container footer-bottom">
          <div className="footer-bottom-meta">
            <span>
              © 2026 4AM Croissanterie ({LEGAL_PROVIDER_NAME}) · {LEGAL_CITY}.
            </span>
            <span className="footer-credit">
              Powered by <strong>{CREATOR_NAME}</strong>
            </span>
          </div>
          <div className="footer-legal-links">
            <Link to="/terminos">Términos y condiciones</Link>
            <Link to="/privacidad">Tratamiento de datos</Link>
            <a href={SIC_URL} target="_blank" rel="noopener noreferrer">
              Superintendencia de Industria y Comercio (SIC)
            </a>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          className={`cart-toast ${showMobileCartBar ? '' : 'is-without-bar'}`}
          role="status"
          aria-live="polite"
        >
          <Check size={16} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {showMobileCartBar && (
        <div className="mobile-cart-bar">
          <div className="mobile-cart-summary">
            <strong className="num">
              {totalUnits} {totalUnits === 1 ? 'producto' : 'productos'} · {formatCOP(subtotal)}
            </strong>
            <span>Listo para pedir por WhatsApp</span>
          </div>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <ShoppingBag size={16} aria-hidden="true" />
            Ver bolsa
          </button>
        </div>
      )}

      <OrderDrawer />
    </div>
  );
};
