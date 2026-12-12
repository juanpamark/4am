import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Coffee,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import {
  CAFE_AROMATICAS,
  CAFE_BOTTLED,
  CAFE_COLD_COFFEE,
  CAFE_HOT_COFFEE,
  CAFE_INFUSIONS,
  CAFE_INFUSIONS_PRICE,
  CAFE_REFRESHERS,
  CAFE_SPECIALTY_DUAL,
  DISPLAY_PHONE,
  FAQS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  RAPPI_URL,
  STORE_INFO,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { useStore } from '../context/store';

type CafeTab = 'cafe' | 'specialty' | 'infusions' | 'refreshers';

const ORDER_STEPS = [
  {
    number: '01',
    title: 'Arma tu carrito',
    text: 'Elige entre las 30 referencias del catálogo directo: croissants dulces, salados, Millessant, Crookie, galletas o pan de banano.',
  },
  {
    number: '02',
    title: 'Domicilio o tienda',
    text: 'Selecciona envío a domicilio en Bogotá o pasar a recoger tu pedido directamente en nuestra sede de Puente Largo.',
  },
  {
    number: '03',
    title: 'Confirmación ágil',
    text: `Enviamos tu resumen listo por WhatsApp al ${DISPLAY_PHONE} para confirmar disponibilidad y el valor del envío.`,
  },
  {
    number: '04',
    title: 'Punto crujiente',
    text: 'Para revivir un croissant clásico o salado en casa, dale 3 minutos en horno o airfryer a 160 °C antes de servir.',
  },
];

export const StorePage: React.FC = () => {
  const { openDrawer } = useStore();
  const [cafeTab, setCafeTab] = useState<CafeTab>('cafe');
  const cafeTabsRef = useRef<HTMLDivElement | null>(null);

  const handleSelectCafeTab = (nextTab: CafeTab) => {
    const el = cafeTabsRef.current;
    if (el) {
      const headerOffset = window.innerWidth <= 640 ? 74 : 84;
      const rect = el.getBoundingClientRect();
      if (rect.top < headerOffset) {
        const targetY = Math.max(0, Math.round(window.scrollY + rect.top - headerOffset));
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        });
      }
    }
    setCafeTab(nextTab);
  };

  return (
    <div className="inner-page">
      <section className="page-hero-band">
        <div className="container page-hero-inner">
          <div>
            <h1>Tienda, historia y cafetería</h1>
            <p className="section-editorial">
              En 4AM nos obsesionan los croissants desde {STORE_INFO.foundedYear}
            </p>
            <p className="page-hero-lead">
              No son un producto más: son el corazón de todo. Usamos mantequilla de verdad,
              técnica clásica francesa y paciencia para que cada croissant se huela, se rompa y se
              sienta en cada capa.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <ShoppingCart size={18} aria-hidden="true" />
            Ver carrito
          </button>
        </div>
      </section>

      {/* STORY + SIGNATURE HORARIO STAMP CARD */}
      <section className="page-band">
        <div className="container story-horario-grid">
          <div className="story-column">
            <h2>Por qué 4AM</h2>
            <p className="story-lead">
              A las cuatro de la mañana, cuando la ciudad todavía duerme, salen del frío nuestras
              masas laminadas para entrar al horno y recibir el día con olor a mantequilla.
            </p>
            <p>
              <strong>4AM Croissanterie</strong> nació de la obsesión artesanal de{' '}
              <strong>Carolina Almonacid</strong>, pastelera y panadera bogotana formada en la{' '}
              <em>Escuela Gato Dumas</em>, especializada en España en la reconocida{' '}
              <em>Escuela Torreblanca</em> y en masas laminadas en la{' '}
              <em>French Pastry School</em> de Chicago.
            </p>
            <p>
              Tras comenzar a hornear desde casa a finales de 2017, abrió las puertas en Bogotá en
              2018 con una sola premisa: crear la primera croissanterie especializada de la
              ciudad, dedicada a perfeccionar el hojaldre a mano, sin atajos.
            </p>

            <div className="store-address-strip">
              <MapPin size={20} aria-hidden="true" />
              <div>
                <strong>{STORE_INFO.address}</strong>
                <span>{STORE_INFO.neighborhood}</span>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-sm"
              >
                Cómo llegar
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="horario-stamp-wrap" aria-label="Horario oficial de atención">
            <div className="horario-stamp-card">
              <div className="horario-stamp-mark">
                <BrandMark variant="wordmark" />
              </div>
              <p className="horario-stamp-intro">Nuestro</p>
              <h3 className="horario-stamp-title">HORARIO</h3>

              <div className="horario-stamp-block">
                <span>Lunes a Sábado</span>
                <strong className="num">8AM a 7:30PM</strong>
              </div>

              <div className="horario-stamp-block">
                <span>Domingos y Festivos</span>
                <strong className="num">8AM a 6PM</strong>
              </div>

              <p className="horario-stamp-address">{STORE_INFO.address} · Puente Largo</p>
            </div>
          </aside>
        </div>
      </section>

      {/* IN-STORE COFFEE & BEVERAGE MENU (TABBED & ORGANIZED) */}
      <section id="cafeteria" className="cafe-menu-band" aria-labelledby="cafe-menu-heading">
        <div className="container">
          <div className="cafe-menu-head">
            <div>
              <h2 id="cafe-menu-heading">Cafetería en tienda</h2>
              <p className="section-editorial">
                El complemento perfecto para tu croissant en Puente Largo
              </p>
            </div>
            <span className="cafe-menu-note">
              <Coffee size={16} aria-hidden="true" /> Carta disponible en nuestra sede física
            </span>
          </div>

          <div
            ref={cafeTabsRef}
            className="cafe-tabs"
            role="tablist"
            aria-label="Categorías de bebidas de la cafetería"
          >
            <button
              type="button"
              role="tab"
              aria-selected={cafeTab === 'cafe'}
              className={`filter-pill ${cafeTab === 'cafe' ? 'is-active' : ''}`}
              onClick={() => handleSelectCafeTab('cafe')}
            >
              Café
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cafeTab === 'specialty'}
              className={`filter-pill ${cafeTab === 'specialty' ? 'is-active' : ''}`}
              onClick={() => handleSelectCafeTab('specialty')}
            >
              Chai, Matcha y Cacao
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cafeTab === 'infusions'}
              className={`filter-pill ${cafeTab === 'infusions' ? 'is-active' : ''}`}
              onClick={() => handleSelectCafeTab('infusions')}
            >
              Infusiones y Aromáticas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cafeTab === 'refreshers'}
              className={`filter-pill ${cafeTab === 'refreshers' ? 'is-active' : ''}`}
              onClick={() => handleSelectCafeTab('refreshers')}
            >
              Frías y Refrescantes
            </button>
          </div>

          <div className="cafe-board" role="tabpanel">
            {cafeTab === 'cafe' && (
              <div className="cafe-split-grid">
                <div className="cafe-block">
                  <h3>Café caliente</h3>
                  <ul className="cafe-drink-list">
                    {CAFE_HOT_COFFEE.map((item) => (
                      <li key={item.name} className="cafe-drink-item">
                        <div className="cafe-drink-top">
                          <strong>{item.name}</strong>
                          <span className="cafe-drink-dots" aria-hidden="true" />
                          <span className="cafe-drink-price num">{item.price}</span>
                        </div>
                        <p>{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cafe-block">
                  <h3>Café frío</h3>
                  <ul className="cafe-drink-list">
                    {CAFE_COLD_COFFEE.map((item) => (
                      <li key={item.name} className="cafe-drink-item">
                        <div className="cafe-drink-top">
                          <strong>{item.name}</strong>
                          <span className="cafe-drink-dots" aria-hidden="true" />
                          <span className="cafe-drink-price num">{item.price}</span>
                        </div>
                        <p>{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {cafeTab === 'specialty' && (
              <div className="cafe-matrix-wrap">
                <div className="cafe-matrix-head" aria-hidden="true">
                  <span>Bebida</span>
                  <span>Caliente</span>
                  <span>Frío</span>
                </div>
                <ul className="cafe-matrix-list">
                  {CAFE_SPECIALTY_DUAL.map((item) => (
                    <li key={item.name} className="cafe-matrix-row">
                      <div className="cafe-matrix-info">
                        <strong>{item.name}</strong>
                        <p>{item.description}</p>
                      </div>
                      <span className="cafe-matrix-price num" data-label="Caliente">
                        {item.hotPrice}
                      </span>
                      <span className="cafe-matrix-price num" data-label="Frío">
                        {item.coldPrice ?? '—'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {cafeTab === 'infusions' && (
              <div className="cafe-infusions-panel">
                <div className="cafe-infusions-header">
                  <div>
                    <h3>Tés, infusiones y aromáticas</h3>
                    <p>Preparadas en prensa con flores, hojas y frutas naturales.</p>
                  </div>
                  <div className="cafe-price-seal num" aria-label={`Precio único ${CAFE_INFUSIONS_PRICE}`}>
                    <span>Precio único</span>
                    <strong>{CAFE_INFUSIONS_PRICE}</strong>
                  </div>
                </div>

                <div className="cafe-split-grid">
                  <div className="cafe-block">
                    <h4>Tés e infusiones</h4>
                    <ul className="cafe-drink-list">
                      {CAFE_INFUSIONS.map((item) => (
                        <li key={item.name} className="cafe-drink-item">
                          <strong>{item.name}</strong>
                          <p>{item.notes}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="cafe-block">
                    <h4>Aromáticas naturales</h4>
                    <ul className="cafe-drink-list">
                      {CAFE_AROMATICAS.map((item) => (
                        <li key={item.name} className="cafe-drink-item">
                          <strong>{item.name}</strong>
                          <p>{item.notes}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {cafeTab === 'refreshers' && (
              <div className="cafe-split-grid">
                <div className="cafe-block">
                  <h3>Frutos rojos</h3>
                  <ul className="cafe-drink-list">
                    {CAFE_REFRESHERS.map((item) => (
                      <li key={item.name} className="cafe-drink-item">
                        <div className="cafe-drink-top">
                          <strong>{item.name}</strong>
                          <span className="cafe-drink-dots" aria-hidden="true" />
                          <span className="cafe-drink-price num">{item.price}</span>
                        </div>
                        <p>{item.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cafe-slate-box">
                  <h3>Embotelladas y adiciones</h3>
                  <ul className="cafe-drink-list">
                    {CAFE_BOTTLED.map((item) => (
                      <li key={item.name} className="cafe-drink-item">
                        <div className="cafe-drink-top">
                          <strong>{item.name}</strong>
                          <span className="cafe-drink-dots" aria-hidden="true" />
                          <span className="cafe-drink-price num">{item.price}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="cafe-addons-bar">
              <span>Personaliza tu bebida:</span>
              <span className="num">Leche de almendras +$4.500</span>
              <span aria-hidden="true">·</span>
              <span className="num">Shot de espresso +$3.000</span>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL ORDERING STEPS + FAQS + CHANNELS */}
      <section className="page-band">
        <div className="container">
          <div className="editorial-steps-section">
            <h2>Cómo pedir en 4AM</h2>
            <ol className="editorial-steps-row">
              {ORDER_STEPS.map((step) => (
                <li key={step.number} className="editorial-step">
                  <span className="editorial-step-num num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="faq-social-grid">
            <div className="faq-column">
              <h2>Preguntas frecuentes</h2>
              <div className="faq-list">
                {FAQS.map((item) => (
                  <details key={item.question} className="faq-item">
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            <aside className="social-connect-card">
              <h3>Canales oficiales 4AM</h3>
              <p>
                Pide directo por WhatsApp a precio de catálogo, encuéntranos en Rappi o descubre
                los horneos de temporada en Instagram.
              </p>

              <div className="social-stats-row">
                <div>
                  <strong className="num">19.3K</strong>
                  <span>Seguidores IG</span>
                </div>
                <div>
                  <strong className="num social-rating">
                    {STORE_INFO.rappiRating}{' '}
                    <Star size={16} fill="currentColor" aria-hidden="true" />
                  </strong>
                  <span>{STORE_INFO.rappiReviews} reseñas Rappi</span>
                </div>
              </div>

              <div className="social-links-stack">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary social-wa-btn"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>
                    WhatsApp <span className="num">{DISPLAY_PHONE}</span>
                  </span>
                </a>
                <a
                  href={RAPPI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Pedir en Rappi
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Instagram {INSTAGRAM_HANDLE}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link to="/terminos" className="text-link">
                  Ver términos y condiciones →
                </Link>
                <Link to="/privacidad" className="text-link">
                  Política de tratamiento de datos →
                </Link>
              </div>

              <div className="social-card-footer">
                <span>¿Desayuno de oficina o evento?</span>
                <Link to="/cotizar" className="text-link">
                  Ir al cotizador corporativo →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
