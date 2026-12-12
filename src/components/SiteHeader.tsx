import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useStore } from '../context/store';
import { formatCOP } from '../data/catalog';
import { navigateWithViewTransition } from '../utils/viewTransition';

export const SiteHeader: React.FC = () => {
  const { totalUnits, subtotal, openDrawer } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenRoute, setMenuOpenRoute] = useState<string | null>(null);

  const routeKey = `${location.pathname}${location.hash}`;
  const mobileMenuOpen = menuOpenRoute === routeKey;
  const setMobileMenuOpen = (open: boolean) => {
    setMenuOpenRoute(open ? routeKey : null);
  };

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpenRoute(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleMenuAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('menu');
      target?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateWithViewTransition(navigate, '/#menu');
    }
  };

  return (
    <>
      <header className={`site-header ${isTransparent ? 'is-over-hero' : 'is-solid'}`}>
      <div className="container header-inner">
        <Link
          to="/"
          className="brand-lockup"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <BrandMark variant="seal" size={42} className="header-seal" />
          <div>
            <span className="brand-name">4AM Croissanterie</span>
            <span className="brand-city">Bogotá · Puente Largo</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Navegación principal">
          <ul className="nav-list">
            <li>
              <a
                href="/#menu"
                onClick={handleMenuAnchorClick}
                aria-current={location.pathname === '/' ? 'page' : undefined}
              >
                Menú
              </a>
            </li>
            <li>
              <NavLink
                to="/tienda"
                className={({ isActive }) => (isActive ? 'is-current' : '')}
              >
                Tienda e Historia
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cotizar"
                className={({ isActive }) => (isActive ? 'is-current' : '')}
              >
                Eventos y Corporativos
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cart-trigger"
            onClick={openDrawer}
            aria-label={
              totalUnits > 0
                ? `Abrir carrito con ${totalUnits} productos, subtotal ${formatCOP(subtotal)}`
                : 'Abrir carrito'
            }
          >
            <ShoppingCart size={17} strokeWidth={1.85} aria-hidden="true" />
            <span className="cart-trigger-label">Carrito</span>
            {totalUnits > 0 && (
              <>
                <span className="cart-trigger-badge num">{totalUnits}</span>
                <span className="cart-trigger-total num">{formatCOP(subtotal)}</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
            }
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X size={21} aria-hidden="true" />
            ) : (
              <Menu size={21} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="mobile-nav-panel">
          <ul className="mobile-nav-list">
            <li>
              <a href="/#menu" onClick={handleMenuAnchorClick}>
                Menú
              </a>
            </li>
            <li>
              <NavLink to="/tienda" onClick={() => setMobileMenuOpen(false)}>
                Tienda e Historia
              </NavLink>
            </li>
            <li>
              <NavLink to="/cotizar" onClick={() => setMobileMenuOpen(false)}>
                Eventos y Corporativos
              </NavLink>
            </li>
          </ul>
        </div>
      )}
      </header>

      {mobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};
