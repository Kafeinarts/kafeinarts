<template>
  <div class="mobile-gestures" aria-hidden="false">
    <!-- Edge rails: petunjuk gesture geser kanan / geser kiri -->
    <button
      type="button"
      class="edge-rail edge-rail-left"
      aria-label="Geser kanan atau ketuk untuk membuka menu"
      @click="openMenu"
    >
      <span class="mono">MENU</span>
    </button>
    <button
      type="button"
      class="edge-rail edge-rail-right"
      aria-label="Geser kiri atau ketuk untuk membuka quick order"
      @click="openQuick"
    >
      <span class="mono">ORDER</span>
    </button>

    <div class="gesture-hint mono" aria-hidden="true">
      <span>→ MENU</span><span class="hint-sep">·</span><span>ORDER ←</span><span class="hint-sep">·</span><span>↕ SCROLL</span>
    </div>

    <!-- Backdrop untuk quick order -->
    <transition name="brutal-fade">
      <div v-if="quickOpen" class="quick-backdrop" @click="closeQuick"></div>
    </transition>

    <!-- Quick Order drawer (masuk dari kanan) -->
    <transition name="brutal-slide-right">
      <aside
        v-if="quickOpen"
        class="quick-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickOrderTitle"
      >
        <div class="quick-head">
          <div>
            <span class="mono quick-kicker">// QUICK ORDER</span>
            <h2 id="quickOrderTitle">PESAN CEPAT</h2>
          </div>
          <button type="button" class="quick-close" aria-label="Tutup quick order" @click="closeQuick">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <form class="quick-body" @submit.prevent="sendWhatsApp">
          <label class="quick-label mono" for="quick-product">PILIH PRODUK</label>
          <select id="quick-product" v-model="selectedSlug" class="quick-input" required>
            <option v-for="p in products" :key="p.slug" :value="p.slug">
              {{ p.name }}
            </option>
          </select>

          <label class="quick-label mono" for="quick-name">NAMA (OPSIONAL)</label>
          <input
            id="quick-name"
            v-model.trim="name"
            type="text"
            class="quick-input"
            placeholder="Nama Anda"
          />

          <label class="quick-label mono" for="quick-note">CATATAN SINGKAT</label>
          <textarea
            id="quick-note"
            v-model.trim="note"
            rows="3"
            class="quick-input"
            placeholder="Kebutuhan / estimasi waktu..."
          ></textarea>

          <a :href="waMessageUrl" target="_blank" rel="noopener noreferrer" class="quick-wa" @click="closeQuick">
            <i class="bi bi-whatsapp"></i><span>Order via WhatsApp</span><i class="bi bi-arrow-up-right"></i>
          </a>
          <button type="button" class="quick-wizard" @click="goWizard">
            <span>Wizard Order Lengkap</span><i class="bi bi-arrow-right"></i>
          </button>
          <a :href="confirmUrl" target="_blank" rel="noopener noreferrer" class="quick-confirm mono" @click="closeQuick">
            <i class="bi bi-check2-circle"></i> Konfirmasi ke {{ wa.display }}
          </a>
        </form>
      </aside>
    </transition>
  </div>
</template>

<script>
import { siteData } from "@/data/siteData"
import { getPrimaryWhatsApp, buildWaUrl, buildProductCtaMessage } from "@/utils/whatsapp"

export default {
  name: "MobileGestures",
  data() {
    const wa = getPrimaryWhatsApp()
    return {
      products: siteData.products,
      selectedSlug: (siteData.products[0] && siteData.products[0].slug) || "",
      name: "",
      note: "",
      quickOpen: false,
      wa,
      touch: null,
    }
  },
  computed: {
    selectedProduct() {
      return this.products.find((p) => p.slug === this.selectedSlug) || this.products[0] || {}
    },
    confirmUrl() {
      return buildWaUrl(
        this.wa.wa,
        "Halo Kafeinarts, saya ingin konfirmasi pesanan / jadwal konsultasi melalui website."
      )
    },
    waMessageUrl() {
      const productName = this.selectedProduct.name || "Produk Kafeinarts"
      let note = this.note
      if (this.name) note = `Nama: ${this.name}${note ? "\n" + note : ""}`
      return buildWaUrl(
        this.wa.wa,
        buildProductCtaMessage({ productName, intent: "order", note })
      )
    },
  },
  watch: {
    quickOpen(open) {
      document.body.classList.toggle("quick-order-active", open)
      if (open) {
        window.dispatchEvent(new CustomEvent("kafeinarts:menu", { detail: { open: false } }))
      }
    },
    $route() {
      if (this.quickOpen) this.closeQuick()
    },
  },
  mounted() {
    window.addEventListener("kafeinarts:quick-order", this.onQuickOrderEvent)
    window.addEventListener("kafeinarts:menu", this.onMenuEvent)
    window.addEventListener("touchstart", this.onTouchStart, { passive: true })
    window.addEventListener("touchmove", this.onTouchMove, { passive: false })
    window.addEventListener("touchend", this.onTouchEnd, { passive: true })
    window.addEventListener("touchcancel", this.onTouchCancel, { passive: true })
  },
  beforeUnmount() {
    window.removeEventListener("kafeinarts:quick-order", this.onQuickOrderEvent)
    window.removeEventListener("kafeinarts:menu", this.onMenuEvent)
    window.removeEventListener("touchstart", this.onTouchStart)
    window.removeEventListener("touchmove", this.onTouchMove)
    window.removeEventListener("touchend", this.onTouchEnd)
    window.removeEventListener("touchcancel", this.onTouchCancel)
    document.body.classList.remove("quick-order-active")
  },
  methods: {
    isMobile() {
      return window.innerWidth <= 1199
    },
    isMenuOpen() {
      return document.body.classList.contains("mobile-nav-active")
    },
    onQuickOrderEvent(e) {
      if (e && e.detail && e.detail.open) this.openQuick()
      else this.closeQuick()
    },
    onMenuEvent(e) {
      if (e && e.detail && e.detail.open && this.quickOpen) this.closeQuick()
    },
    openMenu() {
      if (!this.isMobile()) return
      if (this.quickOpen) this.closeQuick()
      window.dispatchEvent(new CustomEvent("kafeinarts:menu", { detail: { open: true } }))
    },
    openQuick() {
      if (!this.isMobile()) return
      if (this.isMenuOpen()) {
        window.dispatchEvent(new CustomEvent("kafeinarts:menu", { detail: { open: false } }))
      }
      this.quickOpen = true
    },
    closeQuick() {
      this.quickOpen = false
    },
    goWizard() {
      this.closeQuick()
      this.$router.push({ name: "order", query: { product: this.selectedSlug } })
    },
    sendWhatsApp() {
      window.open(this.waMessageUrl, "_blank", "noopener")
      this.closeQuick()
    },
    isInteractiveTarget(el) {
      if (!el || !el.closest) return false
      if (el.closest(".edge-rail, .gesture-hint")) return false
      return Boolean(
        el.closest(
          "input, textarea, select, button, a, .swiper, .swiper-slide, .lightbox-base, .modal, [data-no-gesture]"
        )
      )
    },
    onTouchStart(e) {
      if (!this.isMobile() || !e.touches || e.touches.length !== 1) {
        this.touch = null
        return
      }
      const t = e.touches[0]
      this.touch = {
        x: t.clientX,
        y: t.clientY,
        startX: t.clientX,
        startY: t.clientY,
        time: Date.now(),
        decided: false,
        interactive: this.isInteractiveTarget(e.target),
      }
    },
    onTouchMove(e) {
      if (!this.touch || !this.isMobile() || !e.touches || e.touches.length !== 1) return
      const t = e.touches[0]
      const dx = t.clientX - this.touch.startX
      const dy = t.clientY - this.touch.startY
      this.touch.x = t.clientX
      this.touch.y = t.clientY

      // Vertikal: biarkan browser melakukan scroll atas/bawah seperti biasa.
      if (Math.abs(dy) > Math.abs(dx)) return
      if (Math.abs(dx) < 18) return
      if (this.touch.interactive) return

      const w = window.innerWidth
      const leftZone = this.touch.startX <= Math.min(88, w * 0.24)
      const rightZone = this.touch.startX >= w - Math.min(88, w * 0.24)
      const menuOpen = this.isMenuOpen()
      const quickOpen = this.quickOpen

      // Arah horizontal yang dikenali (geser kanan / geser kiri)
      const swipeRight = dx > 0
      const swipeLeft = dx < 0
      const valid =
        (swipeRight && (leftZone || quickOpen)) ||
        (swipeLeft && (rightZone || menuOpen))

      if (valid && e.cancelable) e.preventDefault()
      if (valid) this.touch.decided = true
    },
    onTouchEnd() {
      const s = this.touch
      this.touch = null
      if (!s || !this.isMobile() || s.decided === false || s.interactive) return

      const dx = s.x - s.startX
      const dy = s.y - s.startY
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.3) return
      if (Date.now() - s.time > 900) return

      const w = window.innerWidth
      const leftZone = s.startX <= Math.min(88, w * 0.24)
      const rightZone = s.startX >= w - Math.min(88, w * 0.24)

      // Geser kanan: buka menu (atau tutup quick order)
      if (dx > 0) {
        if (this.quickOpen) this.closeQuick()
        else if (leftZone) this.openMenu()
        return
      }
      // Geser kiri: buka quick order (atau tutup menu)
      if (dx < 0) {
        if (this.isMenuOpen()) {
          window.dispatchEvent(new CustomEvent("kafeinarts:menu", { detail: { open: false } }))
        } else if (rightZone) {
          this.openQuick()
        }
      }
    },
    onTouchCancel() {
      this.touch = null
    },
  },
}
</script>

<style scoped>
.mobile-gestures {
  display: none;
}
@media (max-width: 1199px) {
  .mobile-gestures {
    display: block;
  }
  .edge-rail {
    position: fixed;
    top: 45%;
    transform: translateY(-50%);
    z-index: 950;
    width: 18px;
    height: 96px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #080808;
    border: 2px solid #b7ff2a;
    color: #b7ff2a;
    cursor: pointer;
    box-shadow: 2px 2px 0 #fff;
  }
  .edge-rail span {
    writing-mode: vertical-rl;
    font-size: 0.55rem;
    font-weight: 700;
    letter-spacing: 0.18em;
  }
  .edge-rail-left {
    left: 0;
    border-left: 0;
    border-radius: 0 3px 3px 0;
  }
  .edge-rail-right {
    right: 0;
    border-right: 0;
    border-radius: 3px 0 0 3px;
  }
  .edge-rail:active {
    background: #b7ff2a;
    color: #080808;
  }
  .gesture-hint {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    position: fixed;
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 940;
    background: #080808;
    border: 1px solid #b7ff2a;
    box-shadow: 2px 2px 0 #fff;
    padding: 0.25rem 0.55rem;
    font-size: 0.53rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #b7ff2a;
    white-space: nowrap;
    pointer-events: none;
  }
  .hint-sep { color: #666 }
  .quick-backdrop {
    position: fixed;
    inset: 0;
    z-index: 10020;
    background: rgba(0, 0, 0, 0.74);
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
  }
  .quick-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 10030;
    width: min(90vw, 380px);
    background: #0c0c0c;
    border-left: 2px solid #b7ff2a;
    box-shadow: -8px 0 0 rgba(183, 255, 42, 0.18);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .quick-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.1rem 1.2rem;
    background: #b7ff2a;
    color: #080808;
    border-bottom: 2px solid #fff;
  }
  .quick-kicker {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.14em;
  }
  .quick-head h2 {
    margin: 0.25rem 0 0;
    font-size: 1.55rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    color: #080808;
  }
  .quick-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: #080808;
    border: 2px solid #080808;
    color: #b7ff2a;
    cursor: pointer;
    flex-shrink: 0;
  }
  .quick-body {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    padding: 1.25rem;
  }
  .quick-label {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: #b7ff2a;
    margin-top: 0.35rem;
  }
  .quick-input {
    width: 100%;
    padding: 0.7rem 0.85rem;
    background: #141414;
    border: 2px solid #f7f7f2;
    border-radius: 0;
    color: #f7f7f2;
    font-family: var(--font);
    font-size: 0.9rem;
  }
  .quick-input:focus {
    outline: none;
    border-color: #b7ff2a;
    box-shadow: 3px 3px 0 #b7ff2a;
  }
  .quick-wa,
  .quick-wizard {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    width: 100%;
    padding: 0.85rem 1rem;
    margin-top: 0.6rem;
    border: 2px solid #b7ff2a;
    border-radius: 0;
    font-family: var(--font);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
  }
  .quick-wa {
    background: #b7ff2a;
    color: #080808;
    box-shadow: 4px 4px 0 #fff;
  }
  .quick-wizard {
    background: #0e0e0e;
    color: #f7f7f2;
    border-color: #f7f7f2;
  }
  .quick-confirm {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    margin-top: 0.4rem;
    padding: 0.6rem;
    color: #b7ff2a;
    text-decoration: none;
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    border: 1px dashed #555;
  }
}
.brutal-fade-enter-active,
.brutal-fade-leave-active { transition: opacity 0.2s ease; }
.brutal-fade-enter-from,
.brutal-fade-leave-to { opacity: 0; }
.brutal-slide-right-enter-active,
.brutal-slide-right-leave-active { transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1); }
.brutal-slide-right-enter-from,
.brutal-slide-right-leave-to { transform: translateX(100%); }
</style>
