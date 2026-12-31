<template>
  <main id="main-content" class="main" tabindex="-1">
    <!-- Splash screen animasi awal -->
    <Transition name="fade" mode="out-in">
      <div
        v-if="showSplash"
        class="splash-screen"
        @click="initFAQ"
      >
        <div class="splash-logo">
          <i class="bi bi-star-fill" style="font-size: 4rem; color: #b7ff2a;"></i>
        </div>
        <p class="splash-subtitle">Kafeinarts Interactive</p>
        <p class="splash-tagline">Jasa IT Solution, Web & Aplikasi</p>
      </div>
    </Transition>

    <PageHero
      :title="$t('faq.title')"
      :tagline="$t('faq.tagline')"
      :desc="$t('faq.desc')"
      icon="bi-patch-question"
      icon-color="#b7ff2a"
      cover="faq"
    >
      <a href="#faq-list" class="btn-hero-primary text-decoration-none">
        <i class="bi bi-search me-2"></i>{{ $t('faq.findAnswers') }}
      </a>
      <router-link :to="{ name: 'contact' }" class="btn-hero-outline text-decoration-none">
        <i class="bi bi-chat-dots me-2"></i>{{ $t('faq.contactUs') }}
      </router-link>
    </PageHero>

    <Transition name="fade">
      <section id="faq-list" class="section faq-section">
        <span class="faq-glow faq-glow-left" aria-hidden="true"></span>
        <span class="faq-glow faq-glow-right" aria-hidden="true"></span>

        <div class="container faq-container">
          <!-- Intro + pencarian -->
          <div class="faq-head" data-aos="fade-up">
            <span class="faq-eyebrow">
              <i class="bi bi-life-preserver" aria-hidden="true"></i>
              {{ $t('faq.eyebrow') }}
            </span>
            <h2>{{ $t('faq.heading') }}</h2>
            <p>{{ $t('faq.intro') }}</p>

            <div class="faq-search">
              <i class="bi bi-search" aria-hidden="true"></i>
              <label for="faq-search-input" class="visually-hidden">{{ $t('faq.searchLabel') }}</label>
              <input
                id="faq-search-input"
                v-model="query"
                type="search"
                :placeholder="$t('faq.searchPlaceholder')"
                autocomplete="off"
              />
              <button
                v-if="query"
                type="button"
                class="faq-clear"
                :aria-label="$t('faq.clearSearch')"
                @click="query = ''
"
              >
                <i class="bi bi-x-lg" aria-hidden="true"></i>
              </button>
            </div>
          </div>

          <div class="row gy-4">
            <!-- Accordion FAQ -->
            <div class="col-lg-8">
              <div v-if="filteredItems.length" class="faq-list">
                <article
                  v-for="item in filteredItems"
                  :id="'faq-item-' + item.index"
                  :key="item.index"
                  class="faq-item"
                  :class="{ open: isActive(item.index) }"
                >
                  <h3 class="faq-question-wrap">
                    <button
                      :id="'faq-question-' + item.index"
                      type="button"
                      class="faq-question"
                      :aria-expanded="isActive(item.index) ? 'true' : 'false'"
                      :aria-controls="'faq-answer-' + item.index"
                      @click="toggle(item.index)"
                    >
                      <span class="faq-item-icon">
                        <i class="bi" :class="item.icon" aria-hidden="true"></i>
                      </span>
                      <span class="faq-item-text">
                        <span class="faq-item-cat">{{ item.category }}</span>
                        <span class="faq-item-q">{{ item.q }}</span>
                      </span>
                      <span class="faq-toggle" aria-hidden="true">
                        <i class="bi bi-plus-lg"></i>
                      </span>
                    </button>
                  </h3>

                  <div
                    :id="'faq-answer-' + item.index"
                    class="faq-answer"
                    role="region"
                    :aria-labelledby="'faq-question-' + item.index"
                    :aria-hidden="isActive(item.index) ? 'false' : 'true'"
                  >
                    <div class="faq-answer-inner">
                      <div class="faq-answer-content" v-html="item.a"></div>
                    </div>
                  </div>
                </article>
              </div>

              <p v-if="query && filteredItems.length" class="faq-results">
                {{ $t('faq.resultCount', { count: filteredItems.length, total: faqItems.length }) }}
              </p>

              <!-- Empty state pencarian -->
              <div v-if="!filteredItems.length" class="faq-empty">
                <div class="faq-empty-icon">
                  <i class="bi bi-search" aria-hidden="true"></i>
                </div>
                <h3>{{ $t('faq.emptyTitle', { query: query.trim() }) }}</h3>
                <p>{{ $t('faq.emptyDesc') }}</p>
                <button type="button" class="faq-empty-btn" @click="resetSearch">
                  <i class="bi bi-arrow-counterclockwise me-2" aria-hidden="true"></i>
                  {{ $t('faq.emptyReset') }}
                </button>
              </div>
            </div>

            <!-- Sidebar bantuan -->
            <div class="col-lg-4">
              <aside class="faq-side">
                <div class="faq-panel">
                  <p class="faq-panel-title">{{ $t('faq.quickTopics') }}</p>
                  <button
                    v-for="item in faqItems"
                    :key="'topic-' + item.index"
                    type="button"
                    class="faq-topic"
                    :class="{ active: isActive(item.index) }"
                    @click="focusTopic(item.index)"
                  >
                    <span class="faq-topic-icon">
                      <i class="bi" :class="item.icon" aria-hidden="true"></i>
                    </span>
                    <span>{{ item.category }}</span>
                    <i class="bi bi-arrow-right faq-topic-arrow" aria-hidden="true"></i>
                  </button>
                </div>

                <div class="faq-support">
                  <div class="faq-support-icon">
                    <i class="bi bi-chat-heart" aria-hidden="true"></i>
                  </div>
                  <h3>{{ $t('faq.supportTitle') }}</h3>
                  <p>{{ $t('faq.supportDesc') }}</p>

                  <a :href="waUrl" target="_blank" rel="noopener" class="faq-support-btn faq-support-primary">
                    <i class="bi bi-whatsapp" aria-hidden="true"></i>
                    {{ $t('faq.chatWa') }}
                  </a>
                  <router-link :to="{ name: 'contact' }" class="faq-support-btn faq-support-ghost">
                    <i class="bi bi-envelope" aria-hidden="true"></i>
                    {{ $t('faq.sendMessage') }}
                  </router-link>

                  <div class="faq-support-meta">
                    <span>
                      <i class="bi bi-clock" aria-hidden="true"></i>
                      {{ $t('faq.responseTime') }} <strong>{{ $t('faq.responseValue') }}</strong>
                    </span>
                    <span>
                      <i class="bi bi-shield-check" aria-hidden="true"></i>
                      {{ $t('faq.freeConsult') }}
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </Transition>

    <Transition name="fade">
      <section class="section pt-0">
        <div class="container">
          <CtaBanner :title="$t('faq.ctaTitle')" :desc="$t('faq.ctaDesc')">
            <router-link :to="{ name: 'contact' }" class="btn-hero-primary text-decoration-none">
              <i class="bi bi-chat-dots me-2"></i>{{ $t('faq.ctaPrimary') }}
            </router-link>
            <router-link :to="{ name: 'services' }" class="btn-hero-outline text-decoration-none">
              <i class="bi bi-grid me-2"></i>{{ $t('faq.ctaSecondary') }}
            </router-link>
          </CtaBanner>
        </div>
      </section>
    </Transition>
  </main>
</template>

<script>
import PageHero from "@/components/ui/PageHero.vue"
import CtaBanner from "@/components/ui/CtaBanner.vue"
import { usePageSeo } from "@/composables/usePageSeo"
import { siteData } from "@/data/siteData"
import { buildWaUrl, getPrimaryWhatsApp } from "@/utils/whatsapp"

export default {
  name: "FaqView",
  components: { PageHero, CtaBanner },
  setup() {
    usePageSeo({
      title: `FAQ — ${siteData.seo.name}`,
      description: siteData.faq.subtitle,
      path: "/faq",
    })
  },
  data() {
    return {
      faq: siteData.faq,
      activeIndex: 0,
      query: "",
      showSplash: true,
    }
  },
  computed: {
    /** Konten FAQ diambil dari kamus i18n; fallback ke data JSON bila belum diterjemahkan. */
    faqItems() {
      return (this.faq.items || []).map((item, index) => ({
        ...item,
        index,
        q: this.$t(`faq.items.${index}.q`, {}, item.q),
        a: this.$t(`faq.items.${index}.a`, {}, item.a),
        category: item.categoryKey
          ? this.$t(`faq.categories.${item.categoryKey}`, {}, item.categoryKey)
          : "",
      }))
    },
    /** Hasil pencarian — cocokkan pertanyaan dan isi jawaban (tag HTML diabaikan). */
    filteredItems() {
      const keyword = this.query.trim().toLowerCase()
      if (!keyword) return this.faqItems
      return this.faqItems.filter((item) => {
        const haystack = `${item.q} ${this.stripHtml(item.a)}`.toLowerCase()
        return haystack.includes(keyword)
      })
    },
    waUrl() {
      const target = getPrimaryWhatsApp()
      return buildWaUrl(target.wa, this.$t("faq.waMessage"))
    },
  },
  watch: {
    /** Saat mencari, buka otomatis hasil pertama agar jawaban langsung terlihat. */
    query() {
      const results = this.filteredItems
      if (!results.length) return
      if (!results.some((item) => item.index === this.activeIndex)) {
        this.activeIndex = results[0].index
      }
    },
  },
  methods: {
    stripHtml(html) {
      return String(html || "").replace(/<[^>]*>/g, " ")
    },
    /** Cek apakah index sedang aktif */
    isActive(index) {
      return this.activeIndex === index
    },
    /** Toggle accordion item */
    toggle(index) {
      this.activeIndex = this.activeIndex === index ? -1 : index
    },
    /** Reset pencarian */
    resetSearch() {
      this.query = ""
      this.activeIndex = 0
    },
    /** Klik topik di sidebar: buka item terkait lalu gulir ke posisinya. */
    focusTopic(index) {
      this.query = ""
      this.activeIndex = index
      this.$nextTick(() => {
        const el = document.getElementById(`faq-item-${index}`)
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
      })
    },
    /** Click splash screen to initialize FAQ */
    initFAQ() {
      this.showSplash = false
    },
  },
  mounted() {
    // Animasi splash screen: tampil 2 detik lalu menghilangkan
    this.splashTimer = setTimeout(() => {
      this.showSplash = false
    }, 2200)
  },
  beforeUnmount() {
    if (this.splashTimer) clearTimeout(this.splashTimer)
  },
}
</script>

<style scoped>
/* ============================================================
   Splash Screen Animasi
   ============================================================ */
.splash-screen {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(183, 255, 42, 0.18), transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(8, 8, 8, 0.9), #080808 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  color: #b7ff2a;
  overflow: hidden;
}

.splash-screen::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    radial-gradient(circle at 30% 30%, rgba(183, 255, 42, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 70% 70%, rgba(183, 255, 42, 0.05) 0%, transparent 50%);
  pointer-events: none;
  z-index: -1;
}

.splash-screen::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
      conic-gradient(from 0deg at 50% 50%, #b7ff2a, #00c853, #009645, #141414, #b7ff2a);
  animation: rotation 20s linear infinite;
  pointer-events: none;
  z-index: -1;
}

@keyframes rotation {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.splash-logo {
  width: 80px;
  height: 80px;
  margin-bottom: 24px;
  display: grid;
  place-items: center;
}

.splash-logo i {
  font-size: 4rem;
  animation: bounce 2s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.splash-subtitle {
  margin: 12px 0 4px;
  font-family: var(--mono);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #f7f7f2;
}

.splash-tagline {
  margin: 0;
  font-size: 0.94rem;
  color: #c8c8c0;
  opacity: 0.8;
}

/* ============================================================
   FAQ Section Dark Mode
   ============================================================ */
.faq-section {
  position: relative;
  padding-top: 80px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(8, 8, 8, 0.3), transparent 50%),
    radial-gradient(ellipse at 50% 100%, rgba(0, 32, 93, 0.15), transparent 50%);
  min-height: 100vh;
}

.faq-container {
  position: relative;
  z-index: 1;
}

/* Aksen dekoratif lembut di latar */
.faq-glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.faq-glow-left {
  width: 520px;
  height: 520px;
  top: -40px;
  left: -260px;
  background: radial-gradient(circle, rgba(183, 255, 42, 0.08), transparent 55%);
}

.faq-glow-right {
  width: 480px;
  height: 480px;
  right: -240px;
  bottom: -40px;
  background: radial-gradient(circle, rgba(8, 32, 93, 0.07), transparent 50%);
}

/* Kepala section + pencarian */
.faq-head {
  max-width: 760px;
  margin: 0 auto 50px;
  text-align: center;
}

.faq-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  padding: 8px 20px;
  border: 1px solid rgba(183, 255, 42, 0.2);
  border-radius: 50px;
  background: rgba(183, 255, 42, 0.05);
  color: #b7ff2a;
  font-family: var(--mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.faq-head h2 {
  margin-bottom: 12px;
  color: #f7f7f2;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
}

.faq-head > p {
  max-width: 640px;
  margin: 0 auto 30px;
  color: #c8c8c0;
  font-size: 0.98rem;
  line-height: 1.75;
}

.faq-search {
  display: flex;
  align-items: center;
  max-width: 640px;
  margin: 0 auto;
  padding: 8px 12px 8px 20px;
  border: 2px solid #f7f7f2;
  border-radius: 0;
  background: #141414;
  box-shadow: 5px 5px 0 #b7ff2a;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.faq-search:focus-within {
  border-color: #b7ff2a;
  box-shadow: 5px 5px 0 #b7ff2a, 0 0 0 4px rgba(183, 255, 42, 0.11), 0 16px 40px rgba(0, 32, 93, 0.1);
}

.faq-search > i {
  flex-shrink: 0;
  color: #b7ff2a;
  font-size: 1.05rem;
  width: 32px;
  text-align: center;
}

.faq-search input {
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  border: 0;
  outline: 0;
  background: transparent;
  color: #f7f7f2;
  font-size: 0.94rem;
}

.faq-search input::placeholder {
  color: #555;
}

.faq-search input::-webkit-search-cancel-button {
  display: none;
}

.faq-clear {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 0;
  background: #1b1b1b;
  border: 2px solid #f7f7f2;
  color: #b7ff2a;
  font-size: 0.82rem;
  transition: background 0.2s ease, color 0.2s ease;
}

.faq-clear:hover {
  background: #232323;
  color: #f7f7f2;
}

/* Daftar accordion */
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faq-item {
  overflow: hidden;
  border: 2px solid #f7f7f2;
  border-radius: 0;
  background: #141414;
  box-shadow: 5px 5px 0 #b7ff2a;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.faq-item:hover {
  transform: translate(-3px, -3px);
  box-shadow: 8px 8px 0 #b7ff2a;
}

.faq-item.open {
  border-color: #b7ff2a;
  background: #0e0e0e;
  box-shadow: 5px 5px 0 #b7ff2a;
}

.faq-question-wrap {
  margin: 0;
}

.faq-question {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 20px 24px;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.faq-question:focus-visible {
  outline: 2px solid #b7ff2a;
  outline-offset: -3px;
  border-radius: 0;
}

.faq-item-icon {
  flex: 0 0 44px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 0;
  background: #0e0e0e;
  border: 2px solid #080808;
  box-shadow: 3px 3px 0 #fff;
  color: #b7ff2a;
  font-size: 1.12rem;
  transition: background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}

.faq-item.open .faq-item-icon {
  background: #080808;
  border-color: #b7ff2a;
  box-shadow: 3px 3px 0 #fff;
  color: #b7ff2a;
}

.faq-item-icon i {
  font-size: 1.25rem;
}

.faq-item-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.faq-item-cat {
  color: #b7ff2a;
  font-family: var(--mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.faq-item-q {
  color: #f7f7f2;
  font-family: var(--heading-font);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.45;
}

.faq-toggle {
  flex: 0 0 36px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 0;
  background: #0e0e0e;
  border: 2px solid #080808;
  box-shadow: 3px 3px 0 #080808;
  color: #b7ff2a;
  font-size: 0.88rem;
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.faq-item.open .faq-toggle {
  transform: rotate(45deg);
  background: #080808;
  border-color: #b7ff2a;
  color: #b7ff2a;
}

/* Jawaban dengan animasi buka/tutup */
.faq-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.38s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-item.open .faq-answer {
  grid-template-rows: 1fr;
}

.faq-answer-inner {
  overflow: hidden;
}

.faq-answer-content {
  padding: 0 24px 24px;
  color: #c8c8c0;
  font-size: 0.94rem;
  line-height: 1.7;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 0.3s ease 0.05s, transform 0.3s ease 0.05s;
}

.faq-item.open .faq-answer-content {
  opacity: 1;
  transform: none;
}

.faq-results {
  margin: 16px 4px 0;
  color: #555;
  font-size: 0.84rem;
}

/* Empty state */
.faq-empty {
  padding: 48px 24px;
  border: 2px dashed #555;
  border-radius: 0;
  background: #141414;
  box-shadow: 5px 5px 0 #b7ff2a;
  text-align: center;
}

.faq-empty-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  margin: 0 auto 16px;
  border-radius: 0;
  background: #0e0e0e;
  border: 2px solid #080808;
  box-shadow: 3px 3px 0 #fff;
  color: #b7ff2a;
  font-size: 1.25rem;
}

.faq-empty h3 {
  margin: 8px 0 4px;
  color: #f7f7f2;
  font-size: 1.1rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.faq-empty p {
  max-width: 420px;
  margin: 0 auto 20px;
  color: #888;
  font-size: 0.92rem;
  line-height: 1.7;
}

.faq-empty-btn {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 0;
  background: #1b1b1b;
  border: 2px solid #f7f7f2;
  color: #b7ff2a;
  font-family: var(--mono);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  transition: background 0.2s ease, color 0.2s ease;
}

.faq-empty-btn:hover {
  background: #232323;
  color: #f7f7f2;
}

/* Sidebar */
.faq-side {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.faq-panel {
  padding: 24px;
  border: 2px solid #f7f7f2;
  border-radius: 0;
  background: #141414;
  box-shadow: 5px 5px 0 #b7ff2a;
}

.faq-panel-title {
  margin: 0 0 16px;
  color: #8a93a6;
  font-family: var(--mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.faq-topic {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: #f7f7f2;
  font-family: var(--heading-font);
  font-size: 0.94rem;
  font-weight: 500;
  text-align: left;
  transition: background 0.2s ease, color 0.2s ease;
}

.faq-topic:hover,
.faq-topic.active {
  background: rgba(183, 255, 42, 0.08);
  color: #b7ff2a;
}

.faq-topic-icon {
  flex: 0 0 36px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 0;
  background: #0e0e0e;
  border: 2px solid #080808;
  box-shadow: 3px 3px 0 #080808;
  color: #b7ff2a;
  font-size: 0.85rem;
  transition: background 0.2s ease, color 0.2s ease;
}

.faq-topic:hover .faq-topic-icon,
.faq-topic.active .faq-topic-icon {
  background: #080808;
  border-color: #b7ff2a;
  color: #b7ff2a;
}

.faq-topic-arrow {
  margin-left: auto;
  color: #b7ff2a;
  font-size: 0.78rem;
  opacity: 0.45;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.faq-topic:hover .faq-topic-arrow,
.faq-topic.active .faq-topic-arrow {
  transform: translateX(3px);
  opacity: 1;
}

/* Kartu bantuan */
.faq-support {
  position: relative;
  overflow: hidden;
  padding: 28px 32px;
  border-radius: 0;
  background: #0e0e0e;
  border: 2px solid #080808;
  box-shadow: 5px 5px 0 #b7ff2a;
  color: #f7f7f2;
}

.faq-support::before {
  content: "";
  position: absolute;
  top: -80px;
  right: -80px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(183, 255, 42, 0.4), transparent 65%);
  pointer-events: none;
}

.faq-support::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px);
  background-size: 20px 20px;
  -webkit-mask-image: linear-gradient(135deg, transparent 40%, #000 100%);
  mask-image: linear-gradient(135deg, transparent 40%, #000 100%);
  pointer-events: none;
}

.faq-support > * {
  position: relative;
  z-index: 1;
}

.faq-support-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  margin-bottom: 20px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 0;
  background: #0b0b0b;
  color: #b7ff2a;
  font-size: 1.3rem;
}

.faq-support h3 {
  margin: 0 0 12px;
  color: #fff;
  font-size: 1.25rem;
  font-weight: 700;
}

.faq-support > p {
  margin: 0 0 20px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  line-height: 1.7;
}

.faq-support-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 14px 20px;
  border-radius: 0;
  font-family: var(--heading-font);
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.faq-support-btn + .faq-support-btn {
  margin-top: 12px;
}

.faq-support-primary {
  background: #141414;
  color: #b7ff2a;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

.faq-support-primary i {
  color: #b7ff2a;
}

.faq-support-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.24);
}

.faq-support-ghost {
  border: 2px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.03);
  color: #fff;
}

.faq-support-ghost:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.faq-support-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px dashed #333;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.78rem;
}

.faq-support-meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.faq-support-meta i {
  color: #b7ff2a;
}

.faq-support-meta strong {
  color: #f7f7f2;
  font-weight: 600;
}

@media (max-width: 991.98px) {
  .faq-section {
    padding-top: 64px;
  }

  .faq-head {
    margin-bottom: 40px;
  }
}

@media (max-width: 575.98px) {
  .faq-question {
    gap: 12px;
    padding: 16px;
  }

  .faq-item-icon {
    flex-basis: 38px;
    width: 38px;
    height: 38px;
    border-radius: 0;
    font-size: 1rem;
  }

  .faq-item-q {
    font-size: 0.94rem;
  }

  .faq-answer-content {
    padding: 0 16px 18px;
    font-size: 0.92rem;
  }

  .faq-search input {
    font-size: 16px;
  }

  .faq-support {
    padding: 24px 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-item,
  .faq-answer,
  .faq-answer-content,
  .faq-toggle,
  .faq-item-icon,
  .faq-topic,
  .faq-topic-icon,
  .faq-topic-arrow,
  .faq-support-btn,
  .faq-empty-btn {
    transition: none;
  }
}
</style>