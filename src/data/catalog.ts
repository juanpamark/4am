export type ProductCategory =
  | 'croissant-dulce'
  | 'croissant-salado'
  | 'pasteleria'
  | 'galletas'
  | 'pan-banano';

export interface ProductSpecs {
  base: string;
  filling: string;
  texture: string;
  servingTip: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  image: string;
  tag?: string;
  shortDescription: string;
  description: string;
  details: ProductSpecs;
  relatedSlugs: string[];
}

export interface CafeDrinkItem {
  name: string;
  description: string;
  price: string;
}

export interface CafeDualTempItem {
  name: string;
  description: string;
  hotPrice: string;
  coldPrice?: string;
}

export interface CafeInfusionItem {
  name: string;
  notes: string;
}

export interface EventTier {
  id: string;
  name: string;
  quantityLabel: string;
  defaultCount: number;
  idealFor: string;
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '573185455487';
export const DISPLAY_PHONE = '+57 318 545 5487';
export const INSTAGRAM_HANDLE = '@4am.croissanterie';
export const INSTAGRAM_URL = 'https://www.instagram.com/4am.croissanterie/';
export const RAPPI_URL =
  'https://www.rappi.com.co/restaurantes/900418824-4am-croissanterie';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Transversal+54+103B-50+Bogota+Colombia';

export const STORE_INFO = {
  address: 'Transversal 54 # 103B - 50',
  neighborhood: 'Puente Largo / Pasadena, Bogotá',
  weekdayHours: '8:00 a. m. a 7:30 p. m.',
  weekendHours: '8:00 a. m. a 6:00 p. m.',
  foundedYear: '2018',
  rappiRating: '4.9',
  rappiReviews: '578',
} as const;

export const CATEGORY_ORDER: ProductCategory[] = [
  'croissant-dulce',
  'croissant-salado',
  'pasteleria',
  'galletas',
  'pan-banano',
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  'croissant-dulce': 'Croissants Dulces',
  'croissant-salado': 'Croissants Salados',
  pasteleria: 'Pastelería 4AM',
  galletas: 'Galletas y Alfajores',
  'pan-banano': 'Pan de Banano',
};

export const CATEGORY_DESCRIPTIONS: Record<ProductCategory, string> = {
  'croissant-dulce': 'Masa laminada con mantequilla real, rellenos artesanales y formatos mini.',
  'croissant-salado': 'Opciones horneadas con quesos colombianos, pesto, jamón serrano y brunch.',
  pasteleria: 'Creaciones insignia de la casa en masa de croissant caramelizada y hojaldre.',
  galletas: 'Horneadas a diario para la tarde y cajas de alfajores listas para regalar.',
  'pan-banano': 'Moldes grandes enteros de banano maduro para compartir entre 8 y 10 porciones.',
};

export function formatCOP(amount: number): string {
  return `$${amount.toLocaleString('es-CO')}`;
}

export const ALL_CATALOG_PRODUCTS: Product[] = [
  // ── CROISSANTS DULCES (10) ──
  {
    id: 'croissant-de-almendras',
    slug: 'croissant-de-almendras',
    name: 'Croissant de Almendras',
    subtitle: 'Clásico de la casa',
    category: 'croissant-dulce',
    price: 13500,
    image: '/images/products/croissant-de-almendras.jpg',
    tag: 'Favorito',
    shortDescription:
      'Relleno y cubierto con crema artesanal de almendras y almendras fileteadas tostadas.',
    description:
      'Nuestro tradicional croissant de mantequilla, relleno y cubierto con crema de almendras horneada y coronado con almendras fileteadas y tostadas. Crujiente por fuera, jugoso y aromático en el centro.',
    details: {
      base: 'Masa laminada francesa con mantequilla real',
      filling: 'Crema de almendras artesanal y almendras fileteadas tostadas',
      texture: 'Corteza caramelizada crujiente e interior húmedo',
      servingTip:
        'Para realzar el aroma a almendra tostada, caliéntalo 3 minutos en horno o airfryer a 160 °C antes de servir con cappuccino o americano.',
    },
    relatedSlugs: [
      'croissant-almendra-y-mora',
      'croissant-de-chocoalmendras',
      'croissant-plain',
    ],
  },
  {
    id: 'croissant-de-pistacho',
    slug: 'croissant-de-pistacho',
    name: 'Croissant de Pistacho',
    subtitle: 'Crema ligera de pistacho',
    category: 'croissant-dulce',
    price: 15500,
    image: '/images/products/croissant-de-pistacho.jpg',
    tag: 'Más pedido',
    shortDescription:
      'Relleno de crema ligera de pistacho, glaseado artesanal y trozos crocantes de pistacho.',
    description:
      'Nuestro tradicional croissant de mantequilla relleno de una crema ligera y sedosa de pistacho, terminado con glaseado de pistacho y trozos crocantes que equilibran cada bocado.',
    details: {
      base: 'Croissant tradicional alveolado de mantequilla',
      filling: 'Crema ligera de pistacho, glaseado y pistacho crocante',
      texture: 'Hojaldre dorado crujiente con centro cremoso suave',
      servingTip:
        'Disfrútalo a temperatura ambiente para mantener intacta la sedosidad de su crema de pistacho. Va perfecto con un matcha latte o espresso.',
    },
    relatedSlugs: [
      'millessant-de-pistacho',
      'rollo-pistacho-mora',
      'galleta-de-pistacho',
    ],
  },
  {
    id: 'croissant-de-nutella',
    slug: 'croissant-de-nutella',
    name: 'Croissant de Nutella',
    subtitle: 'Avellanas y praliné crocante',
    category: 'croissant-dulce',
    price: 15500,
    image: '/images/products/croissant-de-nutella.jpg',
    shortDescription:
      'Relleno y cubierto con crema de avellanas Nutella® y un toque de praliné crocante.',
    description:
      'Nuestro tradicional croissant hojaldrado relleno generosamente con crema de avellanas y cubierto con praliné crocante. Pensado para quienes buscan un bocado intenso de cacao y avellana sobre mantequilla francesa.',
    details: {
      base: 'Masa laminada artesanal con fermentación lenta',
      filling: 'Crema de avellanas Nutella® y praliné crocante',
      texture: 'Capas livianas crujientes con centro untuoso',
      servingTip:
        'Un golpe suave de 2 a 3 minutos en horno tibio vuelve el relleno aún más fundente sin perder el crujido de las capas exteriores.',
    },
    relatedSlugs: [
      'crookie',
      'croissant-de-chocoalmendras',
      'croissant-crema-de-galleta',
    ],
  },
  {
    id: 'croissant-plain',
    slug: 'croissant-plain',
    name: 'Croissant Plain',
    subtitle: 'El origen de 4AM',
    category: 'croissant-dulce',
    price: 6000,
    image: '/images/products/croissant-plain.jpg',
    shortDescription:
      'Croissant tradicional de mantequilla real, laminado a mano con fermentación lenta.',
    description:
      'El corazón de 4AM Croissanterie desde 2018. Laminado cada madrugada con mantequilla real y fermentación controlada para lograr una corteza dorada que cruje al romperse y un interior suave y alveolado.',
    details: {
      base: 'Masa de croissant francesa con fermentación en frío',
      filling: 'Sin relleno — mantequilla real como protagonista',
      texture: 'Corteza fina y sonora, miga elástica en panal de abeja',
      servingTip:
        'Caliéntalo 3 minutos en horno o airfryer a 160 °C para devolverle la textura recién salida del horno. Ideal con prensa francesa o mermelada.',
    },
    relatedSlugs: [
      'croissant-de-almendras',
      'croissant-crema-de-vainilla',
      'croissant-queso-paipa',
    ],
  },
  {
    id: 'croissant-de-chocoalmendras',
    slug: 'croissant-de-chocoalmendras',
    name: 'Croissant de Choco Almendras',
    subtitle: 'Almendra y ganache semiamargo',
    category: 'croissant-dulce',
    price: 15500,
    image: '/images/products/croissant-de-chocoalmendras.jpg',
    shortDescription:
      'Crema de almendras y ganache de chocolate semiamargo cubiertos con almendras tostadas.',
    description:
      'Nuestro tradicional croissant relleno de crema de almendras y ganache de chocolate semiamargo, terminado con una capa extra de crema de almendras y almendras tostadas por encima.',
    details: {
      base: 'Croissant de mantequilla de doble horneo',
      filling: 'Crema de almendras y ganache de chocolate semiamargo',
      texture: 'Exterior tostado y denso en almendra, interior chocolatoso',
      servingTip:
        'Tibio durante 3 minutos en airfryer a 160 °C el ganache semiamargo se funde ligeramente. Acompáñalo con un latte o espresso doble.',
    },
    relatedSlugs: [
      'croissant-de-almendras',
      'croissant-de-nutella',
      'croissant-mini-pecanas',
    ],
  },
  {
    id: 'croissant-almendra-y-mora',
    slug: 'croissant-almendra-y-mora',
    name: 'Croissant de Almendra y Mora',
    subtitle: 'Contraste frutal y tostado',
    category: 'croissant-dulce',
    price: 14500,
    image: '/images/products/croissant-almendra-y-mora.jpg',
    shortDescription:
      'Relleno de crema de almendras y mora fresca con almendras fileteadas y azúcar pulverizada.',
    description:
      'Combina la riqueza de nuestra crema artesanal de almendras con la acidez natural de la mora fresca sobre masa de croissant dorada, coronado con almendras laminadas y un toque ligero de azúcar.',
    details: {
      base: 'Croissant tradicional de mantequilla',
      filling: 'Crema de almendras y compota de mora fresca',
      texture: 'Crujiente por fuera, jugoso y balanceado por dentro',
      servingTip:
        'Perfecto para media mañana con un chai latte masala o una infusión de frutos rojos.',
    },
    relatedSlugs: [
      'croissant-de-almendras',
      'mini-croissant-frambuesa',
      'rollo-pistacho-mora',
    ],
  },
  {
    id: 'croissant-crema-de-galleta',
    slug: 'croissant-crema-de-galleta',
    name: 'Croissant de Crema de Galleta',
    subtitle: 'Suave crema de galleta especiada',
    category: 'croissant-dulce',
    price: 12500,
    image: '/images/products/croissant-crema-de-galleta.jpg',
    shortDescription:
      'Nuestro tradicional croissant relleno de una crema fresca y ligera de galleta.',
    description:
      'Croissant de mantequilla recién horneado, relleno con nuestra crema fresca y aireada de galleta y terminado con líneas delicadas de glaseado. Dulce, reconfortante y nada empalagoso.',
    details: {
      base: 'Croissant hojaldrado de mantequilla',
      filling: 'Crema fresca ligera de galleta',
      texture: 'Capas livianas con relleno aterciopelado',
      servingTip:
        'Disfrútalo fresco a temperatura ambiente para apreciar el contraste entre el hojaldre crujiente y la crema ligera.',
    },
    relatedSlugs: [
      'croissant-crema-de-vainilla',
      'millessant',
      'croissant-de-nutella',
    ],
  },
  {
    id: 'croissant-crema-de-vainilla',
    slug: 'croissant-crema-de-vainilla',
    name: 'Croissant Crema de Vainilla',
    subtitle: 'Clásico de pastelería francesa',
    category: 'croissant-dulce',
    price: 12000,
    image: '/images/products/croissant-crema-de-vainilla.jpg',
    shortDescription:
      'Croissant abierto relleno de crema fresca de vainilla artesanal y toque de azúcar.',
    description:
      'Nuestro croissant clásico cortado y relleno generosamente con crema fresca de vainilla preparada en casa. Sencillo, aromático y perfecto para quienes prefieren un dulce limpio y delicado.',
    details: {
      base: 'Croissant tradicional de mantequilla',
      filling: 'Crema fresca artesanal de vainilla',
      texture: 'Hojaldre ligero con centro cremoso frío',
      servingTip:
        'Consúmelo el mismo día a temperatura ambiente o ligeramente fresco; acompáñalo con un americano o té Earl Grey.',
    },
    relatedSlugs: [
      'croissant-crema-de-galleta',
      'croissant-plain',
      'millessant',
    ],
  },
  {
    id: 'croissant-mini-pecanas',
    slug: 'croissant-mini-pecanas',
    name: 'Mini Croissant de Pecanas',
    subtitle: 'Formato mini · Pecanas caramelizadas',
    category: 'croissant-dulce',
    price: 8200,
    image: '/images/products/croissant-mini-pecanas.jpg',
    shortDescription:
      'Mini croissant relleno de crema de pecanas caramelizadas, chocolate semiamargo y pecanas.',
    description:
      'Versión mini de nuestro croissant de mantequilla relleno de crema de pecanas caramelizadas, cubierto con más crema, chocolate semiamargo y mitades de nueces pecanas tostadas.',
    details: {
      base: 'Mini croissant de mantequilla',
      filling: 'Crema de pecanas caramelizadas y chocolate semiamargo',
      texture: 'Crujiente por las pecanas tostadas y suave en el centro',
      servingTip:
        'Tamaño ideal para el café de la tarde o para combinar varios sabores en un solo pedido.',
    },
    relatedSlugs: [
      'mini-croissant-frambuesa',
      'croissant-de-chocoalmendras',
      'rollo-de-canela',
    ],
  },
  {
    id: 'mini-croissant-frambuesa',
    slug: 'mini-croissant-frambuesa',
    name: 'Mini Croissant de Frambuesa',
    subtitle: 'Formato mini · Frambuesa y almendra',
    category: 'croissant-dulce',
    price: 9000,
    image: '/images/products/mini-croissant-frambuesa.jpg',
    shortDescription:
      'Mini croissant horneado con frambuesa, almendras laminadas y lluvia de azúcar.',
    description:
      'Pequeña joya de hojaldre con notas ácidas de frambuesa, coronada con láminas de almendra tostada y un velo de azúcar pulverizada. Ideal para sumar un bocado frutal a tu pedido.',
    details: {
      base: 'Mini croissant artesanal de mantequilla',
      filling: 'Frambuesa natural y almendras laminadas tostadas',
      texture: 'Ligero, crujiente y de acidez refrescante',
      servingTip:
        'Acompáñalo con una soda de frutos rojos o un latte frío en la tarde.',
    },
    relatedSlugs: [
      'croissant-mini-pecanas',
      'croissant-almendra-y-mora',
      'coca-de-guayaba',
    ],
  },

  // ── CROISSANTS SALADOS (6) ──
  {
    id: 'croissant-pesto-mozzarella-bufala',
    slug: 'croissant-pesto-mozzarella-bufala',
    name: 'Croissant de Pesto y Mozzarella de Búfala',
    subtitle: 'Inspiración italiana',
    category: 'croissant-salado',
    price: 16000,
    image: '/images/products/croissant-pesto-mozzarella-bufala.jpg',
    tag: 'Favorito',
    shortDescription:
      'Croissant de mantequilla relleno de pesto fresco de albahaca y mozzarella de búfala.',
    description:
      'Uno de los salados más queridos de 4AM: nuestro croissant crujiente relleno con pesto fresco aromático y queso mozzarella de búfala suave y cremoso. Una combinación fresca que nunca falla.',
    details: {
      base: 'Croissant tradicional de mantequilla',
      filling: 'Pesto fresco artesanal y mozzarella de búfala',
      texture: 'Hojaldre dorado con centro fundente y herbal',
      servingTip:
        'Caliéntalo 3 a 4 minutos en horno o airfryer a 160 °C para que el mozzarella de búfala se derrita ligeramente.',
    },
    relatedSlugs: [
      'croissant-jamon-serrano-tumaca',
      'croissant-queso-paipa',
      'tartine-de-aguacate',
    ],
  },
  {
    id: 'croissant-jamon-serrano-tumaca',
    slug: 'croissant-jamon-serrano-tumaca',
    name: 'Croissant de Jamón Serrano y Tumaca',
    subtitle: 'Sabores de España en Bogotá',
    category: 'croissant-salado',
    price: 18000,
    image: '/images/products/croissant-jamon-serrano-tumaca.jpg',
    shortDescription:
      'Jamón serrano curado y picadilla fresca de tomate con aceite de oliva, ajo y sal.',
    description:
      'Un guiño directo a los desayunos españoles que inspiraron a 4AM: croissant artesanal relleno de jamón serrano y tumaca fresca de tomate rallado con aceite de oliva, ajo y sal marina.',
    details: {
      base: 'Croissant artesanal de mantequilla',
      filling: 'Jamón serrano y tumaca fresca con aceite de oliva',
      texture: 'Crujiente, jugoso y salado en equilibrio',
      servingTip:
        'Ideal para brunch o almuerzo ligero. Si deseas, entibia suavemente el pan 2 minutos antes de disfrutar.',
    },
    relatedSlugs: [
      'croissant-pesto-mozzarella-bufala',
      'croissant-pechuga-de-pavo',
      'tartine-de-aguacate',
    ],
  },
  {
    id: 'croissant-pechuga-de-pavo',
    slug: 'croissant-pechuga-de-pavo',
    name: 'Croissant de Pechuga de Pavo',
    subtitle: 'Sándwich de brunch en croissant',
    category: 'croissant-salado',
    price: 34000,
    image: '/images/products/croissant-pechuga-de-pavo.jpg',
    shortDescription:
      'Pechuga fresca de pavo, queso holandés, mermelada de frutos rojos, rúgula y aguacate.',
    description:
      'Nuestro croissant salado más completo: mantequilla laminada rellena con pechuga fresca de pavo, queso holandés, mermelada artesanal de frutos rojos, hojas frescas de rúgula y aguacate laminado.',
    details: {
      base: 'Croissant grande de mantequilla',
      filling: 'Pechuga de pavo, queso holandés, frutos rojos, rúgula y aguacate',
      texture: 'Abundante, fresco y con contraste dulce-salado',
      servingTip:
        'Pensado como desayuno completo o almuerzo de brunch. Sírvelo fresco al recibirlo para disfrutar el aguacate y la rúgula en su punto.',
    },
    relatedSlugs: [
      'tartine-de-aguacate',
      'croissant-jamon-serrano-tumaca',
      'croissant-pesto-mozzarella-bufala',
    ],
  },
  {
    id: 'tartine-de-aguacate',
    slug: 'tartine-de-aguacate',
    name: 'Tartine de Aguacate',
    subtitle: 'Croissant abierto de brunch',
    category: 'croissant-salado',
    price: 26000,
    image: '/images/products/tartine-de-aguacate.jpg',
    shortDescription:
      'Croissant abierto tostado con aguacate fresco, rúgula, tomate cherry y mozzarella.',
    description:
      'Dos mitades doradas de nuestro croissant abiertas estilo tartine, cubiertas con aguacate fresco en láminas, rúgula, tomates cherry y queso mozzarella con un toque de pimienta.',
    details: {
      base: 'Croissant abierto ligeramente tostado',
      filling: 'Aguacate fresco, rúgula, tomate cherry y mozzarella',
      texture: 'Base crujiente de mantequilla y topping cremoso fresco',
      servingTip:
        'Ideal para empezar la mañana con un americano o latte frío. Consúmelo fresco apenas llegue tu pedido.',
    },
    relatedSlugs: [
      'croissant-pechuga-de-pavo',
      'croissant-pesto-mozzarella-bufala',
      'croissant-queso-paipa',
    ],
  },
  {
    id: 'croissant-queso-paipa',
    slug: 'croissant-queso-paipa',
    name: 'Croissant de Queso Paipa',
    subtitle: 'Queso colombiano madurado',
    category: 'croissant-salado',
    price: 14000,
    image: '/images/products/croissant-queso-paipa.jpg',
    shortDescription:
      'Croissant artesanal de mantequilla relleno y horneado con queso Paipa rallado.',
    description:
      'Encuentro entre la técnica francesa del hojaldre y uno de los quesos más emblemáticos de Boyacá: croissant relleno de queso Paipa rallado que se funde y gratina con notas ligeramente saladas.',
    details: {
      base: 'Masa de croissant de mantequilla real',
      filling: 'Queso Paipa rallado madurado',
      texture: 'Corteza hojaldrada con interior tibio de queso fundido',
      servingTip:
        'Caliéntalo 3 a 4 minutos en horno o airfryer a 160 °C para que el queso Paipa quede elástico y aromático.',
    },
    relatedSlugs: [
      'palito-de-queso-campesino',
      'croissant-pesto-mozzarella-bufala',
      'croissant-plain',
    ],
  },
  {
    id: 'palito-de-queso-campesino',
    slug: 'palito-de-queso-campesino',
    name: 'Palito de Queso Campesino',
    subtitle: 'Masa de croissant y queso fresco',
    category: 'croissant-salado',
    price: 12000,
    image: '/images/products/palito-de-queso-campesino.jpg',
    shortDescription:
      'Masa laminada de croissant rellena de queso campesino colombiano horneado hasta dorar.',
    description:
      'Nuestra interpretación artesanal del clásico palito de queso bogotano: envuelto en nuestra propia masa laminada de croissant con mantequilla y relleno generosamente de queso campesino.',
    details: {
      base: 'Masa laminada de croissant',
      filling: 'Queso campesino fresco',
      texture: 'Dorado, ligero y suave por dentro',
      servingTip:
        'Sabe increíble recién entibiado (3 minutos en airfryer a 160 °C) junto a un chocolate caliente o café en prensa francesa.',
    },
    relatedSlugs: [
      'croissant-queso-paipa',
      'croissant-plain',
      'coca-de-guayaba',
    ],
  },

  // ── PASTELERÍA 4AM (7) ──
  {
    id: 'crookie',
    slug: 'crookie',
    name: 'Crookie',
    subtitle: 'Croissant y galleta de tres chocolates',
    category: 'pasteleria',
    price: 15500,
    image: '/images/products/crookie.jpg',
    tag: 'Más pedido',
    shortDescription:
      'Croissant artesanal horneado con masa de galleta de tres chocolates y toque de sal.',
    description:
      'La fusión que une dos mundos en un solo bocado: nuestro croissant de mantequilla relleno y coronado con masa horneada de galleta de tres chocolates, logrando bordes crujientes y centro suave.',
    details: {
      base: 'Croissant de mantequilla y masa de galleta artesanal',
      filling: 'Tres chocolates horneados al punto suave',
      texture: 'Hojaldre crujiente por fuera, corazón tibio de galleta',
      servingTip:
        'Caliéntalo 2 a 3 minutos en horno o airfryer a 160 °C para que los tres chocolates vuelvan a derretirse.',
    },
    relatedSlugs: ['galleta-4pm', 'croissant-de-nutella', 'millessant'],
  },
  {
    id: 'millessant',
    slug: 'millessant',
    name: 'Millessant',
    subtitle: 'Milhoja de croissant 4AM',
    category: 'pasteleria',
    price: 16500,
    image: '/images/products/millessant.jpg',
    tag: 'Firma 4AM',
    shortDescription:
      'Nuestra versión de milhojas con croissants caramelizados, arequipe y crema fresca.',
    description:
      'Creación insignia de la casa: capas de croissant prensadas y caramelizadas hasta quedar ultra crujientes, armadas como milhoja con arequipe artesanal y crema fresca de galleta o vainilla.',
    details: {
      base: 'Croissant prensado y caramelizado',
      filling: 'Arequipe y crema fresca de la casa',
      texture: 'Láminas caramelizadas crujientes con crema suave',
      servingTip:
        'Consúmela fresca el mismo día para disfrutar al máximo el contraste entre el caramelo crujiente y el relleno cremoso.',
    },
    relatedSlugs: [
      'millessant-de-pistacho',
      'croissant-crema-de-galleta',
      'crookie',
    ],
  },
  {
    id: 'millessant-de-pistacho',
    slug: 'millessant-de-pistacho',
    name: 'Millessant de Pistacho',
    subtitle: 'Milhoja de croissant · Edición pistacho',
    category: 'pasteleria',
    price: 24500,
    image: '/images/products/millessant-de-pistacho.jpg',
    tag: 'Edición especial',
    shortDescription:
      'Croissants caramelizados en capas con arequipe y crema fresca de pistacho.',
    description:
      'La versión más indulgente de nuestra milhoja de croissant: láminas doradas y caramelizadas rellenas con arequipe y crema fresca de pistacho, coronadas con glaseado de pistacho.',
    details: {
      base: 'Croissant laminado prensado y caramelizado',
      filling: 'Crema fresca de pistacho y arequipe artesanal',
      texture: 'Crujiente caramelizado con relleno abundante y cremoso',
      servingTip:
        'Ideal para compartir entre dos o darte un homenaje especial. Mantén a temperatura fresca y disfruta el mismo día.',
    },
    relatedSlugs: [
      'millessant',
      'croissant-de-pistacho',
      'rollo-pistacho-chocolate',
    ],
  },
  {
    id: 'rollo-pistacho-mora',
    slug: 'rollo-pistacho-mora',
    name: 'Rollo de Pistacho y Mora',
    subtitle: 'Rollo de masa de croissant',
    category: 'pasteleria',
    price: 15500,
    image: '/images/products/rollo-pistacho-mora.jpg',
    shortDescription:
      'Rollo de croissant horneado con crema de pistacho, mora fresca y almendras.',
    description:
      'Espiral de nuestra masa de croissant horneada en molde hasta quedar dorada y esponjosa, rellena con crema de pistacho y un corazón vibrante de mora fresca.',
    details: {
      base: 'Rollo en masa laminada de croissant',
      filling: 'Crema de pistacho y mora fresca',
      texture: 'Bordes hojaldrados y centro suave frutal',
      servingTip:
        'Acompáñalo con un café filtrado o infusión fría para resaltar las notas de pistacho y mora.',
    },
    relatedSlugs: [
      'rollo-pistacho-chocolate',
      'croissant-de-pistacho',
      'croissant-almendra-y-mora',
    ],
  },
  {
    id: 'rollo-pistacho-chocolate',
    slug: 'rollo-pistacho-chocolate',
    name: 'Rollo de Pistacho y Chocolate',
    subtitle: 'Rollo de masa de croissant',
    category: 'pasteleria',
    price: 15500,
    image: '/images/products/rollo-pistacho-chocolate.jpg',
    shortDescription:
      'Rollo de croissant horneado con crema de pistacho y ganache de chocolate semiamargo.',
    description:
      'Masa de croissant enrollada y horneada con crema de pistacho y ganache de chocolate semiamargo, terminada con líneas cruzadas de ambos sabores.',
    details: {
      base: 'Rollo en masa laminada de croissant',
      filling: 'Crema de pistacho y ganache de chocolate',
      texture: 'Hojaldre dorado con centro rico y chocolatoso',
      servingTip:
        'Sírvelo a temperatura ambiente o apenas tibio con un espresso o cappuccino.',
    },
    relatedSlugs: [
      'rollo-pistacho-mora',
      'millessant-de-pistacho',
      'rollo-de-canela',
    ],
  },
  {
    id: 'coca-de-guayaba',
    slug: 'coca-de-guayaba',
    name: 'Coca de Guayaba',
    subtitle: 'Ricotta y mermelada de guayaba',
    category: 'pasteleria',
    price: 13000,
    image: '/images/products/coca-de-guayaba.jpg',
    shortDescription:
      'Hojaldre redondo artesanal relleno de queso ricotta cremoso y mermelada de guayaba.',
    description:
      'Pastelería de masa laminada en formato redondo que rinde tributo a un clásico colombiano con técnica francesa: base suave de queso ricotta coronada con mermelada brillante de guayaba.',
    details: {
      base: 'Masa laminada redonda tipo danish',
      filling: 'Queso ricotta suave y mermelada artesanal de guayaba',
      texture: 'Borde hojaldrado crujiente y centro cremoso-frutal',
      servingTip:
        'Marida de maravilla con café negro de prensa francesa o una aromática caliente.',
    },
    relatedSlugs: [
      'palito-de-queso-campesino',
      'rollo-de-canela',
      'mini-croissant-frambuesa',
    ],
  },
  {
    id: 'rollo-de-canela',
    slug: 'rollo-de-canela',
    name: 'Rollo de Canela',
    subtitle: 'Masa de croissant y canela',
    category: 'pasteleria',
    price: 7500,
    image: '/images/products/rollo-de-canela.jpg',
    shortDescription:
      'Espiral horneada en masa de croissant con canela aromática y caramelo ligero.',
    description:
      'A diferencia del rollo tradicional pesado, el nuestro está hecho con masa laminada de croissant y canela especiada, logrando capas ligeras y bordes caramelizados irresistibles.',
    details: {
      base: 'Masa laminada de croissant',
      filling: 'Azúcar caramelizada y canela molida',
      texture: 'Capas crujientes por fuera, suave y aromático en el centro',
      servingTip:
        'Caliéntalo 2 a 3 minutos en horno o airfryer a 160 °C para despertar todo el aroma a canela y mantequilla.',
    },
    relatedSlugs: [
      'croissant-plain',
      'rollo-pistacho-chocolate',
      'pan-de-banano-chocolate-semi-amargo',
    ],
  },

  // ── GALLETAS Y ALFAJORES (5) ──
  {
    id: 'galleta-4pm',
    slug: 'galleta-4pm',
    name: 'Galleta 4PM',
    subtitle: 'Tres chocolates y nuez de nogal',
    category: 'galletas',
    price: 11500,
    image: '/images/products/galleta-4pm.jpg',
    shortDescription:
      'Galleta gruesa artesanal con tres porcentajes de chocolate y nueces de nogal tostadas.',
    description:
      'Pensada para el antojo de las cuatro de la tarde: galleta generosa y gruesa preparada con tres porcentajes de chocolate y trozos crujientes de nuez de nogal.',
    details: {
      base: 'Masa artesanal de mantequilla horneada en formato grueso',
      filling: 'Tres porcentajes de chocolate y nuez de nogal',
      texture: 'Bordes dorados y centro suave chocolatoso',
      servingTip:
        'Entíbiala 12 segundos en microondas o 2 minutos en horno para disfrutar los trozos de chocolate fundidos.',
    },
    relatedSlugs: ['flatcookie', 'galleta-de-pistacho', 'crookie'],
  },
  {
    id: 'galleta-de-pistacho',
    slug: 'galleta-de-pistacho',
    name: 'Galleta de Pistacho',
    subtitle: 'Pistacho, chocolate blanco y pecanas',
    category: 'galletas',
    price: 14500,
    image: '/images/products/galleta-de-pistacho.jpg',
    shortDescription:
      'Galleta polvorosa artesanal de pistacho con chocolate blanco, pecanas y glaseado.',
    description:
      'Galleta de textura polvorosa y delicada hecha con pistacho, chocolate blanco y nueces pecanas, terminada con líneas de crema de pistacho por encima.',
    details: {
      base: 'Masa polvorosa artesanal de pistacho',
      filling: 'Chocolate blanco, pecanas y glaseado de pistacho',
      texture: 'Tierna, ligeramente arenosa y muy aromática',
      servingTip:
        'Acompáñala con un espresso o latte frío para contrastar las notas tostadas de pistacho y pecana.',
    },
    relatedSlugs: [
      'croissant-de-pistacho',
      'galleta-4pm',
      'caja-alfajores-x6',
    ],
  },
  {
    id: 'flatcookie',
    slug: 'flatcookie',
    name: 'Flatcookie',
    subtitle: 'Tres chocolates y sal marina',
    category: 'galletas',
    price: 6000,
    image: '/images/products/flatcookie.jpg',
    shortDescription:
      'Galleta delgada de bordes crocantes con tres porcentajes de chocolate y sal marina.',
    description:
      'Galleta plana horneada con tres porcentajes de chocolate y cristales de sal marina que potencian el sabor del cacao. Bordes caramelizados y centro masticable.',
    details: {
      base: 'Masa de galleta delgada y caramelizada',
      filling: 'Tres porcentajes de chocolate y escamas de sal marina',
      texture: 'Bordes bien crujientes y centro suave',
      servingTip:
        'Perfecta para acompañar cualquier café de la casa o para sumar varias a tu carrito.',
    },
    relatedSlugs: ['galleta-4pm', 'galleta-de-avena', 'crookie'],
  },
  {
    id: 'galleta-de-avena',
    slug: 'galleta-de-avena',
    name: 'Galleta de Avena',
    subtitle: 'Clásica y crujiente',
    category: 'galletas',
    price: 4500,
    image: '/images/products/galleta-de-avena.jpg',
    shortDescription: 'Clásica galleta crujiente de avena horneada en casa.',
    description:
      'Nuestra galleta clásica de avena horneada hasta lograr un dorado parejo y una textura bien crujiente. Sencilla, honesta y perfecta para acompañar un café o aromática.',
    details: {
      base: 'Avena en hojuelas y mantequilla',
      filling: 'Receta clásica sin rellenos',
      texture: 'Crujiente de borde a borde',
      servingTip:
        'Guárdala en recipiente hermético para conservar su crocante durante varios días.',
    },
    relatedSlugs: ['flatcookie', 'caja-alfajores-x6', 'galleta-4pm'],
  },
  {
    id: 'caja-alfajores-x6',
    slug: 'caja-alfajores-x6',
    name: 'Caja Alfajores x 6',
    subtitle: 'Sándwich de vainilla y dulce de leche',
    category: 'galletas',
    price: 24000,
    image: '/images/products/caja-alfajores-x6.jpg',
    tag: 'Caja x 6',
    shortDescription:
      '6 suaves alfajores de galleta de vainilla que se deshacen en la boca, rellenos de dulce de leche.',
    description:
      'Caja lista para regalar o compartir con 6 alfajores artesanales: sándwich de galleta suave de vainilla que se deshace en la boca, rellena de dulce de leche y espolvoreada con azúcar pulverizada.',
    details: {
      base: 'Galleta suave de vainilla (6 unidades por caja)',
      filling: 'Dulce de leche cremoso y azúcar pulverizada',
      texture: 'Tierna, delicada y fundente en boca',
      servingTip:
        'Un detalle ideal para llevar a una visita, regalar en oficina o acompañar el café de la tarde.',
    },
    relatedSlugs: [
      'galleta-de-pistacho',
      'pan-de-banano-chocolate-semi-amargo',
      'galleta-de-avena',
    ],
  },

  // ── PAN DE BANANO (2) ──
  {
    id: 'pan-de-banano-chocolate-semi-amargo',
    slug: 'pan-de-banano-chocolate-semi-amargo',
    name: 'Pan de Banano con Chocolate Semiamargo',
    subtitle: 'Presentación grande · Con chunks de chocolate',
    category: 'pan-banano',
    price: 55000,
    image: '/images/products/pan-de-banano-chocolate-semi-amargo.jpg',
    shortDescription:
      'Torta artesanal grande de banano maduro rellena de chunks de chocolate semiamargo.',
    description:
      'Nuestro pan de banano en presentación grande entera, esponjoso y húmedo, preparado con bananos maduros, avena tostada por encima y generosos chunks de chocolate semiamargo.',
    details: {
      base: 'Pan artesanal de banano maduro (molde grande completo)',
      filling: 'Chunks de chocolate semiamargo y topping de avena',
      texture: 'Miga húmeda, tierna y aromática',
      servingTip:
        'Rinde entre 8 y 10 porciones. Sírvelo ligeramente tibio en sartén o tostadora con un toque de mantequilla y café recién molido.',
    },
    relatedSlugs: [
      'pan-de-banano-frutos-rojos',
      'caja-alfajores-x6',
      'rollo-de-canela',
    ],
  },
  {
    id: 'pan-de-banano-frutos-rojos',
    slug: 'pan-de-banano-frutos-rojos',
    name: 'Pan de Banano y Frutos Rojos',
    subtitle: 'Presentación grande para compartir',
    category: 'pan-banano',
    price: 55000,
    image: '/images/products/pan-de-banano-frutos-rojos.jpg',
    shortDescription:
      'Torta artesanal grande de banano maduro rellena de frutos rojos y cubierta con avena.',
    description:
      'Presentación grande completa de nuestra receta tradicional de pan de banano, enriquecida con frutos rojos que aportan frescura y un sutil balance ácido en cada tajada.',
    details: {
      base: 'Pan artesanal de banano maduro (molde grande completo)',
      filling: 'Frutos rojos horneados y cobertura de avena',
      texture: 'Esponjoso, húmedo y frutal',
      servingTip:
        'Ideal para desayunos de fin de semana en casa o reuniones de oficina (8 a 10 porciones).',
    },
    relatedSlugs: [
      'pan-de-banano-chocolate-semi-amargo',
      'croissant-almendra-y-mora',
      'caja-alfajores-x6',
    ],
  },
];

export const PRODUCTS_BY_CATEGORY: Record<ProductCategory, Product[]> = {
  'croissant-dulce': ALL_CATALOG_PRODUCTS.filter((p) => p.category === 'croissant-dulce'),
  'croissant-salado': ALL_CATALOG_PRODUCTS.filter((p) => p.category === 'croissant-salado'),
  pasteleria: ALL_CATALOG_PRODUCTS.filter((p) => p.category === 'pasteleria'),
  galletas: ALL_CATALOG_PRODUCTS.filter((p) => p.category === 'galletas'),
  'pan-banano': ALL_CATALOG_PRODUCTS.filter((p) => p.category === 'pan-banano'),
};

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_CATALOG_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return ALL_CATALOG_PRODUCTS.find((p) => p.id === id);
}

// ── CAFETERÍA EN TIENDA (Estructura fiel a la carta oficial de 4AM en Instagram) ──
export const CAFE_HOT_COFFEE: CafeDrinkItem[] = [
  {
    name: 'Espresso',
    description: 'Concentrado de café puro y aromático.',
    price: '$6.000',
  },
  {
    name: 'Macchiato',
    description: 'Espresso con un toque de espuma de leche.',
    price: '$7.000',
  },
  {
    name: 'Americano',
    description: 'Café diluido en agua caliente, suave y clásico.',
    price: '$7.000',
  },
  {
    name: 'Latte',
    description: 'Mezcla cremosa de espresso y leche vaporizada.',
    price: '$9.000',
  },
  {
    name: 'Cappuccino',
    description: 'Mezcla de espresso con leche espumosa y cremosa.',
    price: '$9.000',
  },
  {
    name: 'Mocaccino',
    description: 'Combinación de café, leche y chocolate.',
    price: '$10.000',
  },
  {
    name: 'Prensa Francesa',
    description: 'Café preparado al estilo francés, intenso y auténtico.',
    price: 'X1 $7.000 · X2 $12.000',
  },
];

export const CAFE_COLD_COFFEE: CafeDrinkItem[] = [
  {
    name: 'Americano Frío',
    description: 'Café americano servido con hielo.',
    price: '$8.000',
  },
  {
    name: 'Latte Frío',
    description: 'Café latte en versión refrescante.',
    price: '$10.000',
  },
  {
    name: 'Mocaccino Frío',
    description: 'Café con chocolate y leche servido frío.',
    price: '$11.000',
  },
];

export const CAFE_SPECIALTY_DUAL: CafeDualTempItem[] = [
  {
    name: 'Chai Latte Masala',
    description: 'Té chai con especias, leche y un toque dulce.',
    hotPrice: '$9.000',
    coldPrice: '$10.000',
  },
  {
    name: 'Chai Latte Golden',
    description: 'Té chai con cúrcuma, leche y un toque dulce.',
    hotPrice: '$9.000',
    coldPrice: '$10.000',
  },
  {
    name: 'Matcha Latte',
    description: 'Té verde matcha con leche espumosa.',
    hotPrice: '$11.000',
    coldPrice: '$12.000',
  },
  {
    name: 'Chocolate',
    description: 'Cacao con leche espumosa y cremosa.',
    hotPrice: '$8.000',
  },
  {
    name: 'Milo',
    description: 'La clásica bebida achocolatada en versión caliente o helada.',
    hotPrice: '$8.000',
    coldPrice: '$9.000',
  },
];

export const CAFE_INFUSIONS_PRICE = '$8.000';

export const CAFE_INFUSIONS: CafeInfusionItem[] = [
  {
    name: 'Serenité',
    notes: 'Flores de tilo, manzanilla, lavanda y limonaria. Sin teína · Floral y relajante.',
  },
  {
    name: 'Amour Rouge',
    notes: 'Hoja de rooibos y frutas tropicales. Sin teína · Refrescante, dulce y cítrica.',
  },
  {
    name: 'Earl Grey',
    notes: 'Té negro con flores y bergamota. Con teína · Cítrico y aromático.',
  },
];

export const CAFE_AROMATICAS: CafeInfusionItem[] = [
  {
    name: 'Primavera',
    notes: 'Notas frescas y herbales con maracuyá, uchuva, manzana, dátiles y albahaca.',
  },
  {
    name: 'Otoño',
    notes: 'Frutal y aromática con fresa, uchuva, piña, dátiles y hierbabuena.',
  },
  {
    name: 'Verano',
    notes: 'Tropical y especiada con lulo, piña, mango, dátiles y cardamomo.',
  },
  {
    name: 'Invierno',
    notes: 'Dulce y cálida de mora, fresa, naranja, dátiles y flor de jamaica.',
  },
];

export const CAFE_REFRESHERS: CafeDrinkItem[] = [
  {
    name: 'Batido de Frutos Rojos',
    description: 'Batido con yogurt griego, frutos rojos y banano. Sin azúcar añadida.',
    price: '$13.000',
  },
  {
    name: 'Soda de Frutos Rojos',
    description: 'Bebida burbujeante con el toque dulce y ácido de los frutos rojos.',
    price: '$13.000',
  },
];

export const CAFE_BOTTLED: Array<{ name: string; price: string }> = [
  { name: 'Agua / Agua con gas', price: '$5.000' },
  { name: 'Coca-Cola (Original / Zero)', price: '$4.500' },
  { name: 'Adición zumo de limón', price: '$2.000' },
];

export const EVENT_TIERS: EventTier[] = [
  {
    id: 'desayuno-oficina',
    name: 'Desayuno de oficina',
    quantityLabel: '12 – 24 piezas',
    defaultCount: 18,
    idealFor: 'Reuniones de equipo, juntas de directorio y visitas a clientes en Bogotá.',
    highlights: [
      'Combina croissants dulces, salados y minis',
      'Opción de sumar Pan de Banano entero',
      'Coordinación directa por WhatsApp',
    ],
  },
  {
    id: 'brunch-celebracion',
    name: 'Brunch o celebración',
    quantityLabel: '30 – 50 piezas',
    defaultCount: 36,
    idealFor: 'Cumpleaños, showers, bodas íntimas y mesas de hojaldres artesanales.',
    highlights: [
      'Selección curada de clásicos, pistacho y salados',
      'Incluye cajas de alfajores y galletas 4PM',
      'Horneo programado para la hora del evento',
    ],
  },
  {
    id: 'corporativo-b2b',
    name: 'Corporativos y B2B',
    quantityLabel: '60+ piezas',
    defaultCount: 60,
    idealFor: 'Lanzamientos de marca, regalos empresariales y suministro de panadería.',
    highlights: [
      'Producción programada con anticipación',
      'Panes brioche y hojaldres bajo pedido B2B',
      'Facturación y entrega programada en Bogotá',
    ],
  },
];

export const EVENT_TYPES = [
  'Desayuno corporativo / oficina',
  'Brunch o cumpleaños',
  'Regalos empresariales',
  'Boda o mesa de pastelería',
  'Suministro B2B (restaurante / café)',
  'Otro evento especial',
] as const;

export const EVENT_PRODUCT_LINES = [
  'Croissants Dulces',
  'Croissants Salados',
  'Mini Croissants (Pecanas / Frambuesa)',
  'Millessant y Crookie',
  'Galletas y Caja de Alfajores',
  'Pan de Banano Grande',
] as const;

export const UNKNOWN_LOCALIDAD = 'Por confirmar';

export const BOGOTA_LOCALIDADES = [
  'Suba',
  'Usaquén',
  'Chapinero',
  'Barrios Unidos',
  'Teusaquillo',
  'Engativá',
  'Fontibón',
  'Puente Aranda',
  'Santa Fe',
  'La Candelaria',
  'Kennedy',
  'Antonio Nariño',
  'Los Mártires',
  'Rafael Uribe Uribe',
  'San Cristóbal',
  'Tunjuelito',
  'Bosa',
  'Ciudad Bolívar',
  'Usme',
] as const;

const BARRIO_TO_LOCALIDAD: Array<{ keywords: string[]; localidad: string }> = [
  {
    keywords: [
      'puente largo',
      'pasadena',
      'niza',
      'colina',
      'mazuren',
      'suba',
      'prado',
      'batan',
      'alhambra',
      'morato',
      'san jose de bavaria',
    ],
    localidad: 'Suba',
  },
  {
    keywords: [
      'cedritos',
      'usaquen',
      'santa barbara',
      'unicentro',
      'country',
      'bella suiza',
      'contador',
      'santa ana',
      'la calleja',
      'santa paula',
    ],
    localidad: 'Usaquén',
  },
  {
    keywords: [
      'chapinero',
      'chico',
      'virrey',
      'rosales',
      'quinta camacho',
      'cabrera',
      'zona t',
      'zona g',
      'pardo rubio',
      'nogal',
    ],
    localidad: 'Chapinero',
  },
  {
    keywords: ['castellana', 'polo', 'siete de agosto', 'alcazares', 'modelo', 'rio negro'],
    localidad: 'Barrios Unidos',
  },
  {
    keywords: [
      'teusaquillo',
      'galerias',
      'salitre',
      'nicolas de federman',
      'pablo vi',
      'park way',
      'la soledad',
      'palermo',
    ],
    localidad: 'Teusaquillo',
  },
  {
    keywords: ['normandia', 'minuto de dios', 'engativa', 'bochica', 'garces navas', 'ferias'],
    localidad: 'Engativá',
  },
  {
    keywords: ['modelia', 'hayuelos', 'fontibon', 'ciudad salitre', 'capellania'],
    localidad: 'Fontibón',
  },
  {
    keywords: ['ciudad montes', 'puente aranda', 'veraguas', 'galicia'],
    localidad: 'Puente Aranda',
  },
  {
    keywords: ['macarena', 'centro internacional', 'santa fe', 'bosque izquierdo'],
    localidad: 'Santa Fe',
  },
  {
    keywords: ['candelaria', 'chorro de quevedo', 'egipto'],
    localidad: 'La Candelaria',
  },
  {
    keywords: ['kennedy', 'castilla', 'tintal', 'marsella', 'techo', 'mandinga'],
    localidad: 'Kennedy',
  },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function suggestLocalidadFromBarrio(barrio: string): string | null {
  const norm = normalizeText(barrio);
  if (norm.length < 3) return null;
  for (const entry of BARRIO_TO_LOCALIDAD) {
    if (entry.keywords.some((kw) => norm.includes(kw))) {
      return entry.localidad;
    }
  }
  return null;
}

export const FAQS: FaqItem[] = [
  {
    question: '¿Dónde queda la tienda física y cuál es el horario?',
    answer:
      'Estamos en la Transversal 54 # 103B - 50 (barrio Puente Largo / Pasadena, Bogotá). Abrimos de lunes a sábado de 8:00 a. m. a 7:30 p. m., y domingos y festivos de 8:00 a. m. a 6:00 p. m.',
  },
  {
    question: '¿Puedo pedir a domicilio directo por WhatsApp o recoger en tienda?',
    answer:
      'Sí. Puedes armar tu carrito aquí en la web y elegir entre envío a domicilio en Bogotá o recoger tu pedido directamente en nuestra tienda de Puente Largo. Al enviar el pedido abrimos tu resumen listo en WhatsApp (+57 318 545 5487). También nos encuentras en Rappi.',
  },
  {
    question: '¿Cómo recalentar mis croissants en casa para que queden crujientes?',
    answer:
      'Si tu croissant es Plain, de Almendras, Choco Almendras o Salado (como Pesto o Queso Paipa), caliéntalo 3 minutos en horno o airfryer a 160 °C. Evita el microondas en los hojaldres para no perder lo crujiente de las capas. Los rellenos de crema fría (Vainilla, Galleta, Pistacho o Millessant) se disfrutan mejor tal cual, a temperatura ambiente.',
  },
  {
    question: '¿Tienen pedidos para eventos, desayunos de oficina o Pan de Jamón de temporada?',
    answer:
      'Sí. Atendemos desayunos corporativos, brunch, celebraciones y pedidos especiales de temporada sobre pedido (como nuestro tradicional Pan de Jamón en diciembre). Puedes enviarnos fecha y cantidades desde la sección Eventos y Corporativos.',
  },
  {
    question: '¿Cuál es la diferencia entre los precios de WhatsApp y Rappi?',
    answer:
      'Los precios mostrados en esta web corresponden al catálogo directo de WhatsApp de 4AM Croissanterie, sin recargos de plataformas intermediarias. El valor del domicilio se confirma por WhatsApp según tu dirección en Bogotá.',
  },
];
