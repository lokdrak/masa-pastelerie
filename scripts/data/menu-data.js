/**
 * MASA Pastelerie — Datos centralizados de marca y catálogo
 * Carta oficial corregida (11 productos, precios reales en Soles, sin potecitos).
 * Torta de chocolate unificada con galería de 3 fotos en el modal de detalle.
 */

export const BRAND_CONFIG = {
  name: 'MASA Pastelerie',
  tagline: "l'essence de la saveur",
  city: 'Lima, Perú',
  whatsapp: '51913075490',
  whatsappDisplay: '913 075 490',
  instagram: '@masapastelerie',
  instagramUrl: 'https://www.instagram.com/masapastelerie/',
  hours: 'Lun – Sáb · 9:00 a.m. – 7:00 p.m. (ref.)',
  deliveryNote: 'Delivery coordinado en Lima Metropolitana y recojo en taller.',
};

export const CATEGORIES = [
  'Todos',
  'Tortas',
  'Cheesecakes',
  'Pies',
  'Empanadas',
  'Clásicos',
];

export function formatPEN(amount) {
  return `S/ ${Number(amount).toFixed(2)}`;
}

export function findOrderItemById(id) {
  for (const product of PRODUCTS) {
    if (Array.isArray(product.variants)) {
      const variant = product.variants.find((v) => v.id === id);
      if (variant) {
        return {
          id: variant.id,
          name: variant.cartName,
          presentation: product.presentation,
          image: product.image,
          price: product.price,
          priceLabel: product.priceLabel,
        };
      }
    }
    if (product.id === id) return product;
  }
  return null;
}

export const PRODUCTS = [
  {
    id: 'carrot-cake',
    name: 'Carrot cake',
    category: 'Tortas',
    badge: 'Favorito',
    presentation: 'Porción artesanal',
    price: 9,
    priceLabel: 'S/ 9.00',
    note: 'Frosting & pecanas',
    description:
      'Bizcocho húmedo de zanahoria especiado con canela, cubierto con frosting suave en espiral y borde de pecanas tostadas.',
    image: './assets/images/carrot-cake.webp',
    imagePosition: 'center center',
  },
  {
    id: 'torta-chocolate',
    name: 'Torta de chocolate',
    category: 'Tortas',
    badge: 'Clásico',
    presentation: 'Porción · Entera a pedido',
    price: 9,
    priceLabel: 'S/ 9.00',
    note: 'Fudge artesanal',
    description:
      'Bizcocho húmedo de cacao con relleno de manjar y baño espeso de fudge artesanal. Disponible por porción o torta entera a pedido.',
    image: './assets/images/torta-chocolate.webp',
    imagePosition: 'center center',
    gallery: [
      './assets/images/torta-chocolate.webp',
      './assets/images/torta-chocolate-virutas.webp',
      './assets/images/porcion-chocolate.webp',
    ],
  },
  {
    id: 'cheesecake-frutos-rojos',
    name: 'Cheesecake frutos rojos',
    category: 'Cheesecakes',
    badge: 'Especial',
    presentation: 'Porción artesanal',
    price: 10,
    priceLabel: 'S/ 10.00',
    note: 'Arándanos naturales',
    description:
      'Base dorada y relleno cremoso coronado con compota artesanal de frutos rojos y arándanos enteros.',
    image: './assets/images/cheesecake-arandanos.webp',
    imagePosition: 'center center',
  },
  {
    id: 'cheesecake-maracumango',
    name: 'Cheesecake de maracumango',
    category: 'Cheesecakes',
    badge: 'Tropical',
    presentation: 'Porción artesanal',
    price: 10,
    priceLabel: 'S/ 10.00',
    note: 'Toque tropical',
    description:
      'Equilibrio perfecto entre crema suave y salsa natural de maracuyá y mango con semillas.',
    image: './assets/images/cheesecake-maracuya.webp',
    imagePosition: 'center center',
  },
  {
    id: 'chocoflan',
    name: 'Chocoflan',
    category: 'Tortas',
    badge: 'Doble capa',
    presentation: 'Porción individual',
    price: 9,
    priceLabel: 'S/ 9.00',
    note: 'Bizcocho & flan',
    description:
      'Doble textura en un solo bocado: bizcocho de chocolate húmedo y flan sedoso con caramelo.',
    image: './assets/images/chocoflan.webp',
    imagePosition: 'center center',
  },
  {
    id: 'empanadas-artesanales',
    name: 'Empanada artesanal',
    category: 'Empanadas',
    badge: 'Horneada',
    presentation: 'Unidad artesanal',
    price: 6,
    priceLabel: 'S/ 6.00',
    note: 'Elige tu relleno',
    description:
      'Masa horneada dorada con repulgue a mano. Elige tu relleno favorito: carne clásica, pollo sazonado o jamón y queso fundido.',
    image: './assets/images/empanadas.webp',
    imagePosition: 'center center',
    variants: [
      { id: 'empanada-carne', label: 'Carne', cartName: 'Empanada de carne' },
      { id: 'empanada-pollo', label: 'Pollo', cartName: 'Empanada de pollo' },
      { id: 'empanada-jamon-queso', label: 'Jamón y queso', cartName: 'Empanada de jamón y queso' },
    ],
  },
  {
    id: 'brownie',
    name: 'Brownie',
    category: 'Clásicos',
    badge: 'Crackle',
    presentation: 'Unidad artesanal',
    price: 6,
    priceLabel: 'S/ 6.00',
    note: 'Costra brillante',
    description:
      'Brownie intenso de chocolate con centro húmedo fudgy y característica costra brillante crackle.',
    image: './assets/images/brownies.webp',
    imagePosition: 'center center',
  },
  {
    id: 'tartaleta-fresa',
    name: 'Tartaleta de fresa',
    category: 'Pies',
    badge: 'Frutal',
    presentation: 'Unidad individual',
    price: 8,
    priceLabel: 'S/ 8.00',
    note: 'Fresas frescas',
    description:
      'Base crocante rellena de crema suave y fresas frescas dispuestas en flor con brillo natural.',
    image: './assets/images/tartaleta-fresa.webp',
    imagePosition: 'center 62%',
  },
  {
    id: 'pie-manzana',
    name: 'Pie de manzana',
    category: 'Pies',
    badge: 'Clásico',
    presentation: 'Unidad individual',
    price: 8,
    priceLabel: 'S/ 8.00',
    note: 'Enrejado & canela',
    description:
      'Masa quebrada dorada con enrejado clásico, relleno tibio de manzanas caramelizadas y canela.',
    image: './assets/images/pie-manzana.webp',
    imagePosition: 'center center',
  },
];
