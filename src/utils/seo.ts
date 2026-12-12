import { CATEGORY_LABELS, formatCOP, getProductBySlug } from '../data/catalog';

const DEFAULT_TITLE =
  '4AM Croissanterie Bogotá — La primera Croissanterie artesanal desde 2018';
const DEFAULT_DESCRIPTION =
  '4AM Croissanterie en Bogotá (Puente Largo): croissants artesanales dulces y salados, Millessant, Crookie, galletas, alfajores y pan de banano.';

function setMetaDescription(content: string) {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = 'description';
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function applyRouteSeo(pathname: string): void {
  if (pathname === '/') {
    document.title = DEFAULT_TITLE;
    setMetaDescription(DEFAULT_DESCRIPTION);
    return;
  }

  if (pathname.startsWith('/producto/')) {
    const slug = pathname.replace('/producto/', '').split('/')[0] ?? '';
    const product = getProductBySlug(slug);
    if (product) {
      document.title = `${product.name} (${formatCOP(product.price)}) — 4AM Croissanterie`;
      setMetaDescription(
        `${product.name} (${CATEGORY_LABELS[product.category]}): ${product.shortDescription} Pide en 4AM Croissanterie Bogotá por WhatsApp o recoge en Puente Largo.`
      );
      return;
    }
  }

  if (pathname === '/tienda') {
    document.title = 'Tienda, Historia y Cafetería — 4AM Croissanterie Bogotá';
    setMetaDescription(
      'Visítanos en Transversal 54 # 103B - 50 (Puente Largo, Bogotá). Conoce la historia de Carolina Almonacid, nuestros horarios, carta de cafetería y domicilios.'
    );
    return;
  }

  if (pathname === '/cotizar') {
    document.title = 'Eventos, Desayunos Corporativos y B2B — 4AM Croissanterie';
    setMetaDescription(
      'Cotiza croissants artesanales, brunch corporativos, mesas de pastelería y pedidos grandes en Bogotá directo por WhatsApp con 4AM Croissanterie.'
    );
    return;
  }

  if (pathname === '/terminos') {
    document.title = 'Términos y Condiciones — 4AM Croissanterie';
    setMetaDescription(
      'Términos, condiciones de compra, domicilios, recogida en tienda y PQRS de 4AM Croissanterie en Bogotá.'
    );
    return;
  }

  if (pathname === '/privacidad') {
    document.title = 'Política de Tratamiento de Datos — 4AM Croissanterie';
    setMetaDescription(
      'Política de privacidad y tratamiento de datos personales (Ley 1581 de 2012) de 4AM Croissanterie en Colombia.'
    );
    return;
  }

  document.title = DEFAULT_TITLE;
  setMetaDescription(DEFAULT_DESCRIPTION);
}
