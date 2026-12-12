import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Coffee,
  ExternalLink,
  Flame,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import {
  CAFE_MENU,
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

export const StorePage: React.FC = () => {
  const { openDrawer } = useStore();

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
            <ShoppingBag size={18} aria-hidden="true" />
            Abrir mi bolsa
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

      {/* IN-STORE COFFEE & BEVERAGE MENU */}
      <section className="cafe-menu-band" aria-labelledby="cafe-menu-heading">
        <div className="container">
          <div className="cafe-menu-head">
            <div>
              <h2 id="cafe-menu-heading">Cafetería en tienda</h2>
              <p className="section-editorial">
                El complemento perfecto para tu croissant en Puente Largo
              </p>
            </div>
            <span className="cafe-menu-note">
              <Coffee size={16} aria-hidden="true" /> Disponible en nuestra sede física
            </span>
          </div>

          <div className="cafe-columns">
            {CAFE_MENU.map((group) => (
              <div key={group.id} className="cafe-column">
                <h3>{group.title}</h3>
                <ul className="cafe-list">
                  {group.items.map((item) => (
                    <li key={item.name} className="cafe-list-row">
                      <div className="cafe-item-name">
                        <span>{item.name}</span>
                        {item.note && <small>{item.note}</small>}
                      </div>
                      <span className="cafe-item-dots" aria-hidden="true" />
                      <strong className="cafe-item-price num">{item.price}</strong>
                    </li>
                  ))}
                </ul>
                {group.footnote && <p className="cafe-group-footnote">{group.footnote}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERY STEPS + FAQS + CHANNELS */}
      <section className="page-band">
        <div className="container">
          <div className="delivery-steps-grid">
            <div className="info-card">
              <ShoppingBag size={22} aria-hidden="true" />
              <h3>1. Arma tu bolsa</h3>
              <p>
                Elige entre las 30 referencias del catálogo directo: croissants dulces, salados,
                Millessant, Crookie, galletas o pan de banano.
              </p>
            </div>

            <div className="info-card">
              <Truck size={22} aria-hidden="true" />
              <h3>2. Domicilio o tienda</h3>
              <p>
                Selecciona envío a domicilio en Bogotá o pasar a recoger directamente en nuestra
                croissanterie de Puente Largo.
              </p>
            </div>

            <div className="info-card">
              <Clock size={22} aria-hidden="true" />
              <h3>3. Confirmación ágil</h3>
              <p>
                Enviamos tu resumen listo por WhatsApp al{' '}
                <span className="num">{DISPLAY_PHONE}</span> para confirmar disponibilidad y valor
                del envío.
              </p>
            </div>

            <div className="info-card">
              <Flame size={22} aria-hidden="true" />
              <h3>4. Punto crujiente</h3>
              <p>
                Si quieres revivir un croissant clásico o salado en casa, dale 3 minutos en horno
                o airfryer a 160 °C.
              </p>
            </div>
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
