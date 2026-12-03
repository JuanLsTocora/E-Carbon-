export type VersionId = 'eco' | 'parrillero' | 'b2b';

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  iconName: 'Flame' | 'Zap' | 'Wind' | 'PackageCheck' | 'Recycle';
}

export interface ComparisonRow {
  criterion: string;
  traditional: string;
  ecarbon: string;
}

export interface PresentationItem {
  id: string;
  weightLabel: string;
  weightValue?: number;
  weightDecimals?: number;
  bagSize: 'sm' | 'md' | 'lg' | 'wholesale';
  planTitle: string;
  subtitle: string;
  description: string;
  idealUses: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  featured?: boolean;
}

export interface EmberStep {
  number: string;
  title: string;
  description: string;
  tip: string;
  image: string;
  imageAlt: string;
}

export interface SalesPoint {
  id: string;
  name: string;
  zone: string;
  address: string; // Editable field for exact street address
  city: string;
  schedule: string;
  mapUrl: string;
  image: string;
  imageAlt: string;
}

export const BRAND = {
  name: 'E+Carbón',
  handle: '@ecarbonecologico',
  instagramUrl: 'https://www.instagram.com/ecarbonecologico/',
  slogan: 'Carbón que transforma',
  endorsement: 'Una marca de GEI',
  closingMotto: 'Energía para un mejor mañana',
  location: 'Villavicencio, Meta',
  locationFooter: 'Villavicencio - Meta',
  whatsappPrimaryDisplay: '+57 318 765 5512',
  whatsappSecondaryDisplay: '+57 322 897 2181',
  whatsappPrimaryNumber: '573187655512',
  whatsappSecondaryNumber: '573228972181',
  logoOfficial: '/images/logo-ecarbon-official.jpg',
};

export function buildWhatsAppUrl(
  message: string,
  phone: string = BRAND.whatsappPrimaryNumber
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Presentaciones', href: '#presentaciones' },
  { label: 'Cómo encender', href: '#como-encender' },
  { label: 'Puntos de Venta', href: '#puntos-de-venta' },
  { label: 'Historia', href: '#historia' },
];

export const HERO_CONTENT = {
  eyebrow: 'ENERGÍA SOSTENIBLE • VILLAVICENCIO, META',
  title: 'Encendemos tus asados, no nuestros bosques.',
  subtitle:
    'Briquetas de carbón ecológico fabricadas 100% con cascarilla de arroz aprovechada. Alto rendimiento térmico, encendido rápido y cero deforestación en empaque biodegradable.',
  primaryCta: 'Cotizar pedido por WhatsApp',
  primaryWhatsappMessage:
    'Hola E+Carbón, me gustaría cotizar un pedido de briquetas ecológicas de cascarilla de arroz.',
  secondaryCta: 'Ver puntos de venta',
};

export const TECHNICAL_BENEFITS: BenefitItem[] = [
  {
    id: 'calor',
    title: 'Mayor poder calorífico y combustión prolongada',
    description:
      'Briquetas densificadas por extrusión que entregan brasas duraderas, parejas y de alta estabilidad térmica durante horas.',
    metric: 'Brasas duraderas',
    iconName: 'Flame',
  },
  {
    id: 'ignicion',
    title: 'Ignición rápida sin químicos ni acelerantes',
    description:
      'Su núcleo perforado optimiza la entrada de oxígeno para encender con rapidez usando solo papel o mecha ecológica.',
    metric: 'Encendido natural',
    iconName: 'Zap',
  },
  {
    id: 'humo',
    title: 'Menos humo y cero olores',
    description:
      'Carbón 100% pirolizado y libre de aditivos o resinas que alteren el aroma y el sabor auténtico de tus cortes y vegetales.',
    metric: 'Sabor intacto',
    iconName: 'Wind',
  },
  {
    id: 'ceniza',
    title: 'Baja generación de cenizas y empaque 100% biodegradable',
    description:
      'Residuo mineral compacto que no vuela sobre los alimentos, presentado en bolsas de papel kraft respetuosas con el planeta.',
    metric: 'Empaque kraft',
    iconName: 'PackageCheck',
  },
  {
    id: 'economia-circular',
    title: 'Economía circular sin tala de árboles',
    description:
      'Transformamos cascarilla de arroz local de los molinos del Meta en energía limpia, protegiendo al 100% los bosques nativos.',
    metric: '0% deforestación',
    iconName: 'Recycle',
  },
];

export const COMPARISON_DATA = {
  eyebrow: 'PRUEBA COMPARATIVA EN PARRILLA',
  title: '¿Cuál elegirías? Misma prueba, dos resultados',
  subtitle:
    'Evaluación directa entre carbón vegetal tradicional obtenido de tala de leña y nuestras briquetas tecnificadas de cascarilla de arroz.',
  rows: [
    {
      criterion: 'Humo generado',
      traditional:
        'Humo denso, picante y constante que irrita los ojos e impregna la ropa y los alimentos.',
      ecarbon:
        'Emisión mínima de humo y cero olores químicos desde que estabiliza la brasa.',
    },
    {
      criterion: 'Duración de la brasa',
      traditional:
        'Combustión desigual y rápida; requiere añadir leña o carbón en medio de la cocción.',
      ecarbon:
        'Combustión prolongada y uniforme que mantiene la temperatura estable por más tiempo.',
    },
    {
      criterion: 'Impacto ambiental',
      traditional:
        'Asociado a tala de madera nativa y degradación de bosques regionales.',
      ecarbon:
        '100% libre de deforestación; valoriza cascarilla de arroz local bajo economía circular.',
    },
    {
      criterion: 'Ceniza residual',
      traditional:
        'Ceniza liviana en gran volumen que se levanta con el viento sobre la parrilla.',
      ecarbon:
        'Baja generación de ceniza gris firme que no vuela y actúa como aislante térmico.',
    },
  ] as ComparisonRow[],
};

export const PRESENTATIONS_CATALOG: PresentationItem[] = [
  {
    id: '1kg',
    weightLabel: '1 KG',
    weightValue: 1,
    weightDecimals: 0,
    bagSize: 'sm',
    planTitle: 'Bolsa de 1 KG',
    subtitle: 'Plan Camping & Salidas Rápidas',
    description:
      'Formato compacto listo para encender en escapadas al aire libre, parrillas pequeñas o cocciones puntuales.',
    idealUses: ['Camping', 'Asados y parrillas', 'Cocción en olla y fogón'],
    image: '/images/bolsa-real-1kg.jpg',
    imageAlt: 'Bolsa kraft biodegradable E+Carbón de 1 KG',
    whatsappMessage: 'Hola E+Carbón, me gustaría cotizar la presentación de 1 KG',
  },
  {
    id: '1-5kg',
    weightLabel: '1.5 KG',
    weightValue: 1.5,
    weightDecimals: 1,
    bagSize: 'md',
    planTitle: 'Bolsa de 1.5 KG',
    subtitle: 'Plan Hogar & Fin de Semana',
    description:
      'La medida equilibrada para reuniones familiares en patio, terraza o fogón tradicional con encendido natural.',
    idealUses: ['Asados y parrillas', 'Fogón tradicional', 'Camping'],
    image: '/images/bolsa-real-1-5kg.jpg',
    imageAlt: 'Bolsa kraft biodegradable E+Carbón de 1.5 KG',
    whatsappMessage: 'Hola E+Carbón, me gustaría cotizar la presentación de 1.5 KG',
  },
  {
    id: '2-5kg',
    weightLabel: '2.5 KG',
    weightValue: 2.5,
    weightDecimals: 1,
    bagSize: 'lg',
    planTitle: 'Bolsa de 2.5 KG',
    subtitle: 'Plan Barril Ahumador & Eventos',
    description:
      'Nuestra presentación insignia de larga duración para barriles ahumadores, hornos de leña y jornadas extendidas.',
    idealUses: [
      'Barriles ahumadores',
      'Hornos de leña',
      'Asados y parrillas',
      'Fogón tradicional',
    ],
    image: '/images/bolsa-real-2-5kg.jpg',
    imageAlt: 'Bolsa kraft biodegradable E+Carbón de 2.5 KG',
    whatsappMessage: 'Hola E+Carbón, me gustaría cotizar la presentación de 2.5 KG',
    featured: true,
  },
  {
    id: 'mayorista',
    weightLabel: 'B2B',
    bagSize: 'wholesale',
    planTitle: 'Venta Mayorista / Restaurantes & Supermercados',
    subtitle: 'Plan Comercial & HORECA',
    description:
      'Abastecimiento recurrente por volumen para asaderos, restaurantes, carnicerías y cadenas en Villavicencio y el Meta.',
    idealUses: [
      'Barriles ahumadores',
      'Hornos de leña',
      'Restaurantes y asaderos',
      'Supermercados aliados',
    ],
    image: '/images/exhibidor-supermercado.jpg',
    imageAlt: 'Exhibidor de bolsas kraft E+Carbón en supermercado aliado',
    whatsappMessage:
      'Hola E+Carbón, me gustaría cotizar venta mayorista para restaurante o supermercado',
  },
];

export const EMBER_GUIDE_STEPS: EmberStep[] = [
  {
    number: '01',
    title: 'Encendido tipo volcán',
    description:
      'Coloca las briquetas alrededor del iniciador ecológico dejando espacio para circulación de aire.',
    tip: 'Usa una mecha ecológica, iniciador de chimenea o papel con un poco de aceite de cocina.',
    image: '/images/encendido-chimenea.jpg',
    imageAlt: 'Encendido limpio de briquetas E+Carbón con iniciador metálico',
  },
  {
    number: '02',
    title: 'Posición horizontal',
    description:
      'Al encender, acuéstalas en la parrilla para regular el oxígeno y prolongar la combustión.',
    tip: 'Evita dejarlas de pie; acostadas controlan el flujo de aire y multiplican la duración de la brasa.',
    image: '/images/barril-ahumador.jpg',
    imageAlt: 'Briquetas acostadas generando calor uniforme en barril ahumador',
  },
  {
    number: '03',
    title: 'Cama de calor y Abrigo de ceniza',
    description:
      'Agrúpalas formando una base compacta; la capa firme de ceniza gris actúa como escudo térmico concentrando el calor (no la sacudas).',
    tip: 'Gracias a la naturaleza mineral de la cascarilla de arroz, esa ceniza firme protege el núcleo encendido del viento.',
    image:
      'https://images.pexels.com/photos/8813905/pexels-photo-8813905.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Brasas vivas y abrigo mineral de ceniza manteniendo calor constante',
  },
];

export const SALES_POINTS: SalesPoint[] = [
  {
    id: 'playa-rica',
    name: 'Supermercado Playa Rica',
    zone: 'Sector Playa Rica',
    address: 'Dirección por confirmar — Sector Playa Rica',
    city: 'Villavicencio, Meta',
    schedule: 'Disponible en exhibidor de tienda',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Supermercado+Playa+Rica+Villavicencio+Meta',
    image: '/images/punto-playa-rica.jpg',
    imageAlt: 'Exhibidor de E+Carbón en Supermercado Playa Rica Villavicencio',
  },
  {
    id: 'canasta-campesina',
    name: 'La Canasta Campesina - Amarilo',
    zone: 'Ciudadela Amarilo',
    address: 'Dirección por confirmar — Ciudadela Amarilo',
    city: 'Villavicencio, Meta',
    schedule: 'Disponible en exhibidor frontal',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=La+Canasta+Campesina+Amarilo+Villavicencio+Meta',
    image: '/images/punto-canasta-amarilo.jpg',
    imageAlt: 'Exhibidor de E+Carbón en La Canasta Campesina Amarilo',
  },
  {
    id: 'rosablanca',
    name: 'Bosques de Rosablanca',
    zone: 'Sector Rosablanca',
    address: 'Dirección por confirmar — Bosques de Rosablanca',
    city: 'Villavicencio, Meta',
    schedule: 'Punto autorizado con inventario activo',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Bosques+de+Rosablanca+Villavicencio+Meta',
    image: '/images/exhibidor-promotora.jpg',
    imageAlt: 'Punto autorizado E+Carbón Bosques de Rosablanca',
  },
  {
    id: 'el-rumiante',
    name: 'Carnes El Rumiante',
    zone: 'Aliado Cárnico',
    address: 'Dirección por confirmar — Villavicencio',
    city: 'Villavicencio, Meta',
    schedule: 'Junto a tus cortes para asado',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Carnes+El+Rumiante+Villavicencio+Meta',
    image: '/images/exhibidor-supermercado.jpg',
    imageAlt: 'Punto de venta Carnes El Rumiante en Villavicencio',
  },
  {
    id: 'bullmart',
    name: 'BullMart Supermarket',
    zone: 'Supermercado Aliado',
    address: 'Dirección por confirmar — Villavicencio',
    city: 'Villavicencio, Meta',
    schedule: 'Disponible en zona de asados',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=BullMart+Supermarket+Villavicencio+Meta',
    image: '/images/exhibidor-supermercado.jpg',
    imageAlt: 'BullMart Supermarket Villavicencio aliado E+Carbón',
  },
  {
    id: 'condominio-alana',
    name: 'Condominio Alana',
    zone: 'Punto Residencial',
    address: 'Dirección por confirmar — Condominio Alana',
    city: 'Villavicencio, Meta',
    schedule: 'Abastecimiento directo para residentes',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Condominio+Alana+Villavicencio+Meta',
    image: '/images/hero-kraft-briquetas.jpg',
    imageAlt: 'Presentaciones E+Carbón disponibles en Condominio Alana',
  },
];

export const BRAND_HISTORY = {
  eyebrow: 'NUESTRA HISTORIA • ECONOMÍA CIRCULAR EN EL META',
  title: 'Nuestra Historia — Una marca de GEI',
  lead:
    'En los Llanos Orientales, el arroz es motor de nuestra tierra, pero millones de toneladas de su cascarilla terminaban convertidas en desperdicio. Desde Villavicencio, Meta, junto al respaldo empresarial de GEI, transformamos ese residuo agrícola en energía térmica limpia de alto desempeño.',
  paragraphs: [
    'E+Carbón nace con una convicción clara: no hace falta talar un solo árbol para disfrutar de un gran asado. Mediante compactación de alta densidad y pirólisis controlada sin aglutinantes químicos, convertimos la cascarilla de arroz local en briquetas hexagonales que encienden rápido, producen mínima ceniza y entregan calor constante.',
    'Como marca respaldada por GEI, cerramos el ciclo desde el molino hasta tu parrilla con bolsas de papel kraft 100% biodegradables, generando empleo local y protegiendo la biodiversidad de los bosques del Meta.',
  ],
  highlights: [
    { label: 'Materia Prima Local', value: '100% Cascarilla del Meta' },
    { label: 'Impacto Forestal', value: 'Cero Tala de Árboles' },
    { label: 'Empaque Responsable', value: 'Papel Kraft Biodegradable' },
    { label: 'Respaldo Institucional', value: 'Una marca de GEI' },
  ],
  editorialImages: {
    riceHarvest:
      'https://images.unsplash.com/photo-1672060098618-07662ec8eda9?auto=format&fit=crop&w=1400&q=85',
    traditionalCharcoal:
      'https://images.unsplash.com/photo-1548970388-d476742dea5a?auto=format&fit=crop&w=1400&q=85',
    darkGrillHero:
      'https://images.unsplash.com/photo-1588182657969-777d766e31ab?auto=format&fit=crop&w=1400&q=85',
    grillFlames:
      'https://images.pexels.com/photos/1482803/pexels-photo-1482803.jpeg?auto=compress&cs=tinysrgb&w=1400',
    packagingDetail: '/images/empaque-completo.jpg',
    lateralProcess: '/images/empaque-historia-lateral.jpg',
    lateralUses: '/images/empaque-usos-lateral.jpg',
    promoterExhibitor: '/images/exhibidor-promotora.jpg',
  },
};
