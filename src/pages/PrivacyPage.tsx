import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DISPLAY_PHONE, STORE_INFO, WHATSAPP_NUMBER } from '../data/catalog';
import {
  LAST_LEGAL_UPDATE,
  LEGAL_BRAND_NAME,
  LEGAL_CITY,
  LEGAL_PROVIDER_NAME,
} from '../data/legal';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="inner-page legal-page">
      <section className="page-hero-band">
        <div className="container">
          <Link to="/" className="back-link legal-back">
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al inicio
          </Link>
          <h1>Política de Tratamiento de Datos Personales</h1>
          <p className="page-hero-lead">
            En cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013 de la República de
            Colombia. Última actualización: {LAST_LEGAL_UPDATE}.
          </p>
        </div>
      </section>

      <section className="page-band">
        <div className="container legal-content">
          <article className="legal-section">
            <h2>1. Responsable del tratamiento</h2>
            <p>
              <strong>{LEGAL_BRAND_NAME}</strong> ({LEGAL_PROVIDER_NAME}), con sede en{' '}
              {STORE_INFO.address}, {LEGAL_CITY}, es responsable del tratamiento de los datos
              personales suministrados voluntariamente al gestionar pedidos, recogidas en tienda o
              cotizaciones de eventos.
            </p>
          </article>

          <article className="legal-section">
            <h2>2. Datos recolectados y almacenamiento local</h2>
            <p>
              Esta aplicación guarda temporalmente tu carrito y tus datos de entrega (nombre,
              teléfono, dirección, localidad, barrio y notas) únicamente en el almacenamiento local
              (<code>localStorage</code>) de tu navegador para agilizar tu experiencia. Al pulsar
              el botón de WhatsApp, esa información se transfiere directamente en un mensaje hacia
              la línea oficial {DISPLAY_PHONE}.
            </p>
          </article>

          <article className="legal-section">
            <h2>3. Finalidad del tratamiento</h2>
            <p>
              Los datos compartidos se utilizan exclusivamente para: (i) confirmar y preparar tu
              pedido de panadería o pastelería, (ii) coordinar la entrega a domicilio o la
              recogida en tienda, (iii) atender solicitudes de cotización corporativa o PQRS y
              (iv) cumplir obligaciones legales o de facturación aplicables.
            </p>
          </article>

          <article className="legal-section">
            <h2>4. Derechos del titular (Habeas Data)</h2>
            <p>
              Como titular de los datos puedes conocer, actualizar, rectificar o solicitar la
              supresión de tu información, así como revocar la autorización otorgada, escribiendo
              a nuestra línea de{' '}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                WhatsApp {DISPLAY_PHONE}
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};
