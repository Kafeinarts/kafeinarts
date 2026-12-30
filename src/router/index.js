import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ProductsView from "../views/ProductsView.vue";
import AboutView from "../views/AboutView.vue";
import WhyUsView from "../views/WhyUsView.vue";
import SkillsView from "../views/SkillsView.vue";
import ServicesView from "../views/ServicesView.vue";
import FaqView from "../views/FaqView.vue";
import TeamView from "../views/TeamView.vue";
import ContactView from "../views/ContactView.vue";
import OrderView from "../views/OrderView.vue";
import { siteData } from "@/data/siteData";
import { productsState } from "@/data/products/index.js";
import { syncSeoForRoute } from "@/utils/seo";

const seo = siteData.seo;

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { title: seo.title, path: "/" },
  },
  {
    path: "/products",
    name: "products",
    component: ProductsView,
    meta: {
      title: `Produk Kami — ${seo.name}`,
      description: siteData.catalogPage.subtitle,
      path: "/products",
    },
  },
  {
    path: "/about",
    name: "about",
    component: AboutView,
    meta: { title: `Tentang Kami — ${seo.name}`, path: "/about" },
  },
  {
    path: "/why-us",
    name: "why-us",
    component: WhyUsView,
    meta: { title: `Kelebihan Kami — ${seo.name}`, path: "/why-us" },
  },
  {
    path: "/skills",
    name: "skills",
    component: SkillsView,
    meta: { title: `Keahlian — ${seo.name}`, path: "/skills" },
  },
  {
    path: "/services",
    name: "services",
    component: ServicesView,
    meta: { title: `Layanan — ${seo.name}`, path: "/services" },
  },
  {
    path: "/faq",
    name: "faq",
    component: FaqView,
    meta: { title: `FAQ — ${seo.name}`, path: "/faq" },
  },
  {
    path: "/team",
    name: "team",
    component: TeamView,
    meta: { title: `Tim Kami — ${seo.name}`, path: "/team" },
  },
  {
    path: "/contact",
    name: "contact",
    component: ContactView,
    meta: { title: `Kontak — ${seo.name}`, path: "/contact" },
  },
  {
    path: "/order",
    name: "order",
    component: OrderView,
    meta: {
      title: `Order Sistem — ${seo.name}`,
      description: siteData.orderWizard.page.subtitle,
      path: "/order",
    },
  },
  // Rute lama tetap aktif — sekarang memakai wizard order yang baru.
  {
    path: "/consultation",
    name: "consultation",
    component: OrderView,
    meta: {
      title: `Order Sistem — ${seo.name}`,
      description: siteData.orderWizard.page.subtitle,
      path: "/order",
    },
  },
  { path: "/about-company", redirect: { name: "about" } },
  { path: "/:pathMatch(.*)*", redirect: { name: "home" } },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  // Kembali ke posisi atas saat pindah halaman (anchor hash tetap dihormati).
  // `behavior: 'instant'` penting: CSS global memakai scroll-behavior: smooth,
  // sehingga scroll "auto" bisa masih beranimasi saat transisi halaman
  // mengganti tinggi dokumen dan membuat posisi akhir nyangkut di footer.
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return { ...savedPosition, behavior: "instant" };
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0, left: 0, behavior: "instant" };
  },
});

/**
 * Daftarkan route tiap produk — dipanggil dari main.js SETELAH data produk
 * selesai di-fetch dari /data/products/<slug>.json.
 *
 * Sumber kebenaran: public/data/products/<slug>.json + folder
 * src/views/products/<slug>/index.vue. Route bernama `product-<slug>`
 * dipakai ProductCard, navbar, dan section produk terkait.
 */
export function registerProductRoutes() {
  // Satu komponen generik untuk semua produk → produk baru dari admin
  // langsung punya halaman tanpa perlu membuat folder Vue baru.
  const detailComponent = () => import("../views/products/ProductDetailRoute.vue")
  getProductSlugs().forEach((slug) => {
    const product = getProductBySlug(slug)
    router.addRoute({
      path: `/products/${slug}`,
      name: `product-${slug}`,
      component: detailComponent,
      // Route ini statis (bukan /products/:slug), jadi slug tidak ada di
      // $route.params. Kirim lewat props agar ProductDetailRoute bisa
      // mengambil produk yang benar dari store.
      props: { slug },
      meta: {
        title: `${product ? product.name : slug} — ${seo.name}`,
        description: product ? product.desc : "",
        path: `/products/${slug}`,
      },
    });
  });
}

// SEO: selaraskan <title> & <link rel="canonical"> setiap kali route berubah.
router.afterEach((to) => {
  if (to.meta.layout === "admin") return
  syncSeoForRoute({
    title: to.meta.title,
    description: to.meta.description,
    keywords: to.meta.keywords,
    path: to.meta.path,
  });
});

export default router;
