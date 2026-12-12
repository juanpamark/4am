import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Coffee,
  Gift,
  MapPin,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';
import {
  ALL_CATALOG_PRODUCTS,
  PRODUCTS_BY_CATEGORY,
  STORE_INFO,
  type ProductCategory,
} from '../data/catalog';
import { useStore } from '../context/store';

type MenuFilter = 'all' | ProductCategory;

export const HomePage: React.FC = () => {
  const [filter, setFilter] = useState<MenuFilter>('all');
  const { openDrawer, totalUnits } = useStore();

  const filteredProducts = useMemo(() => {
    if (filter === 'all') return ALL_CATALOG_PRODUCTS;
    return PRODUCTS_BY_CATEGORY[filter];
  }, [filter]);

  const scrollToMenu = (targetFilter?: MenuFilter) => {
    if (targetFilter) setFilter(targetFilter);
    window.setTimeout(() => {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    }, 20);
  };

  return (
    <>
      {/* FULL-BLEED EDITORIAL HERO */}
      <section className="hero-editorial" aria-label="Bienvenida a 4AM Croissanterie">
        <div className="hero-media" aria-hidden="true">
          <img
            src="/images/hero-4am.jpg"
            alt=""
            fetchPriority="high"
            width={1920}
            height={1080}
          />
          <div className="hero-scrim" />
        </div>

        <div className="container hero-editorial-content">
          <h1 className="hero-brand-heading">
            <span className="sr-only">4AM Croissanterie — La primera Croissanterie artesanal de Bogotá</span>
            <BrandMark variant="hero" />
          </h1>

          <p className="hero-tagline">
            La primera Croissanterie artesanal de Bogotá. Mantequilla real y horneo diario desde
            las 4:00 a. m. en Puente Largo.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-hero-primary"
              onClick={() => scrollToMenu()}
            >
              Ver menú
              <ArrowDown size={18} aria-hidden="true" />
            </button>
            <Link to="/cotizar" className="btn btn-hero-ghost">
              Eventos y pedidos
            </Link>
          </div>
        </div>
      </section>

      {/* INFORMATIVE LOOPING MARQUEE RIBBON */}
      <div
        className="marquee-ribbon"
        role="region"
        aria-label="Información de tienda, horarios y domicilios"
      >
        <div className="marquee-viewport">
          <div className="marquee-track">
            <div className="marquee-group">
              <span className="marquee-item">
                <MapPin size={16} aria-hidden="true" />
                Puente Largo, Bogotá · {STORE_INFO.address}
              </span>
              <span className="marquee-sep" aria-hidden="true">
                ·
              </span>
              <span className="marquee-item">
                <Clock size={16} aria-hidden="true" />
                Lun–Sáb {STORE_INFO.weekdayHours} · Dom y Festivos {STORE_INFO.weekendHours}
              </span>
              <span className="marquee-sep" aria-hidden="true">
                ·
              </span>
              <span className="marquee-item">
                <Truck size={16} aria-hidden="true" />
                Domicilios directos por WhatsApp y Rappi ({STORE_INFO.rappiRating} ★)
              </span>
              <span className="marquee-sep" aria-hidden="true">
                ·
              </span>
              <span className="marquee-item">
                <Coffee size={16} aria-hidden="true" />
                Croissants dulces, salados, Millessant, Crookie, Galletas y Café
              </span>
              <span className="marquee-sep" aria-hidden="true">
                ·
              </span>
              <span className="marquee-item">
                <Sparkles size={16} aria-hidden="true" />
                Primera Croissanterie de Bogotá desde {STORE_INFO.foundedYear}
              </span>
              <span className="marquee-sep" aria-hidden="true">
                ·
              </span>
              <span className="marquee-item">
                <Gift size={16} aria-hidden="true" />
                Desayunos corporativos, brunch y eventos a la medida
              </span>
              <span className="marquee-sep" aria-hidden="true">
                ·
              </span>
            </div>

            <div className="marquee-group" aria-hidden="true">
              <span className="marquee-item">
                <MapPin size={16} aria-hidden="true" />
                Puente Largo, Bogotá · {STORE_INFO.address}
              </span>
              <span className="marquee-sep">·</span>
              <span className="marquee-item">
                <Clock size={16} aria-hidden="true" />
                Lun–Sáb {STORE_INFO.weekdayHours} · Dom y Festivos {STORE_INFO.weekendHours}
              </span>
              <span className="marquee-sep">·</span>
              <span className="marquee-item">
                <Truck size={16} aria-hidden="true" />
                Domicilios directos por WhatsApp y Rappi ({STORE_INFO.rappiRating} ★)
              </span>
              <span className="marquee-sep">·</span>
              <span className="marquee-item">
                <Coffee size={16} aria-hidden="true" />
                Croissants dulces, salados, Millessant, Crookie, Galletas y Café
              </span>
              <span className="marquee-sep">·</span>
              <span className="marquee-item">
                <Sparkles size={16} aria-hidden="true" />
                Primera Croissanterie de Bogotá desde {STORE_INFO.foundedYear}
              </span>
              <span className="marquee-sep">·</span>
              <span className="marquee-item">
                <Gift size={16} aria-hidden="true" />
                Desayunos corporativos, brunch y eventos a la medida
              </span>
              <span className="marquee-sep">·</span>
            </div>
          </div>
        </div>
      </div>

      {/* E-COMMERCE CATALOG MENU */}
      <section id="menu" className="menu-section">
        <div className="container">
          <div className="menu-header">
            <div>
              <h2>Nuestro menú</h2>
              <p className="section-editorial">
                Hecho con tiempo, mantequilla real e intención
              </p>
            </div>

            <div className="menu-status-chip">
              {totalUnits === 0 ? (
                <span>Catálogo directo · Domicilio en Bogotá o recoge en Puente Largo</span>
              ) : (
                <button type="button" onClick={openDrawer} className="is-ready">
                  Llevas {totalUnits} {totalUnits === 1 ? 'producto' : 'productos'} · Completar
                  por WhatsApp →
                </button>
              )}
            </div>
          </div>

          <div className="menu-filter-sticky">
            <div
              className="filter-scroll"
              role="tablist"
              aria-label="Filtrar menú por categoría"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`filter-pill ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                Todo ({ALL_CATALOG_PRODUCTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'croissant-dulce'}
                className={`filter-pill ${filter === 'croissant-dulce' ? 'is-active' : ''}`}
                onClick={() => setFilter('croissant-dulce')}
              >
                Croissants Dulces ({PRODUCTS_BY_CATEGORY['croissant-dulce'].length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'croissant-salado'}
                className={`filter-pill ${filter === 'croissant-salado' ? 'is-active' : ''}`}
                onClick={() => setFilter('croissant-salado')}
              >
                Croissants Salados ({PRODUCTS_BY_CATEGORY['croissant-salado'].length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'pasteleria'}
                className={`filter-pill ${filter === 'pasteleria' ? 'is-active' : ''}`}
                onClick={() => setFilter('pasteleria')}
              >
                Pastelería 4AM ({PRODUCTS_BY_CATEGORY.pasteleria.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'galletas'}
                className={`filter-pill ${filter === 'galletas' ? 'is-active' : ''}`}
                onClick={() => setFilter('galletas')}
              >
                Galletas y Alfajores ({PRODUCTS_BY_CATEGORY.galletas.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'pan-banano'}
                className={`filter-pill ${filter === 'pan-banano' ? 'is-active' : ''}`}
                onClick={() => setFilter('pan-banano')}
              >
                Pan de Banano ({PRODUCTS_BY_CATEGORY['pan-banano'].length})
              </button>
            </div>
          </div>

          <div className="menu-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* STOREFRONT PATHWAYS (TIENDA & HISTORIA + EVENTOS) */}
      <section className="pathways-section" aria-label="Tienda física y eventos">
        <div className="container pathways-grid">
          <div className="pathway-card pathway-store">
            <div className="pathway-content">
              <h3>Visítanos en Puente Largo</h3>
              <p className="pathway-editorial">Croissanterie y café de especialidad desde 2018</p>
              <p>
                Te esperamos en {STORE_INFO.address} con croissants recién salidos del horno,
                carta de café, matcha, chai e infusiones. Abrimos todos los días desde las 8:00
                a. m.
              </p>
              <Link to="/tienda" className="btn btn-primary">
                Horarios, historia y cafetería
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="pathway-visual">
              <img
                src="/images/products/millessant.jpg"
                alt="Millessant 4AM servido en la tienda de Puente Largo en Bogotá"
                loading="lazy"
              />
            </div>
          </div>

          <div className="pathway-card pathway-events">
            <div className="pathway-content">
              <h3>Eventos y desayunos corporativos</h3>
              <p className="pathway-editorial">Oficinas, brunch, bodas y suministro B2B</p>
              <p>
                Reuniones de equipo, celebraciones o mesas de hojaldres en Bogotá. Cuéntanos tu
                fecha y cantidad de piezas y coordinamos el horneo directo por WhatsApp.
              </p>
              <Link to="/cotizar" className="btn btn-outline">
                Cotizar pedido grande
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="pathway-visual">
              <img
                src="/images/products/croissant-pechuga-de-pavo.jpg"
                alt="Croissant salado de pechuga de pavo y aguacate para brunch y eventos"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
