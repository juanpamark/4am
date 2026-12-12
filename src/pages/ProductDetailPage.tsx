import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Flame,
  Minus,
  Plus,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import {
  ALL_CATALOG_PRODUCTS,
  CATEGORY_LABELS,
  formatCOP,
  getProductBySlug,
  STORE_INFO,
  type Product,
} from '../data/catalog';
import { useStore } from '../context/store';
import { navigateWithViewTransition } from '../utils/viewTransition';

interface ProductDetailContentProps {
  product: Product;
}

const ProductDetailContent: React.FC<ProductDetailContentProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addProduct, openDrawer, totalUnits } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const lineTotal = product.price * quantity;
  const categoryLabel = CATEGORY_LABELS[product.category];

  const relatedProducts = product.relatedSlugs
    .map((s) => ALL_CATALOG_PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleAdd = () => {
    addProduct(product, quantity);
    setAddedFeedback(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="pdp-page">
      <div className="container pdp-top-bar">
        <button
          type="button"
          className="back-link"
          onClick={() => navigateWithViewTransition(navigate, '/#menu')}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Volver al menú
        </button>

        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#menu">{categoryLabel}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
      </div>

      <section className="container pdp-grid">
        <div className="pdp-gallery">
          <div className="pdp-photo-frame">
            <img
              src={product.image}
              alt={`${product.name} — ${product.subtitle} de 4AM Croissanterie`}
              data-vt-hero="true"
              style={{ viewTransitionName: 'product-hero-media' }}
              width={800}
              height={800}
            />
            {product.tag && <span className="menu-card-tag">{product.tag}</span>}
          </div>
        </div>

        <div className="pdp-info">
          <div className="pdp-title-block">
            <h1>{product.name}</h1>
            <p className="pdp-editorial">{product.subtitle}</p>
          </div>

          <div className="pdp-price-row">
            <span className="price-pill price-pill-lg num">{formatCOP(product.price)}</span>
            <span className="pdp-unit-note">
              Precio directo de catálogo · Domicilio o tienda Puente Largo
            </span>
          </div>

          <p className="pdp-description">{product.description}</p>

          <div className="pdp-purchase-bar">
            <div className="stepper stepper-lg" aria-label="Cantidad a agregar">
              <button
                type="button"
                aria-label="Disminuir cantidad"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span className="num">{quantity}</span>
              <button
                type="button"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>

            <button type="button" className="btn btn-primary pdp-add-btn" onClick={handleAdd}>
              {addedFeedback ? (
                <>
                  <Check size={18} aria-hidden="true" />
                  Agregado a tu bolsa
                </>
              ) : (
                <>
                  <ShoppingBag size={18} aria-hidden="true" />
                  Agregar · <span className="num">{formatCOP(lineTotal)}</span>
                </>
              )}
            </button>
          </div>

          {totalUnits > 0 && (
            <button type="button" className="pdp-open-bag-link" onClick={openDrawer}>
              Ver mi bolsa y enviar pedido por WhatsApp →
            </button>
          )}

          <dl className="pdp-specs">
            <div>
              <dt>Base</dt>
              <dd>{product.details.base}</dd>
            </div>
            <div>
              <dt>Relleno</dt>
              <dd>{product.details.filling}</dd>
            </div>
            <div>
              <dt>Textura</dt>
              <dd>{product.details.texture}</dd>
            </div>
          </dl>

          <div className="pdp-tip-box">
            <Flame size={18} aria-hidden="true" />
            <div>
              <strong>Cómo disfrutarlo mejor</strong>
              <p>{product.details.servingTip}</p>
            </div>
          </div>

          <Link to="/tienda" className="pdp-store-callout">
            <Store size={18} aria-hidden="true" />
            <div>
              <strong>¿Prefieres disfrutarlo recién horneado con café?</strong>
              <span>
                Visítanos en {STORE_INFO.address} (Puente Largo) y revisa nuestra carta de
                cafetería →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="pdp-related">
          <div className="container">
            <div className="pdp-related-head">
              <h2>También te puede provocar</h2>
              <Link to="/#menu" className="text-link">
                Ver todo el menú →
              </Link>
            </div>
            <div className="menu-grid menu-grid-3 pdp-related-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export const ProductDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="page-band">
        <div className="container not-found-box">
          <h1>Producto no encontrado</h1>
          <p>El producto que buscas no está en el catálogo o cambió de dirección.</p>
          <Link to="/#menu" className="btn btn-primary">
            Volver al menú
          </Link>
        </div>
      </section>
    );
  }

  return <ProductDetailContent key={product.slug} product={product} />;
};
