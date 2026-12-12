import { formatCOP, STORE_INFO } from '../data/catalog';

export type DeliveryMode = 'domicilio' | 'recoger';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface CustomerDetails {
  deliveryMode: DeliveryMode;
  name: string;
  phone: string;
  address: string;
  pickupTime: string;
  notes: string;
}

export interface EventQuoteDetails {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  pieceCount: number;
  bananaBreadCount: number;
  alfajorBoxCount: number;
  selectionMode: 'surtido' | 'personalizado';
  selectedLines: string[];
  address: string;
  notes: string;
}

export function getCartSubtotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function getTotalUnits(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatWhatsAppOrderMessage(
  cart: CartItem[],
  customer: CustomerDetails
): string {
  const lines: string[] = [
    'Hola 4AM Croissanterie, me gustaría hacer el siguiente pedido:',
    '',
    '*Resumen del pedido:*',
  ];

  for (const item of cart) {
    lines.push(
      `• ${item.quantity}x ${item.name} — ${formatCOP(item.unitPrice * item.quantity)}`
    );
  }

  lines.push('');
  lines.push(`*Subtotal productos:* ${formatCOP(getCartSubtotal(cart))}`);
  lines.push('');

  if (customer.deliveryMode === 'recoger') {
    lines.push('*Modalidad:* Recoger en tienda');
    lines.push(`*Punto:* ${STORE_INFO.address} (${STORE_INFO.neighborhood})`);
    lines.push(`*Nombre:* ${customer.name.trim() || 'Por confirmar'}`);
    lines.push(`*Celular:* ${customer.phone.trim() || 'Por confirmar'}`);
    if (customer.pickupTime.trim()) {
      lines.push(`*Hora estimada de recogida:* ${customer.pickupTime.trim()}`);
    }
  } else {
    lines.push('*Modalidad:* Domicilio en Bogotá');
    lines.push(`*Nombre:* ${customer.name.trim() || 'Por confirmar'}`);
    lines.push(`*Celular:* ${customer.phone.trim() || 'Por confirmar'}`);
    lines.push(`*Ubicación:* ${customer.address.trim() || 'Por confirmar'}`);
    lines.push('_Quedo atento(a) al valor del domicilio y confirmación de disponibilidad._');
  }

  if (customer.notes.trim()) {
    lines.push(`*Notas:* ${customer.notes.trim()}`);
  }

  return lines.join('\n');
}

export function formatWhatsAppQuoteMessage(quote: EventQuoteDetails): string {
  const lines: string[] = [
    'Hola 4AM Croissanterie, quiero solicitar una cotización para evento / pedido grande:',
    '',
    `*Tipo de evento:* ${quote.eventType}`,
    `*Fecha tentativa:* ${quote.eventDate || 'Por definir'}`,
    `*Cantidad estimada:* ${quote.pieceCount} piezas (croissants / pastelería)`,
  ];

  if (quote.selectionMode === 'surtido') {
    lines.push('*Selección:* Surtido recomendado por 4AM');
  } else if (quote.selectedLines.length > 0) {
    lines.push(`*Líneas de interés:* ${quote.selectedLines.join(', ')}`);
  }

  if (quote.bananaBreadCount > 0) {
    lines.push(`*Pan de Banano Grande adicional:* ${quote.bananaBreadCount}`);
  }
  if (quote.alfajorBoxCount > 0) {
    lines.push(`*Cajas de Alfajores x 6 adicionales:* ${quote.alfajorBoxCount}`);
  }

  lines.push('');
  lines.push('*Datos de contacto:*');
  lines.push(`• Nombre / Empresa: ${quote.name.trim() || 'Por confirmar'}`);
  lines.push(`• Celular: ${quote.phone.trim() || 'Por confirmar'}`);
  lines.push(`• Ubicación de entrega: ${quote.address.trim() || 'Por definir'}`);

  if (quote.notes.trim()) {
    lines.push(`• Notas: ${quote.notes.trim()}`);
  }

  return lines.join('\n');
}
