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
  display: flex; flex-direction: column; background: #141414;
  border: 2px solid #f7f7f2; box-shadow: 5px 5px 0 #b7ff2a;
  padding: 1.75rem 1.5rem; height: 100%;
  transition: transform .15s ease, box-shadow .15s ease;
}
.product-card:hover { transform: translate(-3px,-3px); box-shadow: 8px 8px 0 #b7ff2a; }
.product-card-icon {
  width: 56px; height: 56px; border: 2px solid #b7ff2a;
  box-shadow: 3px 3px 0 #fff; display: flex; align-items: center; justify-content: center;
  margin-bottom: 1.25rem; flex-shrink: 0; background: #b7ff2a !important;
}
.product-card-icon i { font-size: 26px; color: #080808 !important; }
.product-card h3 { font-size: 1.25rem; font-weight: 700; text-transform: uppercase; letter-spacing: -.02em; margin-bottom: .5rem; color: #f7f7f2 }
.product-card-tagline { font-weight: 700; font-size: .88rem; color: #b7ff2a; margin-bottom: .6rem }
.product-card-desc { font-size: .88rem; line-height: 1.65; margin-bottom: .75rem; flex-grow: 1; color: #b8b8b0 }
.product-card-price-note { display: flex; align-items: center; gap: 6px; font-size: .78rem; font-family: var(--mono); color: #a8a8a0; margin-bottom: 1rem; border-top: 1px dashed #555; padding-top: .75rem }
.product-card-price-note i { color: #b7ff2a }
.product-card-cta { display: inline-flex; align-items: center; gap: .5rem; background: #b7ff2a; border: 2px solid #b7ff2a; padding: .45rem .75rem; font-family: var(--mono); font-size: .7rem; font-weight: 700; text-transform: uppercase; color: #080808; transition: gap .15s }
.product-card:hover .product-card-cta { gap: .9rem; background: #f7f7f2; border-color: #f7f7f2; color: #080808 }
</style>
