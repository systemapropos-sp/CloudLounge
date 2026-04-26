export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

export const menuItems: MenuItem[] = [
  { id: "h1", name: "Hookah Clásico", description: "Base tradicional con sabor a elegir", price: 250, image: "/products/shisha-flavors.jpg", category: "hookah" },
  { id: "h2", name: "Hookah Premium", description: "Base LED + 2 sabores mixtos", price: 380, image: "/products/hookah-premium.jpg", category: "hookah" },
  { id: "h3", name: "Refill de Sabores", description: "Cambio de sabor durante tu sesión", price: 100, image: "/products/shisha-flavors.jpg", category: "hookah" },
  { id: "b1", name: "Cloud Mule", description: "Vodka, jengibre, lima, servido en cobre", price: 150, image: "/products/cocteles.jpg", category: "bebidas" },
  { id: "b2", name: "Purple Haze", description: "Gin, lavanda, limón, prosecco", price: 180, image: "/products/cocteles.jpg", category: "bebidas" },
  { id: "b3", name: "Neon Bomb", description: "Energy drink + vodka + twist cítrico", price: 120, image: "/products/energy-drink.jpg", category: "bebidas" },
  { id: "s1", name: "Fruit Head Bowl", description: "Sandía, piña, uvas y berries frescos", price: 200, image: "/products/fruit-bowl.jpg", category: "snacks" },
  { id: "s2", name: "Cloud Platter", description: "Alitas, nachos, sliders y fries", price: 350, image: "/products/snack-platter.jpg", category: "snacks" },
];

export const shopProducts: Product[] = [
  { id: "sp1", name: "Elf Bar 5000", description: "Vape desechable, 5000 puffs", price: 350, image: "/products/energy-drink.jpg", category: "vapes", popular: true },
  { id: "sp2", name: "Pod Recargable", description: "Pod system con batería 800mAh", price: 650, image: "/products/shisha-flavors.jpg", category: "vapes", popular: true },
  { id: "sp3", name: "E-Liquid Berry 60ml", description: "Sabor berries, nicotina 3mg", price: 280, image: "/products/cocteles.jpg", category: "liquidos" },
  { id: "sp4", name: "E-Liquid Mint 60ml", description: "Sabor menta fresca, nicotina 3mg", price: 280, image: "/products/fruit-bowl.jpg", category: "liquidos" },
  { id: "sp5", name: "Mesh Coils 0.15 (5pk)", description: "Resistencias mesh compatibles", price: 180, image: "/products/snack-platter.jpg", category: "accesorios" },
  { id: "sp6", name: "Batería 18650", description: "Sony VTC6 3000mAh 30A", price: 220, image: "/products/energy-drink.jpg", category: "accesorios" },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/gallery/lounge-2.jpg", title: "Bar Principal" },
  { id: "g2", src: "/gallery/event-dj.jpg", title: "DJ Night" },
  { id: "g3", src: "/gallery/lounge-3.jpg", title: "Área VIP" },
];

export const events: EventItem[] = [
  { id: "e1", title: "DJ Smoke Sessions", date: "Viernes 9PM", description: "House & techno con DJ residente", image: "/gallery/event-dj.jpg" },
  { id: "e2", title: "Hookah & Chill", date: "Sábados 7PM", description: "2x1 en hookahs + happy hour", image: "/gallery/lounge-3.jpg" },
  { id: "e3", title: "Cloud Sundays", date: "Domingos 5PM", description: "Ambient lounge + jazz en vivo", image: "/gallery/lounge-2.jpg" },
];
