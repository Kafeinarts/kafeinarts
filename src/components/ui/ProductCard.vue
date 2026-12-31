<template>
  <!-- ProductCard: kartu produk di katalog (reusable) -->
  <router-link :to="productRoute" class="product-card-link text-decoration-none">
    <article class="product-card h-100" :style="{ '--product-accent': product.color }">
      <!-- Cover: warna produk + ikon besar sebagai aksen, ikon utama menimpa body -->
      <div class="product-card-cover">
        <span class="product-card-orbit" aria-hidden="true"></span>
        <i class="bi product-card-watermark" :class="product.icon" aria-hidden="true"></i>

        <div class="product-card-badges">
          <span class="product-card-category">{{ categoryLabel }}</span>
          <span v-if="hasDemo" class="product-card-demo">
            <i class="bi bi-play-circle-fill"></i>Demo
          </span>
        </div>
      </div>

      <div class="product-card-body">
        <span class="product-card-icon" aria-hidden="true">
          <i class="bi" :class="product.icon"></i>
        </span>

        <h3>{{ product.name }}</h3>
        <p class="product-card-tagline">{{ product.tagline }}</p>
        <p class="product-card-desc">{{ product.desc }}</p>

        <ul v-if="highlights.length" class="product-card-highlights" aria-label="Sorotan produk">
          <li v-for="item in highlights" :key="item">
            <i class="bi bi-check2"></i>{{ item }}
          </li>
        </ul>

        <!-- Harga sengaja tidak ditampilkan — disepakati setelah diskusi scope. -->
        <div class="product-card-footer">
          <p class="product-card-price-note">
            <i class="bi bi-chat-dots"></i>Harga sesuai scope
          </p>
          <span class="product-card-cta">
            Detail <i class="bi bi-arrow-up-right"></i>
          </span>
        </div>
      </div>
    </article>
  </router-link>
</template>

<script>
const CATEGORY_LABELS = {
  system: "Sistem & Aplikasi",
  website: "Website",
}

export default {
  name: "ProductCard",
  props: {
    product: { type: Object, required: true },
  },
  computed: {
    productRoute() {
      return { name: `product-${this.product.slug}` }
    },
    categoryLabel() {
      return CATEGORY_LABELS[this.product.category] || "Produk Digital"
    },
    hasDemo() {
      return Boolean(this.product.is_demo && this.product.url_demo)
    },
    highlights() {
      const items = (this.product.hero && this.product.hero.highlights) || []
      return items.slice(0, 3)
    },
  },
}
</script>

<style scoped>
.product-card-link { display: block; height: 100%; }
.product-card {
  --product-accent: #b7ff2a;
  position: relative;
  display: flex;
  flex-direction: column;
  background: #141414;
  border: 2px solid #f7f7f2;
  box-shadow: 5px 5px 0 #b7ff2a;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.product-card:hover {
  transform: translate(-3px, -3px);
  box-shadow: 8px 8px 0 #b7ff2a;
}
.product-card-link:focus-visible { outline: none; }
.product-card-link:focus-visible .product-card { outline: 3px solid #b7ff2a; outline-offset: 3px; }

/* ---------- Cover gelap bergaya neo-brutalist ---------- */
.product-card-cover {
  position: relative;
  min-height: 104px;
  padding: 16px 18px;
  background:
    repeating-linear-gradient(90deg, rgba(183, 255, 42, 0.06) 0 1px, transparent 1px 22px),
    #0e0e0e;
  border-bottom: 2px solid #f7f7f2;
  overflow: hidden;
}
.product-card-orbit {
  position: absolute;
  top: -46px;
  right: 34px;
  width: 132px;
  height: 132px;
  border: 2px solid rgba(183, 255, 42, 0.35);
  border-radius: 50%;
  pointer-events: none;
}
.product-card-orbit::after {
  content: "";
  position: absolute;
  inset: 20px;
  border: 2px solid rgba(247, 247, 242, 0.18);
  border-radius: 50%;
}
.product-card-watermark {
  position: absolute;
  right: 8px;
  bottom: -22px;
  font-size: 108px;
  line-height: 1;
  color: rgba(183, 255, 42, 0.14);
  transform: rotate(-8deg);
  transition: transform 0.35s ease, color 0.35s ease;
  pointer-events: none;
}
.product-card:hover .product-card-watermark {
  transform: rotate(-2deg) scale(1.06);
  color: rgba(183, 255, 42, 0.24);
}
.product-card-badges {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding-right: 64px;
}
.product-card-category,
.product-card-demo {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 0;
  font-family: var(--mono);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.product-card-category {
  color: #080808;
  background: #b7ff2a;
  border: 2px solid #b7ff2a;
}
.product-card-demo {
  color: #f7f7f2;
  background: #0e0e0e;
  border: 2px solid #f7f7f2;
  text-transform: none;
  letter-spacing: 0;
  font-size: 0.68rem;
}
.product-card-demo i { font-size: 0.78rem; color: #b7ff2a; }

/* Ikon utama: menimpa batas cover dan body */
.product-card-icon {
  position: absolute;
  top: -25px;
  left: 20px;
  z-index: 2;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #b7ff2a;
  border: 2px solid #080808;
  box-shadow: 3px 3px 0 #fff;
}
.product-card-icon i { font-size: 26px; color: #080808; }

/* ---------- Isi kartu ---------- */
.product-card-body {
  position: relative;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: 40px 20px 20px;
}
.product-card h3 {
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin-bottom: 6px;
  color: #f7f7f2;
}
.product-card-tagline {
  font-weight: 700;
  font-size: 0.85rem;
  line-height: 1.45;
  color: #b7ff2a;
  margin-bottom: 10px;
}
.product-card-desc {
  font-size: 0.86rem;
  line-height: 1.62;
  margin-bottom: 14px;
  color: #c8c8c0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.product-card-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  margin: 0 0 16px;
  padding: 0;
}
.product-card-highlights li {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 4px 8px;
  border-radius: 0;
  background: #1b1b1b;
  border: 1px solid #555;
  color: #f7f7f2;
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.3;
}
.product-card-highlights li i { flex-shrink: 0; font-size: 0.74rem; color: #b7ff2a; }

/* ---------- Footer ---------- */
.product-card-footer {
  margin-top: auto;
  padding-top: 13px;
  border-top: 1px dashed #555;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.product-card-price-note {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  font-family: var(--mono);
  color: #a8a8a0;
  margin: 0;
}
.product-card-price-note i { font-size: 0.82rem; color: #b7ff2a; }
.product-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  background: #b7ff2a;
  border: 2px solid #b7ff2a;
  padding: 0.35rem 0.65rem;
  font-family: var(--mono);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #080808;
  transition: gap 0.2s ease, background 0.2s ease;
}
.product-card-cta i { font-size: 0.8rem; }
.product-card:hover .product-card-cta { gap: 9px; background: #f7f7f2; border-color: #f7f7f2; }
.product-card:hover .product-card-cta i { transform: translate(1px, -1px); }

@media (max-width: 575.98px) {
  .product-card-cover { min-height: 96px; }
  .product-card-body { padding: 38px 18px 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .product-card, .product-card-watermark, .product-card-cta { transition: none; }
  .product-card:hover { transform: none; }
}
</style>
