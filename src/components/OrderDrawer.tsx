import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  BOGOTA_LOCALIDADES,
  DISPLAY_PHONE,
  formatCOP,
  getProductById,
  STORE_INFO,
  suggestLocalidadFromBarrio,
  UNKNOWN_LOCALIDAD,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { useStore } from '../context/store';
import { formatWhatsAppOrderMessage } from '../types/order';

function countDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

const QUICK_SUGGESTION_IDS = [
  'croissant-de-almendras',
  'croissant-de-pistacho',
  'crookie',
];

export const OrderDrawer: React.FC = () => {
  const {
    cart,
    customer,
    drawerOpen,
    subtotal,
    closeDrawer,
    updateCustomer,
    updateCartQty,
    removeCartItem,
    quickAddProductById,
  } = useStore();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const addressRef = useRef<HTMLInputElement | null>(null);

  const [validationHint, setValidationHint] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const isPickup = customer.deliveryMode === 'recoger';
  const whatsappMessage = formatWhatsAppOrderMessage(cart, customer);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const hasValidName = customer.name.trim().length >= 2;
  const hasValidPhone = countDigits(customer.phone) >= 7;
  const hasValidAddress = isPickup || customer.address.trim().length >= 4;

  const isFormReady =
    cart.length > 0 && hasValidName && hasValidPhone && hasValidAddress;

  const handleFieldChange = (patch: Partial<typeof customer>) => {
    updateCustomer(patch);
    if (validationHint) setValidationHint(null);
  };

  const handleSendOrder = () => {
    if (!hasValidName) {
      setValidationHint('Ingresa tu nombre para continuar con el pedido.');
      nameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      nameRef.current?.focus();
      return;
    }

    if (!hasValidPhone) {
      setValidationHint('Ingresa un número de celular válido (mínimo 7 dígitos).');
      phoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      phoneRef.current?.focus();
      return;
    }

    if (!hasValidAddress) {
      setValidationHint('Ingresa tu dirección exacta de entrega en Bogotá.');
      addressRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      addressRef.current?.focus();
      return;
    }

    setValidationHint(null);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const suggestedLocalidad =
    !isPickup && customer.localidad === UNKNOWN_LOCALIDAD
      ? suggestLocalidadFromBarrio(customer.barrio)
      : null;

  const quickSuggestions = QUICK_SUGGESTION_IDS.map((id) => getProductById(id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <dialog
      ref={dialogRef}
      className="cart-dialog"
      aria-labelledby="cart-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        closeDrawer();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          closeDrawer();
        }
      }}
    >
      <div className="cart-sheet">
        <div className="drawer-header">
          <div>
            <h2 id="cart-dialog-title">Tu bolsa de pedido</h2>
            <p className="drawer-subtitle">
              Domicilio en Bogotá o tienda Puente Largo ·{' '}
              <span className="num" style={{ whiteSpace: 'nowrap' }}>
                {DISPLAY_PHONE}
              </span>
            </p>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={closeDrawer}
            aria-label="Cerrar bolsa de pedido"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={36} strokeWidth={1.6} aria-hidden="true" />
              <h3>Tu bolsa está vacía</h3>
              <p>
                Arma tu pedido con nuestros croissants dulces, salados, Millessant, galletas o
                pan de banano y envíalo directo por WhatsApp.
              </p>
              <div className="drawer-suggestions">
                <span>Los más pedidos de la mañana:</span>
                <div className="drawer-suggestion-list">
                  {quickSuggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="btn btn-outline-sm"
                      onClick={() => quickAddProductById(item.id)}
                    >
                      <Plus size={14} aria-hidden="true" /> {item.name} ({formatCOP(item.price)})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              <ul className="drawer-items">
                {cart.map((item) => (
                  <li key={item.key} className="drawer-item">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="drawer-item-thumb"
                      width={52}
                      height={52}
                    />
                    <div className="drawer-item-info">
                      <strong>{item.name}</strong>
                      <span className="drawer-item-price num">
                        {formatCOP(item.unitPrice * item.quantity)}
                      </span>
                    </div>

                    <div className="drawer-item-controls">
                      <div className="stepper">
                        <button
                          type="button"
                          aria-label={`Disminuir ${item.name}`}
                          onClick={() => updateCartQty(item.key, -1)}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="num">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Aumentar ${item.name}`}
                          onClick={() => updateCartQty(item.key, 1)}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="icon-remove"
                        aria-label={`Eliminar ${item.name}`}
                        onClick={() => removeCartItem(item.key)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="drawer-form-section">
                <h3>¿Cómo recibes tu pedido?</h3>

                <div
                  className="delivery-mode-toggle"
                  role="radiogroup"
                  aria-label="Modalidad de entrega"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={!isPickup}
                    className={`mode-option ${!isPickup ? 'is-active' : ''}`}
                    onClick={() => handleFieldChange({ deliveryMode: 'domicilio' })}
                  >
                    <Truck size={16} aria-hidden="true" />
                    <span>Domicilio Bogotá</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isPickup}
                    className={`mode-option ${isPickup ? 'is-active' : ''}`}
                    onClick={() => handleFieldChange({ deliveryMode: 'recoger' })}
                  >
                    <Store size={16} aria-hidden="true" />
                    <span>Recoger en tienda</span>
                  </button>
                </div>

                {isPickup && (
                  <div className="pickup-info-strip">
                    <MapPin size={16} aria-hidden="true" />
                    <div>
                      <strong>{STORE_INFO.address}</strong>
                      <span>
                        {STORE_INFO.neighborhood} · Lun–Sáb {STORE_INFO.weekdayHours}
                      </span>
                    </div>
                  </div>
                )}

                <div className="form-grid">
                  <label className="form-field">
                    <span>Nombre</span>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Ej. Camila Rojas"
                      value={customer.name}
                      onChange={(e) => handleFieldChange({ name: e.target.value })}
                    />
                  </label>

                  <label className="form-field">
                    <span>Número de celular</span>
                    <input
                      ref={phoneRef}
                      type="tel"
                      inputMode="tel"
                      required
                      minLength={7}
                      autoComplete="tel"
                      placeholder="Ej. 318 545 5487"
                      value={customer.phone}
                      onChange={(e) => handleFieldChange({ phone: e.target.value })}
                    />
                  </label>

                  {!isPickup ? (
                    <>
                      <label className="form-field">
                        <span>Localidad</span>
                        <select
                          value={customer.localidad}
                          onChange={(e) => handleFieldChange({ localidad: e.target.value })}
                        >
                          <option value={UNKNOWN_LOCALIDAD}>{UNKNOWN_LOCALIDAD}</option>
                          {BOGOTA_LOCALIDADES.map((loc) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="form-field">
                        <span>
                          Barrio <small className="field-optional">(opcional)</small>
                        </span>
                        <input
                          type="text"
                          placeholder="Ej. Pasadena, Niza..."
                          value={customer.barrio}
                          onChange={(e) => handleFieldChange({ barrio: e.target.value })}
                        />
                      </label>

                      {suggestedLocalidad && (
                        <div className="form-field form-field-full">
                          <button
                            type="button"
                            className="localidad-suggest-chip"
                            onClick={() => handleFieldChange({ localidad: suggestedLocalidad })}
                          >
                            ¿Tu localidad es <strong>{suggestedLocalidad}</strong>? Tocar para
                            elegir
                          </button>
                        </div>
                      )}

                      <label className="form-field form-field-full">
                        <span>Dirección exacta</span>
                        <input
                          ref={addressRef}
                          type="text"
                          required
                          minLength={4}
                          autoComplete="street-address"
                          placeholder="Ej. Cra 54 # 103B-50 Apto 301"
                          value={customer.address}
                          onChange={(e) => handleFieldChange({ address: e.target.value })}
                        />
                      </label>
                    </>
                  ) : (
                    <label className="form-field form-field-full">
                      <span>
                        Hora estimada de recogida{' '}
                        <small className="field-optional">(opcional)</small>
                      </span>
                      <input
                        type="text"
                        placeholder="Ej. Hoy a las 10:30 a. m."
                        value={customer.pickupTime}
                        onChange={(e) => handleFieldChange({ pickupTime: e.target.value })}
                      />
                    </label>
                  )}

                  <label className="form-field form-field-full">
                    <span>
                      Notas de entrega <small className="field-optional">(opcional)</small>
                    </span>
                    <input
                      type="text"
                      placeholder="Ej. Sin azúcar pulverizada, dejar en portería, nota de regalo..."
                      value={customer.notes}
                      onChange={(e) => handleFieldChange({ notes: e.target.value })}
                    />
                  </label>
                </div>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-totals">
              <div>
                <span>Subtotal productos</span>
                <strong className="num">{formatCOP(subtotal)}</strong>
              </div>
              <div className="drawer-total-shipping">
                <span>{isPickup ? 'Recoger en tienda' : 'Domicilio en Bogotá'}</span>
                <span>{isPickup ? 'Sin costo (Puente Largo)' : 'Por confirmar según barrio'}</span>
              </div>
            </div>

            {validationHint && (
              <p className="drawer-validation-msg" role="alert">
                {validationHint}
              </p>
            )}

            <button
              type="button"
              className={`btn btn-primary drawer-send-btn ${!isFormReady ? 'is-pending-cta' : ''}`}
              onClick={handleSendOrder}
            >
              <MessageCircle size={18} aria-hidden="true" />
              Enviar pedido por WhatsApp
            </button>

            <p className="drawer-legal-note">
              Al enviar tu pedido aceptas nuestros{' '}
              <Link to="/terminos" onClick={closeDrawer}>
                Términos y Condiciones
              </Link>{' '}
              y la{' '}
              <Link to="/privacidad" onClick={closeDrawer}>
                Política de Datos
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
};
