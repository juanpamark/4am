import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, MessageCircle, Sparkles } from 'lucide-react';
import {
  DISPLAY_PHONE,
  EVENT_PRODUCT_LINES,
  EVENT_TIERS,
  EVENT_TYPES,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import {
  type EventQuoteDetails,
  formatWhatsAppQuoteMessage,
} from '../types/order';

const QUICK_QUANTITIES = [12, 24, 36, 50, 100];

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function countDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

export const BulkQuotePage: React.FC = () => {
  const [quote, setQuote] = useState<EventQuoteDetails>({
    name: '',
    phone: '',
    eventType: EVENT_TYPES[0],
    eventDate: '',
    pieceCount: 24,
    bananaBreadCount: 0,
    alfajorBoxCount: 0,
    selectionMode: 'surtido',
    selectedLines: ['Croissants Dulces', 'Croissants Salados'],
    address: '',
    notes: '',
  });
  const [pieceCountDraft, setPieceCountDraft] = useState<string>('');
  const [validationHint, setValidationHint] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const todayIso = getTodayIsoDate();

  const updateQuote = (patch: Partial<EventQuoteDetails>) => {
    setQuote((prev) => ({ ...prev, ...patch }));
    if (validationHint) setValidationHint(null);
  };

  const setPresetPieceCount = (count: number) => {
    updateQuote({ pieceCount: count });
    setPieceCountDraft('');
  };

  const handleTierClick = (defaultCount: number) => {
    updateQuote({ pieceCount: defaultCount });
    setPieceCountDraft(QUICK_QUANTITIES.includes(defaultCount) ? '' : String(defaultCount));
    if (window.innerWidth <= 900 && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePieceDraftChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 4);
    setPieceCountDraft(cleaned);
    const parsed = Number.parseInt(cleaned, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      updateQuote({ pieceCount: parsed });
    }
  };

  const handlePieceDraftBlur = () => {
    if (!pieceCountDraft.trim()) {
      setPieceCountDraft('');
      return;
    }
    const parsed = Number.parseInt(pieceCountDraft, 10);
    if (Number.isNaN(parsed)) {
      setPieceCountDraft('');
      return;
    }
    const clamped = Math.min(1000, Math.max(12, parsed));
    updateQuote({ pieceCount: clamped });
    setPieceCountDraft(QUICK_QUANTITIES.includes(clamped) ? '' : String(clamped));
  };

  const toggleLine = (line: string) => {
    setQuote((prev) => {
      const exists = prev.selectedLines.includes(line);
      const next = exists
        ? prev.selectedLines.filter((item) => item !== line)
        : [...prev.selectedLines, line];
      return { ...prev, selectedLines: next };
    });
  };

  const effectiveCount = Math.max(12, quote.pieceCount);
  const message = formatWhatsAppQuoteMessage({ ...quote, pieceCount: effectiveCount });
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const hasValidName = quote.name.trim().length >= 2;
  const hasValidPhone = countDigits(quote.phone) >= 7;
  const isReady = hasValidName && hasValidPhone && effectiveCount >= 12;

  const handleSendQuote = () => {
    if (!hasValidName) {
      setValidationHint('Ingresa tu nombre o empresa para enviar la cotización.');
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

    setValidationHint(null);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const extrasSummary: string[] = [];
  if (quote.bananaBreadCount > 0) {
    extrasSummary.push(
      `${quote.bananaBreadCount} Pan de Banano ${
        quote.bananaBreadCount === 1 ? 'Grande' : 'Grandes'
      }`
    );
  }
  if (quote.alfajorBoxCount > 0) {
    extrasSummary.push(
      `${quote.alfajorBoxCount} ${
        quote.alfajorBoxCount === 1 ? 'Caja Alfajores x 6' : 'Cajas Alfajores x 6'
      }`
    );
  }

  const selectionSummary =
    quote.selectionMode === 'surtido'
      ? 'Surtido curado por 4AM'
      : quote.selectedLines.length > 0
      ? quote.selectedLines.join(', ')
      : 'Por definir con asesoría';

  const isCustomQtyActive =
    pieceCountDraft.trim().length > 0 && !QUICK_QUANTITIES.includes(quote.pieceCount);

  return (
    <div className="inner-page">
      <section className="page-hero-band page-hero-compact-mobile">
        <div className="container page-hero-inner">
          <div>
            <h1>Eventos, desayunos corporativos y B2B</h1>
            <p className="section-editorial">Hojaldres recién horneados a la medida</p>
            <p className="page-hero-lead">
              Desayunos de oficina, brunch, regalos empresariales, mesas de pastelería o
              suministro de panadería en Bogotá. Cuéntanos fecha y cantidad estimada para
              cotizarte directo por WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="page-band">
        <div className="container">
          <div className="event-tiers-grid" aria-label="Formatos recomendados para eventos">
            {EVENT_TIERS.map((tier) => {
              const active = quote.pieceCount === tier.defaultCount;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleTierClick(tier.defaultCount)}
                  className={`event-tier-card ${active ? 'is-active' : ''}`}
                >
                  <div className="event-tier-top">
                    <Gift size={18} aria-hidden="true" />
                    <span className="num">{tier.quantityLabel}</span>
                  </div>
                  <h3>{tier.name}</h3>
                  <p>{tier.idealFor}</p>
                  <ul>
                    {tier.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <div className="quote-layout">
            <form
              id="cotizar-form"
              ref={formRef}
              className="quote-form-card"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuote();
              }}
            >
              <h2>Cuéntanos sobre tu evento</h2>
              <p className="quote-form-sub">
                Sin pagos anticipados en línea: enviamos tu solicitud directo al WhatsApp{' '}
                <strong className="num" style={{ whiteSpace: 'nowrap' }}>
                  {DISPLAY_PHONE}
                </strong>
                .
              </p>

              <div className="form-grid">
                <label className="form-field">
                  <span>Tipo de evento</span>
                  <select
                    value={quote.eventType}
                    onChange={(e) => updateQuote({ eventType: e.target.value })}
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Fecha tentativa</span>
                  <input
                    type="date"
                    min={todayIso}
                    value={quote.eventDate}
                    onChange={(e) => updateQuote({ eventDate: e.target.value })}
                  />
                </label>

                <div className="form-field form-field-full">
                  <span>Cantidad estimada de croissants / piezas (mín. 12)</span>
                  <div className="quick-qty-row">
                    {QUICK_QUANTITIES.map((num) => (
                      <button
                        key={num}
                        type="button"
                        aria-pressed={!isCustomQtyActive && quote.pieceCount === num}
                        className={`flavor-chip num ${
                          !isCustomQtyActive && quote.pieceCount === num ? 'is-active' : ''
                        }`}
                        onClick={() => setPresetPieceCount(num)}
                      >
                        {num} piezas
                      </button>
                    ))}
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label="Cantidad personalizada de piezas"
                      className={`custom-qty-input num ${
                        isCustomQtyActive ? 'is-custom-active' : ''
                      }`}
                      placeholder="Otra"
                      value={pieceCountDraft}
                      onChange={(e) => handlePieceDraftChange(e.target.value)}
                      onBlur={handlePieceDraftBlur}
                    />
                  </div>
                </div>

                <label className="form-field">
                  <span>Pan de Banano Grande adicional (opcional)</span>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    inputMode="numeric"
                    value={quote.bananaBreadCount}
                    onChange={(e) =>
                      updateQuote({
                        bananaBreadCount: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Cajas de Alfajores x 6 adicionales (opcional)</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    inputMode="numeric"
                    value={quote.alfajorBoxCount}
                    onChange={(e) =>
                      updateQuote({
                        alfajorBoxCount: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                  />
                </label>

                <div className="form-field form-field-full">
                  <span>Selección de productos</span>
                  <div className="flavor-mode-row">
                    <button
                      type="button"
                      className={`flavor-chip ${
                        quote.selectionMode === 'surtido' ? 'is-active' : ''
                      }`}
                      onClick={() => updateQuote({ selectionMode: 'surtido' })}
                    >
                      <Sparkles size={14} aria-hidden="true" /> Surtido recomendado 4AM
                    </button>
                    <button
                      type="button"
                      className={`flavor-chip ${
                        quote.selectionMode === 'personalizado' ? 'is-active' : ''
                      }`}
                      onClick={() => updateQuote({ selectionMode: 'personalizado' })}
                    >
                      Elegir líneas específicas
                    </button>
                  </div>

                  {quote.selectionMode === 'personalizado' && (
                    <div className="flavor-chip-grid quote-flavor-picker">
                      {EVENT_PRODUCT_LINES.map((line) => {
                        const selected = quote.selectedLines.includes(line);
                        return (
                          <button
                            key={line}
                            type="button"
                            aria-pressed={selected}
                            className={`flavor-chip ${selected ? 'is-active' : ''}`}
                            onClick={() => toggleLine(line)}
                          >
                            {line}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <label className="form-field">
                  <span>Tu nombre o empresa</span>
                  <input
                    ref={nameRef}
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Ej. Andrés Pardo / Estudio Norte"
                    value={quote.name}
                    onChange={(e) => updateQuote({ name: e.target.value })}
                  />
                </label>

                <label className="form-field">
                  <span>Celular de contacto</span>
                  <input
                    ref={phoneRef}
                    type="tel"
                    inputMode="tel"
                    required
                    minLength={7}
                    autoComplete="tel"
                    placeholder="Ej. 318 545 5487"
                    value={quote.phone}
                    onChange={(e) => updateQuote({ phone: e.target.value })}
                  />
                </label>

                <label className="form-field form-field-full">
                  <span>
                    Dirección de entrega <small className="field-optional">(opcional)</small>
                  </span>
                  <input
                    type="text"
                    autoComplete="street-address"
                    placeholder="Ej. Cra 11 # 93-40 o recoger en Puente Largo"
                    value={quote.address}
                    onChange={(e) => updateQuote({ address: e.target.value })}
                  />
                </label>

                <label className="form-field form-field-full">
                  <span>
                    Notas o requerimientos especiales{' '}
                    <small className="field-optional">(opcional)</small>
                  </span>
                  <input
                    type="text"
                    placeholder="Ej. Hora de entrega, empaque por cajas, Pan de Jamón de temporada..."
                    value={quote.notes}
                    onChange={(e) => updateQuote({ notes: e.target.value })}
                  />
                </label>
              </div>
            </form>

            <aside className="quote-summary-card">
              <h3>Resumen de tu solicitud</h3>
              <p className="quote-summary-hint">
                El equipo de 4AM revisa tu fecha y cantidad y te responde con disponibilidad y
                cotización por WhatsApp.
              </p>

              <dl className="quote-summary-list">
                <div>
                  <dt>Evento</dt>
                  <dd>{quote.eventType}</dd>
                </div>
                <div>
                  <dt>Fecha tentativa</dt>
                  <dd className="num">{quote.eventDate || 'Por definir'}</dd>
                </div>
                <div>
                  <dt>Cantidad</dt>
                  <dd className="num">{effectiveCount} piezas</dd>
                </div>
                <div>
                  <dt>Selección</dt>
                  <dd>{selectionSummary}</dd>
                </div>
                {extrasSummary.length > 0 && (
                  <div>
                    <dt>Adicionales</dt>
                    <dd>{extrasSummary.join(' · ')}</dd>
                  </div>
                )}
                <div>
                  <dt>Entrega</dt>
                  <dd>{quote.address.trim() || 'Por definir'}</dd>
                </div>
              </dl>

              {validationHint && (
                <p className="drawer-validation-msg" role="alert">
                  {validationHint}
                </p>
              )}

              <div className="quote-cta-stack">
                <button
                  type="button"
                  className={`btn btn-primary quote-submit-btn ${
                    !isReady ? 'is-pending-cta' : ''
                  }`}
                  onClick={handleSendQuote}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Cotizar por WhatsApp</span>
                </button>
              </div>

              <p className="drawer-legal-note">
                Al solicitar tu cotización aceptas nuestros{' '}
                <Link to="/terminos">Términos y Condiciones</Link> y la{' '}
                <Link to="/privacidad">Política de Datos</Link>.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
