<template>
  <main id="main-content" class="brut-home" tabindex="-1">
    <!-- ================= HERO ================= -->
    <section class="hero-brutal" aria-labelledby="hero-title">
      <div class="hero-grid-bg" aria-hidden="true"></div>
      <div class="nx-container hero-brutal-grid">
        <div class="hero-copy">
          <div class="hero-eyebrow" data-aos="fade-right" data-aos-duration="700">
            <span class="status-dot"></span>
            <span>{{ $t("home.heroBadge") }}</span>
            <span>/ DEPOK, JAWA BARAT</span>
          </div>

          <h1 class="hero-title" id="hero-title" data-aos="fade-up" data-aos-duration="800" data-aos-delay="80">
            <span class="line">{{ $t("home.heroLine1") }}</span>
            <span class="line filled-acid">{{ $t("home.heroLine2") }}</span>
            <span class="line outline">KAFEINARTS</span>
          </h1>

          <div class="hero-role" data-aos="fade-up" data-aos-delay="140">
            <span>[</span>
            <span class="hero-role-swap">{{ typedText }}</span>
            <span>]</span>
            <span class="hero-role-note">IT SOLUTION DEVELOPER</span>
          </div>

          <p class="hero-sub" data-aos="fade-up" data-aos-delay="180" v-html="$t('home.heroDesc')"></p>

          <div class="hero-actions" data-aos="fade-up" data-aos-delay="240">
            <router-link :to="{ name: 'order' }" class="nx-btn nx-btn-primary">
              <span>{{ $t("home.startOrder") }}</span><i class="bi bi-arrow-up-right"></i>
            </router-link>
            <router-link :to="{ name: 'products' }" class="nx-btn nx-btn-outline">
              <i class="bi bi-grid"></i><span>{{ $t("home.browseCatalog") }}</span>
            </router-link>
          </div>

          <ul class="hero-stats" data-aos="fade-up" data-aos-delay="300" aria-label="Ringkasan Kafeinarts">
            <li class="hero-stat">
              <strong class="num">{{ pad(products.length) }}<span class="mark">+</span></strong>
              <span class="label">Produk Sistem</span>
            </li>
            <li class="hero-stat">
              <strong class="num">{{ pad(systemCount) }}<span class="mark">+</span></strong>
              <span class="label">Sistem Manajemen</span>
            </li>
            <li class="hero-stat">
              <strong class="num">{{ pad(websiteCount) }}<span class="mark">+</span></strong>
              <span class="label">Website &amp; Landing</span>
            </li>
            <li class="hero-stat">
              <strong class="num">100<span class="mark">%</span></strong>
              <span class="label">Custom &amp; Skalabel</span>
            </li>
          </ul>
        </div>

        <!-- Visual: identitas brand Kafeinarts, neo-brutalist -->
        <div class="hero-visual" data-aos="fade-left" data-aos-duration="900" data-aos-delay="160">
          <div class="float-badge acid" data-aos="zoom-in" data-aos-delay="400">
            <span class="big">OPEN TO DEVELOP</span>
            FULLSTACK · IT SOLUTION
          </div>
          <div class="hero-visual-frame">
            <span class="corner" aria-hidden="true"></span>
            <div class="visual-pattern" aria-hidden="true"></div>
            <div class="visual-row">
              <img :src="heroLogo" alt="Kafeinarts Interactive — IT Solution & Web Development" class="photo" />
              <div class="visual-tagline mono">
                <span class="tag-kicker">// KAFEINARTS</span>
                <strong>OPEN TO DEVELOP</strong>
                <span class="tag-sub">DEPOK · 2026</span>
              </div>
            </div>
          </div>
          <div class="sticker" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="brutSpinPath" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"></path>
              </defs>
              <circle cx="100" cy="100" r="98"></circle>
              <text font-family="Space Mono, monospace" font-size="12.5" font-weight="700" letter-spacing="1.4">
                <textPath href="#brutSpinPath" startOffset="0">BUILD • SHIP • MAINTAIN • KAFEINARTS • </textPath>
              </text>
            </svg>
            <span class="inner">ORDER<br />SEKARANG</span>
          </div>
        </div>
      </div>
      <div class="nx-container hero-foot">
        <a href="#story" class="scroll-cue mono" aria-label="Gulir ke bagian berikutnya">
          <span>SCROLL</span><span class="cue-line"></span>
        </a>
      </div>
    </section>

    <!-- ================= MARQUEE ================= -->
    <div class="marquee" aria-label="Teknologi dan layanan Kafeinarts">
      <div class="marquee-track">
        <span v-for="i in 2" :key="i" aria-hidden="true">
          <template v-for="item in tickerItems" :key="`${i}-${item}`">
            {{ item }} <i class="dot"></i>
          </template>
        </span>
      </div>
    </div>

    <!-- ================= TENTANG / STATS ================= -->
    <section id="story" class="nx-section">
      <div class="nx-container about-grid">
        <div data-aos="fade-up">
          <div class="section-label"><span class="tag">01</span><span class="line"></span> TENTANG KAFEINARTS</div>
          <h2 class="nx-h2">{{ $t("home.aboutTitle") }}</h2>
          <p class="nx-text">{{ $t("home.aboutDesc") }}</p>
          <div class="mt-4">
            <router-link :to="{ name: 'about' }" class="nx-btn nx-btn-outline">
              <span>{{ $t("home.aboutMore") }}</span><i class="bi bi-arrow-up-right"></i>
            </router-link>
          </div>
        </div>
        <div class="about-cards">
          <article
            v-for="(stat, i) in stats"
            :key="stat.key"
            class="stat-card brutal-card"
            data-aos="fade-up"
            :data-aos-delay="i * 90"
          >
            <span class="stat-index mono">{{ pad(i + 1) }} / 03</span>
            <strong>{{ pad(stat.value) }}</strong>
            <span class="stat-label">{{ $t(stat.key) }}</span>
            <i class="bi bi-arrow-up-right stat-arrow"></i>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= KATALOG PRODUK ================= -->
    <section id="products" class="nx-section section-alt">
      <div class="nx-container">
        <div class="catalog-head" data-aos="fade-up">
          <div>
            <div class="section-label"><span class="tag">02</span><span class="line"></span> KATALOG PRODUK</div>
            <h2 class="nx-h2">{{ $t("home.catalogTitle") }}</h2>
            <p class="nx-text">{{ $t("home.catalogDesc") }}</p>
          </div>
          <div class="filter-wrap">
            <span class="mono filter-title">[ {{ $t("home.filterLabel") }} ]</span>
            <div class="tabs">
              <button
                v-for="tab in filterTabs"
                :key="tab.key"
                type="button"
                class="tab-btn"
                :class="{ active: activeFilter === tab.key }"
                @click="activeFilter = tab.key"
              >
                {{ $t(tab.i18n) }} <b>{{ countFor(tab.key) }}</b>
              </button>
            </div>
            <span class="mono filter-note">{{ $t("home.filterNote") }}: <b>{{ $t("home.filterNoteValue") }}</b></span>
          </div>
        </div>

        <div v-if="filteredProducts.length" class="product-grid">
          <article
            v-for="(product, i) in filteredProducts"
            :key="product.slug"
            class="product-card brutal-card"
            :class="{ featured: isFeatured(product) }"
            data-aos="fade-up"
            :data-aos-delay="Math.min(i, 6) * 70"
          >
            <div class="card-top">
              <span v-if="isFeatured(product)" class="featured-badge mono"><i class="bi bi-stars"></i> {{ $t("home.featuredBadge") }}</span>
              <span v-else class="card-icon"><i class="bi" :class="product.icon"></i></span>
              <span class="card-num">{{ pad(productIndex(product) + 1) }}</span>
            </div>
            <span class="card-cat mono">// {{ categoryLabel(product) }}</span>
            <h3>{{ isFeatured(product) ? product.name : product.shortName }}</h3>
            <p class="card-tagline">{{ product.tagline }}</p>
            <ul v-if="chips(product).length" class="chip-list">
              <li v-for="chip in chips(product)" :key="chip">{{ chip }}</li>
            </ul>
            <div class="card-foot">
              <router-link :to="detailRoute(product)" class="card-detail mono">{{ $t("home.cardDetail") }}</router-link>
              <router-link :to="orderRoute(product)" class="card-order">
                {{ $t("home.cardOrder") }} <i class="bi bi-arrow-up-right"></i>
              </router-link>
            </div>
          </article>
        </div>
        <div v-else class="empty-state mono">{{ $t("home.emptyProducts") }}</div>

        <div class="text-center mt-5" data-aos="fade-up">
          <router-link :to="{ name: 'products' }" class="nx-btn nx-btn-outline">
            <span>{{ $t("common.viewAllProducts") }}</span><i class="bi bi-arrow-right"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ================= ALUR KERJA ================= -->
    <section id="process" class="nx-section">
      <div class="nx-container">
        <div class="split-head" data-aos="fade-up">
          <div>
            <div class="section-label"><span class="tag">03</span><span class="line"></span> ALUR KERJA</div>
            <h2 class="nx-h2">{{ $t("home.flowTitle") }}</h2>
          </div>
          <p class="nx-text">{{ $t("home.flowDesc") }}</p>
        </div>
        <div class="flow-grid">
          <article
            v-for="(step, i) in workflow"
            :key="step.step"
            class="flow-card"
            data-aos="fade-up"
            :data-aos-delay="i * 80"
          >
            <span class="flow-num">{{ pad(step.step) }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= KAPABILITAS ================= -->
    <section id="services" class="nx-section section-dark">
      <div class="nx-container">
        <div class="split-head" data-aos="fade-up">
          <div>
            <div class="section-label"><span class="tag">04</span><span class="line"></span> KAPABILITAS</div>
            <h2 class="nx-h2">{{ $t("home.servicesTitle") }}</h2>
          </div>
          <p class="nx-text">{{ $t("home.servicesDesc") }}</p>
        </div>
        <div class="service-grid">
          <article
            v-for="(service, i) in services"
            :key="service.title"
            class="service-card"
            data-aos="fade-up"
            :data-aos-delay="i * 80"
          >
            <span class="service-icon"><i class="bi" :class="service.icon"></i></span>
            <h3>{{ service.title }}</h3>
            <p>{{ service.desc }}</p>
            <i class="bi bi-arrow-up-right service-arrow"></i>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= FAQ ================= -->
    <section class="nx-section">
      <div class="nx-container faq-grid">
        <div data-aos="fade-right">
          <div class="section-label"><span class="tag">05</span><span class="line"></span> FAQ</div>
          <h2 class="nx-h2">{{ $t("home.faqTitle") }}</h2>
          <router-link :to="{ name: 'faq' }" class="nx-btn nx-btn-outline mt-3">
            <span>{{ $t("home.faqMore") }}</span><i class="bi bi-arrow-up-right"></i>
          </router-link>
          <div class="faq-note mt-4">
            <i class="bi bi-chat-dots"></i>
            <p>{{ $t("home.faqNote") }}</p>
          </div>
        </div>
        <div class="accordion-wrap" data-aos="fade-left">
          <details v-for="(item, i) in faqItems" :key="i" class="faq-item">
            <summary><span class="mono">{{ pad(i + 1) }}</span>{{ item.q }}<i class="bi bi-plus-lg"></i></summary>
            <div class="faq-body" v-html="item.a"></div>
          </details>
        </div>
      </div>
    </section>

    <!-- ================= CTA ================= -->
    <section class="cta-section">
      <div class="nx-container">
        <div class="cta-panel" data-aos="zoom-in">
          <div class="cta-grid" aria-hidden="true"></div>
          <div class="cta-copy">
            <span class="mono cta-kicker">{{ $t("home.ctaKicker") }}</span>
            <h2 v-html="$t('home.ctaTitle')"></h2>
            <p>{{ $t("home.ctaDesc") }}</p>
          </div>
          <div class="cta-side">
            <a :href="waUrl" target="_blank" rel="noopener" class="nx-btn cta-btn">
              <i class="bi bi-whatsapp"></i><span>{{ $t("home.ctaButton") }}</span>
            </a>
            <span class="mono cta-note">{{ $t("home.ctaNote") }}</span>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
import { siteData } from "@/data/siteData"
import { getPrimaryWhatsApp, buildWaUrl } from "@/utils/whatsapp"
import { asset } from "@/utils/asset"

export default {
  name: "HomeView",
  data() {
    return {
      products: siteData.products,
      services: (siteData.services && siteData.services.items) || [],
      activeFilter: "all",
      filterTabs: [
        { key: "all", i18n: "home.filterAll" },
        { key: "system", i18n: "home.filterSystem" },
        { key: "website", i18n: "home.filterWebsite" },
      ],
      tickerItems: ["LARAVEL", "VUE.JS", "QUASAR", "NEXT.JS", "MYSQL", "REST API", "ERP", "SIMRS", "SAAS", "UI/UX", "CLOUD", "WHATSAPP"],
      typedText: "",
      wordIndex: 0,
      charIndex: 0,
      deleting: false,
      typeTimer: null,
      reducedMotion: false,
    }
  },
  computed: {
    heroLogo() {
      return asset(siteData.brand.logo)
    },
    systemCount() {
      return this.products.filter((p) => p.category === "system").length
    },
    websiteCount() {
      return this.products.filter((p) => p.category === "website").length
    },
    filteredProducts() {
      if (this.activeFilter === "all") return this.products
      return this.products.filter((product) => product.category === this.activeFilter)
    },
    typewriterWords() {
      const words = this.$t("home.typewriterWords")
      return Array.isArray(words) && words.length ? words : [this.$t("home.heroLine3Accent")]
    },
    workflow() {
      const timeline = siteData.about && siteData.about.timeline
      return (timeline && timeline.steps) || []
    },
    stats() {
      return [
        { key: "home.statSystems", value: this.systemCount },
        { key: "home.statWebsites", value: this.websiteCount },
        { key: "home.statProjects", value: this.products.length },
      ]
    },
    faqItems() {
      const items = this.$t("faq.items")
      return Array.isArray(items) ? items.slice(0, 3) : []
    },
    waUrl() {
      const wa = getPrimaryWhatsApp()
      return buildWaUrl(wa.wa, this.$t("home.waMessage"))
    },
  },
  watch: {
    typewriterWords() {
      this.resetTypewriter()
    },
    activeFilter() {
      if (window.AOS) this.$nextTick(() => window.AOS.refresh())
    },
  },
  mounted() {
    this.reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    this.resetTypewriter()
  },
  beforeUnmount() {
    clearTimeout(this.typeTimer)
  },
  methods: {
    resetTypewriter() {
      clearTimeout(this.typeTimer)
      this.wordIndex = 0
      this.charIndex = 0
      this.deleting = false
      this.typedText = ""
      if (this.reducedMotion) {
        this.typedText = this.typewriterWords[0] || ""
        return
      }
      this.typeTimer = setTimeout(() => this.typeStep(), 420)
    },
    typeStep() {
      const word = this.typewriterWords[this.wordIndex] || ""
      if (!word) return
      if (!this.deleting) {
        this.charIndex += 1
        this.typedText = word.slice(0, this.charIndex)
        if (this.charIndex >= word.length) {
          this.deleting = true
          this.typeTimer = setTimeout(() => this.typeStep(), 1500)
          return
        }
        this.typeTimer = setTimeout(() => this.typeStep(), 62 + Math.random() * 55)
        return
      }
      this.charIndex -= 1
      this.typedText = word.slice(0, this.charIndex)
      if (this.charIndex <= 0) {
        this.deleting = false
        this.wordIndex = (this.wordIndex + 1) % this.typewriterWords.length
        this.typeTimer = setTimeout(() => this.typeStep(), 280)
        return
      }
      this.typeTimer = setTimeout(() => this.typeStep(), 34)
    },
    pad(n) {
      return String(n).padStart(2, "0")
    },
    isFeatured(product) {
      return product.slug === "simrs"
    },
    detailRoute(product) {
      return { name: `product-${product.slug}` }
    },
    orderRoute(product) {
      return { name: "order", query: { product: product.slug } }
    },
    categoryLabel(product) {
      return product.category === "system" ? this.$t("home.filterSystem") : this.$t("home.filterWebsite")
    },
    chips(product) {
      const highlights = product.hero && product.hero.highlights
      if (Array.isArray(highlights) && highlights.length) return highlights.slice(0, 4)
      const features = product.features && product.features.items
      if (Array.isArray(features)) return features.slice(0, 3).map((item) => item.title)
      return []
    },
    productIndex(product) {
      return this.products.findIndex((item) => item.slug === product.slug)
    },
    countFor(key) {
      if (key === "all") return this.products.length
      return this.products.filter((product) => product.category === key).length
    },
  },
}
</script>

<style scoped>
.brut-home { background: #080808; color: #f7f7f2; overflow: hidden; }
.hero-grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(183,255,42,.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(183,255,42,.1) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 85%);
  mask-image: linear-gradient(to bottom, #000, transparent 85%);
}
/* HERO */
.hero-brutal { position: relative; border-bottom: 2px solid #b7ff2a; padding: 6.5rem 0 0; }
.hero-brutal-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; align-items: center; position: relative; z-index: 1; }
.hero-copy { min-width: 0 }
.hero-eyebrow {
  display: inline-flex; flex-wrap: wrap; align-items: center; gap: .7rem;
  font-family: var(--mono); font-size: .68rem; font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; margin-bottom: 1.5rem; color: #f7f7f2;
}
.hero-eyebrow > span:nth-child(2) {
  background: #b7ff2a; border: 2px solid #b7ff2a; padding: .25rem .6rem;
  box-shadow: 3px 3px 0 #fff; color: #080808;
}
.hero-title {
  font-size: clamp(2.7rem, 11vw, 4.6rem); line-height: .9; letter-spacing: -.045em;
  font-weight: 700; text-transform: uppercase; margin: 0 0 1.4rem; color: #f7f7f2;
}
.hero-title .line { display: block }
.hero-title .filled-acid {
  background: #b7ff2a; border: 2px solid #b7ff2a; box-shadow: 5px 5px 0 #fff;
  width: fit-content; max-width: 100%; padding: 0 .2em; margin: .2rem 0; color: #080808;
}
.hero-title .outline { color: transparent; -webkit-text-stroke: 2px #f7f7f2; font-size: .72em; letter-spacing: -.02em; }
.hero-role {
  display: flex; flex-wrap: wrap; align-items: center; gap: .5rem;
  font-family: var(--mono); font-size: .95rem; font-weight: 700; text-transform: uppercase;
  margin-bottom: 1.3rem; color: #f7f7f2;
}
.hero-role-swap { color: #080808; background: #b7ff2a; padding: 0 .35em }
.hero-role-note { font-size: .65rem; color: #b7ff2a; border: 2px solid #b7ff2a; padding: .2rem .5rem; margin-left: .3rem }
.hero-sub {
  max-width: 620px; font-size: .95rem; line-height: 1.8; color: #c8c8c0;
  margin: 0 0 1.8rem; border-left: 4px solid #b7ff2a; padding-left: 1rem;
}
.hero-sub :deep(b) { color: #f7f7f2; font-weight: 700 }
.hero-actions { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 2.5rem }
.hero-stats {
  display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; list-style: none;
  padding: 1.25rem 0 0; margin: 0; border-top: 2px solid #333;
}
.hero-stat { padding-right: 1.5rem; border-right: 2px solid #333 }
.hero-stat:last-child { border-right: none; padding-right: 0 }
.hero-stat .num { display: block; font-size: 1.9rem; font-weight: 700; line-height: 1; letter-spacing: -.04em; color: #f7f7f2 }
.hero-stat .num .mark { background: #b7ff2a; color: #080808; border: 1px solid #b7ff2a; padding: 0 .12em; font-size: .75em; vertical-align: top }
.hero-stat .label { display: block; font-family: var(--mono); font-size: .6rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; margin-top: .4rem; color: #a8a8a0 }
.hero-visual { position: relative; width: 100%; max-width: 480px; justify-self: center; padding: 1.6rem 0 3rem }
.hero-visual-frame {
  position: relative; width: 100%; min-height: 250px; max-height: 340px; aspect-ratio: 4 / 3;
  background: #141414; border: 2px solid #f7f7f2; box-shadow: 10px 10px 0 #b7ff2a; overflow: hidden;
  display: flex; align-items: center;
}
.visual-pattern {
  position: absolute; inset: 0;
  background-image: radial-gradient(rgba(183,255,42,.35) 1px, transparent 1px);
  background-size: 22px 22px;
}
.visual-row {
  position: relative; z-index: 1; display: flex; align-items: center; gap: 1rem;
  width: 100%; height: 100%; padding: 1.75rem 1.5rem;
}
.hero-visual-frame .photo {
  position: relative; z-index: 1; width: 54%; height: 100%; object-fit: contain; padding: .5rem;
  flex-shrink: 0; filter: drop-shadow(0 0 24px rgba(183,255,42,.18));
  transition: transform .4s ease;
}
.hero-visual-frame:hover .photo { transform: scale(1.04) }
.visual-tagline {
  flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .55rem;
  border-left: 2px solid #b7ff2a; padding-left: 1rem;
}
.visual-tagline .tag-kicker { font-size: .6rem; font-weight: 700; letter-spacing: .14em; color: #b7ff2a }
.visual-tagline strong {
  font-family: var(--font); font-size: clamp(1.05rem, 1.8vw, 1.45rem); font-weight: 700;
  line-height: 1.02; letter-spacing: -.03em; text-transform: uppercase; color: #f7f7f2;
}
.visual-tagline .tag-sub { font-size: .58rem; font-weight: 700; letter-spacing: .1em; color: #a8a8a0 }
.hero-visual-frame .corner { position: absolute; z-index: 2; top: 16px; right: 16px; width: 68px; height: 68px; border-top: 4px solid #b7ff2a; border-right: 4px solid #b7ff2a; }
.float-badge {
  position: absolute; top: -14px; left: -10px; z-index: 3; background: #b7ff2a; color: #080808;
  border: 2px solid #080808; box-shadow: 4px 4px 0 #fff; padding: .7rem .9rem; width: max-content;
  max-width: calc(100vw - 36px);
  font-family: var(--mono); font-size: .6rem; font-weight: 700; text-transform: uppercase; line-height: 1.5;
}
.float-badge .big { display: block; font-family: var(--font); font-size: 1.05rem; letter-spacing: -.02em; line-height: 1.1; white-space: nowrap }
.sticker { position: absolute; right: -14px; bottom: 40px; width: 104px; height: 104px; z-index: 3; animation: spin 16s linear infinite }
.sticker svg { width: 100%; height: 100%; fill: #080808 }
.sticker circle { fill: #b7ff2a; stroke: #fff; stroke-width: 2 }
.sticker .inner { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; font-family: var(--mono); font-size: .6rem; font-weight: 700; line-height: 1.3; color: #080808 }
@keyframes spin { to { transform: rotate(360deg) } }
.hero-foot { position: relative; z-index: 1; display: flex; justify-content: center; padding-bottom: 1.5rem }
.scroll-cue { display: inline-flex; align-items: center; gap: .8rem; font-size: .65rem; font-weight: 700; letter-spacing: .16em; text-decoration: none; color: #b7ff2a }
.cue-line { width: 70px; height: 2px; background: #333; display: inline-block; position: relative; overflow: hidden }
.cue-line::after { content: ""; position: absolute; inset: 0; background: #b7ff2a; animation: cue 2s infinite }
@keyframes cue { 0% { transform: translateX(-100%) } 100% { transform: translateX(100%) } }

/* SECTIONS */
.section-alt { background: #111; border-top: 2px solid #2a2a2a; border-bottom: 2px solid #2a2a2a }
.section-dark { background: #0d0d0d; color: #f7f7f2 }
.section-dark .nx-h2 { color: #f7f7f2 }
.section-dark .nx-text { color: #b8b8b0 }
.split-head { display: grid; grid-template-columns: 1fr; gap: 1.2rem; margin-bottom: 2.6rem; align-items: end }
.about-grid { display: grid; grid-template-columns: 1fr; gap: 2.5rem; align-items: center }
.about-cards { display: grid; grid-template-columns: 1fr; gap: 1rem }
.stat-card { position: relative; padding: 1.5rem; background: #141414 }
.stat-index { font-size: .62rem; font-weight: 700; letter-spacing: .12em; color: #888 }
.stat-card strong { display: block; font-size: 3.4rem; line-height: 1; letter-spacing: -.05em; margin: .4rem 0; color: #f7f7f2 }
.stat-label { font-family: var(--mono); font-size: .7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: #f7f7f2 }
.stat-arrow { position: absolute; top: 1.3rem; right: 1.3rem; font-size: 1.1rem; color: #b7ff2a }
.stat-card:first-child { background: #b7ff2a }
.stat-card:first-child strong, .stat-card:first-child .stat-label, .stat-card:first-child .stat-index, .stat-card:first-child .stat-arrow { color: #080808 }

.catalog-head { display: grid; grid-template-columns: 1fr; gap: 1.5rem; margin-bottom: 2.5rem; align-items: end }
.filter-wrap { display: flex; flex-direction: column; gap: .8rem; align-items: flex-start }
.filter-title, .filter-note { font-size: .65rem; letter-spacing: .12em; font-weight: 700; text-transform: uppercase; color: #c8c8c0 }
.filter-note b { background: #b7ff2a; color: #080808; border: 1px solid #b7ff2a; padding: 0 .3em }
.tabs { display: flex; flex-wrap: wrap; gap: .5rem }
.tab-btn {
  display: inline-flex; align-items: center; gap: .5rem; padding: .55rem .95rem;
  border: 2px solid #f7f7f2; background: #0e0e0e; color: #f7f7f2;
  font-family: var(--mono); font-size: .68rem; font-weight: 700; text-transform: uppercase;
  cursor: pointer; box-shadow: 3px 3px 0 #b7ff2a;
  transition: transform .15s ease, box-shadow .15s ease, background .15s ease;
}
.tab-btn:hover { transform: translate(-2px,-2px); box-shadow: 5px 5px 0 #b7ff2a }
.tab-btn.active { background: #b7ff2a; color: #080808; border-color: #b7ff2a }
.tab-btn b { font-size: .6rem; border-left: 1px solid currentColor; padding-left: .45rem }
.product-grid { display: grid; grid-template-columns: 1fr; gap: 1.2rem }
.product-card { display: flex; flex-direction: column; gap: .55rem; padding: 1.35rem; min-height: 270px }
.card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: .75rem }
.card-icon { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: 2px solid #b7ff2a; background: #b7ff2a; color: #080808; box-shadow: 3px 3px 0 #fff; font-size: 1.2rem }
.card-num { font-size: 2rem; font-weight: 700; line-height: 1; letter-spacing: -.05em; color: transparent; -webkit-text-stroke: 1.5px #f7f7f2 }
.featured-badge { background: #b7ff2a; color: #080808; border: 2px solid #b7ff2a; padding: .3rem .6rem; font-size: .58rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase }
.card-cat { font-size: .58rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #b7ff2a }
.product-card h3 { margin: 0; font-size: 1.25rem; font-weight: 700; line-height: 1.1; text-transform: uppercase; letter-spacing: -.02em; color: #f7f7f2 }
.card-tagline { margin: 0; font-size: .82rem; color: #b8b8b0; line-height: 1.55 }
.chip-list { display: flex; flex-wrap: wrap; gap: .35rem; list-style: none; padding: 0; margin: .2rem 0 0 }
.chip-list li { border: 1.5px solid #555; padding: .15rem .45rem; font-family: var(--mono); font-size: .57rem; font-weight: 700; text-transform: uppercase; color: #d4d4cc }
.card-foot { margin-top: auto; padding-top: .9rem; border-top: 2px solid #333; display: flex; justify-content: space-between; align-items: center; gap: .75rem }
.card-detail { font-size: .62rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; text-decoration: none; color: #b7ff2a }
.card-detail:hover { background: #b7ff2a; color: #080808; padding: .15rem .3rem }
.card-order { display: inline-flex; align-items: center; gap: .35rem; padding: .4rem .7rem; background: #b7ff2a; color: #080808; border: 2px solid #b7ff2a; font-family: var(--mono); font-size: .6rem; font-weight: 700; text-transform: uppercase; text-decoration: none; transition: background .15s, color .15s }
.card-order:hover { background: #f7f7f2; border-color: #f7f7f2; color: #080808 }
.product-card.featured { background: #b7ff2a; border-color: #b7ff2a }
.featured .card-tagline, .featured .card-cat, .featured h3, .featured .card-num, .featured .chip-list li, .featured .card-detail { color: #080808; -webkit-text-stroke: 0 }
.featured .card-foot { border-top-color: #080808 }
.featured .card-order { background: #080808; color: #b7ff2a; border-color: #080808 }
.empty-state { border: 2px dashed #555; padding: 3rem 1rem; text-align: center; font-size: .8rem; font-weight: 700; color: #b8b8b0 }

/* FLOW */
.flow-grid { display: grid; grid-template-columns: 1fr; gap: 1rem }
.flow-card { border: 2px solid #f7f7f2; background: #141414; box-shadow: 5px 5px 0 #b7ff2a; padding: 1.5rem; transition: transform .15s, box-shadow .15s }
.flow-card:hover { transform: translate(-3px,-3px); box-shadow: 8px 8px 0 #b7ff2a }
.flow-num { display: inline-block; background: #b7ff2a; color: #080808; border: 2px solid #b7ff2a; padding: .15rem .5rem; font-size: 1.3rem; font-weight: 700; margin-bottom: 1rem }
.flow-card h3 { margin: 0 0 .5rem; font-size: 1rem; font-weight: 700; text-transform: uppercase; color: #f7f7f2 }
.flow-card p { margin: 0; font-size: .84rem; line-height: 1.6; color: #b8b8b0 }

/* SERVICES */
.service-grid { display: grid; grid-template-columns: 1fr; gap: 1rem }
.service-card { position: relative; border: 2px solid #b7ff2a; background: #141414; padding: 1.5rem; transition: transform .15s, background .15s, box-shadow .15s }
.service-card:hover { transform: translate(-3px,-3px); box-shadow: 5px 5px 0 #f7f7f2; background: #1a1a1a }
.service-icon { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; background: #b7ff2a; border: 2px solid #b7ff2a; color: #080808; font-size: 1.2rem; margin-bottom: 1rem }
.service-card h3 { margin: 0 0 .5rem; font-size: 1rem; font-weight: 700; text-transform: uppercase; color: #fff }
.service-card p { margin: 0; font-size: .84rem; line-height: 1.6; color: #b8b8b0 }
.service-arrow { position: absolute; top: 1.4rem; right: 1.4rem; color: #b7ff2a }

/* FAQ */
.faq-grid { display: grid; grid-template-columns: 1fr; gap: 2.5rem }
.faq-note { display: flex; gap: .8rem; border: 2px solid #b7ff2a; background: #b7ff2a; color: #080808; padding: 1rem; box-shadow: 4px 4px 0 #fff; max-width: 460px }
.faq-note i { font-size: 1.1rem; margin-top: .15rem }
.faq-note p { margin: 0; font-size: .82rem; font-weight: 600; line-height: 1.6 }
.accordion-wrap { border-top: 2px solid #b7ff2a }
.faq-item { border-bottom: 2px solid #333; background: #141414 }
.faq-item summary { display: flex; align-items: center; gap: 1rem; padding: 1.2rem 1rem; list-style: none; cursor: pointer; font-weight: 700; font-size: .95rem; color: #f7f7f2 }
.faq-item summary::-webkit-details-marker { display: none }
.faq-item summary > span { background: #b7ff2a; color: #080808; border: 1.5px solid #b7ff2a; padding: .15rem .45rem; font-size: .65rem; font-weight: 700 }
.faq-item summary > i { margin-left: auto; color: #b7ff2a; transition: transform .2s }
.faq-item[open] summary > i { transform: rotate(45deg); background: #b7ff2a; color: #080808 }
.faq-body { padding: 0 1rem 1.3rem 3.5rem; font-size: .86rem; line-height: 1.75; color: #b8b8b0 }
.faq-body :deep(em) { font-style: normal; font-weight: 700; color: #f7f7f2 }

/* CTA */
.cta-section { padding: 1rem 0 5rem; background: #080808 }
.cta-panel { position: relative; overflow: hidden; display: grid; grid-template-columns: 1fr; gap: 2rem; background: #b7ff2a; color: #080808; border: 2px solid #b7ff2a; box-shadow: 10px 10px 0 #fff; padding: 2.2rem }
.cta-grid { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(8,8,8,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(8,8,8,.1) 1px,transparent 1px); background-size: 36px 36px }
.cta-copy, .cta-side { position: relative }
.cta-kicker { font-size: .68rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase }
.cta-panel h2 { font-size: clamp(1.9rem, 5vw, 3rem); font-weight: 700; line-height: .95; letter-spacing: -.035em; text-transform: uppercase; margin: .7rem 0 1rem; color: #080808 }
.cta-panel p { margin: 0; font-size: .9rem; line-height: 1.7; max-width: 600px; color: #080808 }
.cta-btn { background: #080808 !important; color: #b7ff2a !important; border: 2px solid #080808 !important; box-shadow: 5px 5px 0 #fff !important }
.cta-btn:hover { background: #fff !important; color: #080808 !important; transform: translate(-2px,-2px); box-shadow: 7px 7px 0 #080808 !important }
.cta-side { display: flex; flex-direction: column; gap: .8rem; align-items: flex-start }
.cta-note { font-size: .62rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase }

@media (min-width: 640px) {
  .hero-title { font-size: clamp(3.2rem, 9vw, 5.4rem) }
  .about-cards { grid-template-columns: repeat(3, 1fr) }
  .product-grid { grid-template-columns: repeat(2, 1fr) }
  .flow-grid, .service-grid { grid-template-columns: repeat(2, 1fr) }
}
@media (min-width: 900px) {
  .hero-brutal { padding-top: 7rem }
  .hero-brutal-grid { grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr); gap: 2.5rem; min-height: min(620px, calc(100vh - 150px)) }
  .hero-title { font-size: clamp(3rem, 4vw, 3.7rem) }
  .nx-section { padding: 6rem 0 }
  .split-head { grid-template-columns: 1.1fr .9fr; gap: 3rem }
  .about-grid { grid-template-columns: 1fr 1.05fr; gap: 4rem }
  .catalog-head { grid-template-columns: 1fr auto; gap: 3rem }
  .filter-wrap { align-items: flex-end }
  .product-grid { grid-template-columns: repeat(3, 1fr) }
  .product-card.featured { grid-column: span 2 }
  .flow-grid, .service-grid { grid-template-columns: repeat(4, 1fr) }
  .faq-grid { grid-template-columns: .85fr 1.15fr; gap: 4rem }
  .cta-panel { grid-template-columns: 1.3fr .7fr; align-items: center; padding: 3rem; gap: 3rem }
  .cta-side { align-items: flex-end; text-align: right }
}
@media (min-width: 1280px) {
  .hero-title { font-size: 3.6rem }
  .hero-visual-frame { max-height: 340px }
  .product-grid { grid-template-columns: repeat(4, 1fr) }
  .product-card.featured { grid-column: span 2 }
}
@media (max-width: 991px) {
  .hero-brutal-grid { grid-template-columns: 1fr; min-height: auto }
  .hero-visual { padding: 1rem 0 3.5rem; max-width: 380px }
  .float-badge { left: 8px }
  .hero-stat { padding-right: 1rem; margin-right: 1rem }
}
@media (max-width: 575px) {
  .nx-section { padding: 3.5rem 0 }
  .hero-brutal { padding-top: 6.5rem }
  .hero-title { font-size: clamp(2rem, 9.2vw, 3rem) }
  .hero-stats { gap: .5rem }
  .hero-stat { padding: 1rem 1rem 1rem 0; margin-right: 1rem }
  .hero-stat .num { font-size: 1.5rem }
  .sticker { width: 100px; height: 100px; right: -4px }
  .float-badge { top: -12px }
  .float-badge .big { font-size: .8rem }
  .visual-row { padding: 1.25rem 1rem; gap: .65rem }
  .visual-tagline { padding-left: .65rem }
  .visual-tagline strong { font-size: 1rem }
}
@media (prefers-reduced-motion: reduce) {
  .sticker, .cue-line::after { animation: none !important }
  * { transition: none !important }
}
</style>
