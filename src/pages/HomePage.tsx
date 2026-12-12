import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Croissant,
  MapPin,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';
import {
  ALL_CATALOG_PRODUCTS,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  PRODUCTS_BY_CATEGORY,
  STORE_INFO,
  type ProductCategory,
} from '../data/catalog';
import { useStore } from '../context/store';

type MenuFilter = 'all' | ProductCategory;

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const HomePage: React.FC = () => {
  const [filter, setFilter] = useState<MenuFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { openDrawer, totalUnits } = useStore();

  const normalizedQuery = normalizeSearch(searchQuery);

  const filteredProducts = useMemo(() => {
    const base =
      filter === 'all' ? ALL_CATALOG_PRODUCTS : PRODUCTS_BY_CATEGORY[filter];
    if (!normalizedQuery) return base;
    return base.filter((product) => {
      const haystack = normalizeSearch(
        `${product.name} ${product.subtitle} ${product.shortDescription} ${CATEGORY_LABELS[product.category]}`
      );
      return haystack.includes(normalizedQuery);
    });
  }, [filter, normalizedQuery]);

  const showGroupedAll = filter === 'all' && !normalizedQuery;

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
            <span className="sr-only">
              4AM Croissanterie — La primera croissanterie artesanal de Bogotá
            </span>
            <BrandMark variant="hero" />
          </h1>

          <p className="hero-tagline">
            La primera croissanterie artesanal de Bogotá. Mantequilla real y horneo diario desde
            las 4:00&nbsp;a.&nbsp;m.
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

      {/* STATIC EDITORIAL INFO BAR (4 COLUMNS DESKTOP / 2x2 MOBILE) */}
      <section
        className="info-strip-bar"
        aria-label="Datos clave de ubicación, horarios y pedidos"
      >
        <div className="container info-strip-grid">
          <div className="info-strip-cell">
            <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <strong>Puente Largo, Bogotá</strong>
              <span>Transv. 54 # 103B&#8209;50</span>
            </div>
          </div>

          <div className="info-strip-cell">
            <Clock size={18} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <strong>Abiertos todos los días</strong>
              <span>
                Lun–Sáb 8AM–7:30PM ·{' '}
                <span style={{ whiteSpace: 'nowrap' }}>Dom 8AM–6PM</span>
              </span>
            </div>
          </div>

          <div className="info-strip-cell">
            <Truck size={18} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <strong>Domicilio o tienda</strong>
              <span>WhatsApp directo y Rappi ({STORE_INFO.rappiRating} ★)</span>
            </div>
          </div>

          <div className="info-strip-cell">
            <Croissant size={18} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <strong>Desde {STORE_INFO.foundedYear}</strong>
              <span>Mantequilla real · Horneo 4:00 a. m.</span>
            </div>
          </div>
        </div>
      </section>

      {/* E-COMMERCE CATALOG MENU (GROUPED + SEARCHABLE) */}
      <section id="menu" className="menu-section">
        <div className="container">
          <div className="menu-header">
            <div>
              <h2>Nuestro menú</h2>
              <p className="section-editorial">
                Hecho con tiempo, mantequilla real e intención
              </p>
            </div>

            {totalUnits > 0 && (
              <div className="menu-status-chip">
                <button type="button" onClick={openDrawer}>
                  Ver carrito ({totalUnits}) · Pedir por WhatsApp →
                </button>
              </div>
            )}
          </div>

          <div className="menu-filter-sticky">
            <div className="menu-controls-row">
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
                {CATEGORY_ORDER.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={filter === category}
                    className={`filter-pill ${filter === category ? 'is-active' : ''}`}
                    onClick={() => setFilter(category)}
                  >
                    {CATEGORY_LABELS[category]} ({PRODUCTS_BY_CATEGORY[category].length})
                  </button>
                ))}
              </div>

              <div className="menu-search-field">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar en el menú..."
                  aria-label="Buscar producto en el menú"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="menu-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {showGroupedAll ? (
            <div className="menu-grouped-stack">
              {CATEGORY_ORDER.map((category) => {
                const items = PRODUCTS_BY_CATEGORY[category];
                return (
                  <section
                    key={category}
                    className="menu-category-group"
                    aria-labelledby={`cat-heading-${category}`}
                  >
                    <header className="menu-group-header">
                      <div>
                        <h3 id={`cat-heading-${category}`}>{CATEGORY_LABELS[category]}</h3>
                        <p>{CATEGORY_DESCRIPTIONS[category]}</p>
                      </div>
                      <span className="menu-group-count num">
                        {items.length} {items.length === 1 ? 'producto' : 'productos'}
                      </span>
                    </header>

                    <div className="menu-grid">
                      {items.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              {normalizedQuery && (
                <p className="menu-search-status">
                  Mostrando <strong className="num">{filteredProducts.length}</strong>{' '}
                  {filteredProducts.length === 1 ? 'resultado' : 'resultados'} para «
                  {searchQuery.trim()}»
                </p>
              )}
              <div className="menu-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="menu-empty-search">
              <p>
                No encontramos productos con «<strong>{searchQuery.trim()}</strong>».
              </p>
              <button
                type="button"
                className="btn btn-outline-sm"
                onClick={() => {
                  setSearchQuery('');
                  setFilter('all');
                }}
              >
                Ver todo el menú
              </button>
            </div>
          )}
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
