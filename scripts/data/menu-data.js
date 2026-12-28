/**
 * MASA Pastelerie — Datos centralizados de marca y catálogo
 * Para actualizar precios, horarios o teléfono, edita únicamente este archivo.
 */

export const BRAND_CONFIG = {
  name: 'MASA Pastelerie',
  tagline: "l'essence de la saveur",
  city: 'Lima, Perú',
  whatsapp: '51918760291',
  whatsappDisplay: '918 760 291',
  instagram: '@masapastelerie',
  instagramUrl: 'https://www.instagram.com/masapastelerie/',
  hours: 'Lun – Sáb · 9:00 a.m. – 7:00 p.m. (ref.)',
  deliveryNote: 'Delivery coordinado en Lima Metropolitana y recojo en taller.',
};

export const CATEGORIES = [
  'Todos',
  'Tortas Enteras',
  'Porciones & Vasitos',
  'Pies & Tartaletas',
  'Brownies & Empanadas',
];

export const PRODUCTS = [
  {
    id: 'carrot-cake',
    name: 'Carrot Cake & Pecanas',
    category: 'Tortas Enteras',
    badge: 'Destacado',
    presentation: 'Torta entera · A pedido',
    priceLabel: 'Consultar',
    description:
      'Bizcocho húmedo de zanahoria especiado con canela, cubierto con frosting suave en espiral y borde de pecanas tostadas.',
    image: './assets/images/carrot-cake.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'torta-chocolate',
    name: 'Torta de Chocolate Espiral',
    category: 'Tortas Enteras',
    badge: 'Favorito',
    presentation: 'Torta entera · A pedido',
    priceLabel: 'Consultar',
    description:
      'Clásica torta húmeda de cacao con abundante fudge artesanal terminado en espiral brillante.',
    image: './assets/images/torta-chocolate.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'torta-chocolate-virutas',
    name: 'Torta Chocolate Especial',
    category: 'Tortas Enteras',
    badge: 'Doble manjar',
    presentation: 'Torta entera · 2 rellenos',
    priceLabel: 'Consultar',
    description:
      'Capas intensas de chocolate con doble relleno de manjar de olla y corona de rulos de chocolate.',
    image: './assets/images/torta-chocolate-virutas.jpg',
    imagePosition: 'center top',
  },
  {
    id: 'cheesecake-arandanos',
    name: 'Cheesecake de Arándanos',
    category: 'Tortas Enteras',
    badge: 'Entero',
    presentation: 'Cheesecake entero · A pedido',
    priceLabel: 'Consultar',
    description:
      'Base dorada y relleno cremoso coronado con compota artesanal de arándanos enteros.',
    image: './assets/images/cheesecake-arandanos.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'cheesecake-maracuya',
    name: 'Cheesecake de Maracuyá',
    category: 'Tortas Enteras',
    badge: 'Tropical',
    presentation: 'Cheesecake entero · A pedido',
    priceLabel: 'Consultar',
    description:
      'Equilibrio perfecto entre crema suave y salsa cítrica natural de maracuyá con semillas.',
    image: './assets/images/cheesecake-maracuya.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'porcion-chocolate',
    name: 'Porción Chocolate & Manjar',
    category: 'Porciones & Vasitos',
    badge: 'Porción',
    presentation: 'Porción individual en caja',
    priceLabel: 'Consultar',
    description:
      'Generosa tajada de bizcocho húmedo de chocolate, relleno de manjar y baño espeso de fudge.',
    image: './assets/images/porcion-chocolate.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'chocoflan',
    name: 'Chocoflan / Imposible',
    category: 'Porciones & Vasitos',
    badge: 'Porción',
    presentation: 'Porción individual en caja',
    priceLabel: 'Consultar',
    description:
      'Doble textura en un solo bocado: bizcocho de chocolate húmedo y flan sedoso con caramelo.',
    image: './assets/images/chocoflan.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'potecitos-smores',
    name: "Potecito S'mores Flameado",
    category: 'Porciones & Vasitos',
    badge: 'Vasito',
    presentation: 'Vasito individual · Ideal eventos',
    priceLabel: 'Consultar',
    description:
      'Capas de chocolate cremoso, ralladura fina de cacao y marshmallow flameado al momento.',
    image: './assets/images/potecitos-smores.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'pie-manzana',
    name: 'Pie de Manzana Artesanal',
    category: 'Pies & Tartaletas',
    badge: 'Destacado',
    presentation: 'Individual o entero a pedido',
    priceLabel: 'Consultar',
    description:
      'Masa quebrada dorada con enrejado clásico, relleno tibio de manzanas caramelizadas y canela.',
    image: './assets/images/pie-manzana.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'tartaleta-fresa',
    name: 'Tartaleta de Fresa Fresca',
    category: 'Pies & Tartaletas',
    badge: 'Frutal',
    presentation: 'Individual · A pedido',
    priceLabel: 'Consultar',
    description:
      'Base crocante rellena de crema suave y fresas frescas dispuestas en flor con brillo natural.',
    image: './assets/images/tartaleta-fresa.jpg',
    imagePosition: 'center 62%',
  },
  {
    id: 'brownies',
    name: 'Brownies Crackle',
    category: 'Brownies & Empanadas',
    badge: 'Caja / Unid.',
    presentation: 'Por unidad o caja surtida',
    priceLabel: 'Consultar',
    description:
      'Brownies intensos de chocolate con centro húmedo fudgy y característica costra brillante crackle.',
    image: './assets/images/brownies.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'empanadas',
    name: 'Empanadas Artesanales',
    category: 'Brownies & Empanadas',
    badge: 'Surtidas',
    presentation: 'Por unidad o box para compartir',
    priceLabel: 'Consultar',
    description:
      'Masa horneada dorada con repulgue a mano, ajonjolí, orégano o azúcar impalpable según sabor.',
    image: './assets/images/empanadas.jpg',
    imagePosition: 'center center',
  },
];
