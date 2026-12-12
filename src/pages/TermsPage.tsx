import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { DISPLAY_PHONE, STORE_INFO, WHATSAPP_NUMBER } from '../data/catalog';
import {
  DELIVERY_ISSUE_WINDOW_HOURS,
  LAST_LEGAL_UPDATE,
  LEGAL_BRAND_NAME,
  LEGAL_CITY,
  LEGAL_PROVIDER_NAME,
  SIC_URL,
} from '../data/legal';

export const TermsPage: React.FC = () => {
  return (
    <div className="inner-page legal-page">
      <section className="page-hero-band">
        <div className="container">
          <Link to="/" className="back-link legal-back">
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al inicio
          </Link>
          <h1>Términos y Condiciones</h1>
          <p className="page-hero-lead">
            Condiciones de compra, recogida en tienda, domicilios y atención al consumidor de{' '}
            {LEGAL_BRAND_NAME} ({LEGAL_PROVIDER_NAME}) en {LEGAL_CITY}. Última actualización:{' '}
            {LAST_LEGAL_UPDATE}.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="container legal-content">
          <article className="legal-section">
            <h2>1. Identificación y operación</h2>
            <p>
              <strong>{LEGAL_BRAND_NAME}</strong>, operada por{' '}
              <strong>{LEGAL_PROVIDER_NAME}</strong>, elabora y comercializa productos artesanales
              de panadería, croissanterie y pastelería en su sede física ubicada en{' '}
              <strong>
                {STORE_INFO.address} ({STORE_INFO.neighborhood})
              </strong>
              , así como mediante pedidos gestionados vía WhatsApp oficial ({DISPLAY_PHONE}) y
              plataformas aliadas.
            </p>
          </article>

          <article className="legal-section">
            <h2>2. Precios, disponibilidad y pagos</h2>
            <p>
              Todos los precios publicados en este sitio están expresados en pesos colombianos
              (COP) e incluyen los impuestos aplicables. La disponibilidad diaria depende del
              horneo artesanal de cada jornada. Este sitio no procesa pagos con tarjeta en línea:
              la confirmación final del pedido, disponibilidad, valor del domicilio y medio de
              pago se acuerdan directamente en el chat de WhatsApp de {LEGAL_BRAND_NAME}.
            </p>
          </article>

          <article className="legal-section">
            <h2>3. Domicilios y recogida en tienda</h2>
            <p>
              El cliente puede optar por recoger su pedido en {STORE_INFO.address} dentro del
              horario de atención ({STORE_INFO.weekdayHours} de lunes a sábado;{' '}
              {STORE_INFO.weekendHours} domingos y festivos) o solicitar envío a domicilio en
              Bogotá, cuyo costo depende de la dirección de entrega y es informado antes de
              confirmar el despacho.
            </p>
          </article>

          <article className="legal-section">
            <h2>4. Naturaleza perecedera y derecho de retracto (Ley 1480 de 2011)</h2>
            <p>
              Por tratarse de alimentos perecederos de panadería y pastelería artesanal preparados
              diariamente, conforme al numeral 4 del artículo 47 de la Ley 1480 de 2011 (Estatuto
              del Consumidor), no aplica el derecho de retracto una vez preparado o despachado el
              pedido. Si recibes un producto incompleto, equivocado o en mal estado, contáctanos
              dentro de las <strong>{DELIVERY_ISSUE_WINDOW_HOURS} horas</strong> siguientes a la
              entrega adjuntando evidencia fotográfica para brindarte reposición o solución.
            </p>
          </article>

          <article className="legal-section" id="pqrs">
            <h2>5. Peticiones, Quejas, Reclamos y Sugerencias (PQRS)</h2>
            <p>
              Puedes radicar cualquier PQRS directamente a través de nuestra línea de atención por{' '}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                WhatsApp {DISPLAY_PHONE}
              </a>{' '}
              o de manera presencial en nuestra tienda de Puente Largo.
            </p>
            <p>
              En cumplimiento del artículo 50 de la Ley 1480 de 2011, ponemos a disposición el
              enlace oficial de la{' '}
              <a
                href={SIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Superintendencia de Industria y Comercio (SIC){' '}
                <ExternalLink size={13} aria-hidden="true" style={{ display: 'inline' }} />
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};
