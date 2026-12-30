<template>
  <header id="header" class="header d-flex align-items-center fixed-top">
    <div class="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
      <router-link :to="{ name: 'home' }" class="logo d-flex align-items-center me-auto" @click="closeMobileNav">
        <span class="logo-mark" aria-hidden="true">&lt;/&gt;</span>
        <span class="sitename">KAFEIN<span>ARTS</span></span>
      </router-link>

      <nav id="navmenu" class="navmenu">
        <div class="drawer-head d-xl-none">
          <span class="mono">// NAVIGASI</span>
          <button type="button" class="drawer-close" aria-label="Tutup menu" @click="toggleMobileNav">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <ul>
          <li v-for="item in primaryNav" :key="item.label">
            <router-link
              :to="item.to"
              :class="{ active: $route.name === item.to.name }"
              @click="closeMobileNav"
            >
              {{ item.label }}
            </router-link>
          </li>

          <!-- Dropdown Produk -->
          <li class="dropdown">
            <a
              href="#"
              class="dropdown-toggle"
              :class="{ active: isProductArea }"
              aria-haspopup="true"
              :aria-expanded="mobileProductsOpen ? 'true' : 'false'"
              @click.prevent="onDropdownClick"
            >
              Produk <i class="bi bi-chevron-down toggle-dropdown"></i>
            </a>
            <ul :class="{ 'dropdown-active': mobileProductsOpen }">
              <li v-for="product in products" :key="product.slug">
                <router-link :to="{ name: `product-${product.slug}` }" @click="closeMobileNav">
                  <i class="bi me-2" :class="product.icon"></i>{{ product.name }}
                </router-link>
              </li>
              <li class="dropdown-divider-item">
                <router-link :to="{ name: 'products' }" @click="closeMobileNav">
                  <i class="bi bi-grid me-2"></i>Lihat Semua Produk
                </router-link>
              </li>
            </ul>
          </li>

          <li v-for="item in tailNav" :key="item.label">
            <router-link
              :to="item.to"
              :class="{ active: $route.name === item.to.name }"
              @click="closeMobileNav"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
        <div class="drawer-foot d-xl-none">
          <button type="button" class="drawer-quick-btn" @click="openQuickOrder">
            <i class="bi bi-lightning-charge"></i> Quick Order
          </button>
          <a :href="waUrl" target="_blank" rel="noopener noreferrer" class="drawer-wa-btn">
            <i class="bi bi-whatsapp"></i> Chat WA
          </a>
        </div>
        <i
          class="mobile-nav-toggle d-xl-none"
          :class="mobileOpen ? 'bi bi-x' : 'bi bi-list'"
          role="button"
          aria-label="Buka menu navigasi"
          @click="toggleMobileNav"
        ></i>
      </nav>

      <div class="header-actions d-flex align-items-center gap-2">
        <button
          type="button"
          class="header-quick d-xl-none"
          aria-label="Buka quick order"
          @click="openQuickOrder"
        >
          <i class="bi bi-lightning-charge"></i>
        </button>
        <a :href="waUrl" target="_blank" rel="noopener noreferrer" class="header-wa" aria-label="Chat WhatsApp Kafeinarts">
          <i class="bi bi-whatsapp"></i>
        </a>
        <router-link :to="{ name: 'order' }" class="btn-getstarted d-none d-lg-inline-flex" @click="closeMobileNav">
          <span>Mulai Proyek</span><i class="bi bi-arrow-up-right"></i>
        </router-link>
      </div>
    </div>
  </header>
</template>

<script>
import { siteData } from "@/data/siteData"
import { getPrimaryWhatsApp, buildWaUrl } from "@/utils/whatsapp"

export default {
  name: "SiteHeader",
  data() {
    const nav = siteData.nav
    const productIndex = nav.findIndex((item) => item.dropdown === "products")
    return {
      brand: siteData.brand,
      products: siteData.products,
      primaryNav: productIndex > 0 ? nav.slice(0, productIndex) : nav.filter((i) => !i.dropdown),
      tailNav: productIndex >= 0 ? nav.slice(productIndex + 1) : [],
      mobileOpen: false,
      mobileProductsOpen: false,
      waUrl: buildWaUrl(getPrimaryWhatsApp().wa, "Halo Kafeinarts, saya ingin konsultasi proyek."),
    }
  },
  computed: {
    isProductArea() {
      const name = String(this.$route.name || "")
      return name.startsWith("product") || name === "products"
    },
  },
  watch: {
    $route() {
      if (this.mobileOpen) this.toggleMobileNav()
    },
  },
  mounted() {
    this.toggleScrolled()
    window.addEventListener("scroll", this.toggleScrolled, { passive: true })
    window.addEventListener("kafeinarts:menu", this.onMenuEvent)
    window.addEventListener("kafeinarts:quick-order", this.onQuickOrderEvent)
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.toggleScrolled)
    window.removeEventListener("kafeinarts:menu", this.onMenuEvent)
    window.removeEventListener("kafeinarts:quick-order", this.onQuickOrderEvent)
    document.body.classList.remove("scrolled", "mobile-nav-active")
  },
  methods: {
    onMenuEvent(e) {
      const shouldOpen = Boolean(e && e.detail && e.detail.open)
      if (shouldOpen && !this.mobileOpen) this.toggleMobileNav()
      if (!shouldOpen && this.mobileOpen) this.toggleMobileNav()
    },
    onQuickOrderEvent(e) {
      if (e && e.detail && e.detail.open && this.mobileOpen) this.toggleMobileNav()
    },
    openQuickOrder() {
      if (this.mobileOpen) this.toggleMobileNav()
      window.dispatchEvent(new CustomEvent("kafeinarts:quick-order", { detail: { open: true } }))
    },
    onDropdownClick() {
      if (window.innerWidth < 1200) {
        this.mobileProductsOpen = !this.mobileProductsOpen
      } else {
        this.$router.push({ name: "products" })
      }
    },
    closeMobileNav() {
      this.mobileProductsOpen = false
      if (this.mobileOpen) this.toggleMobileNav()
    },
    toggleScrolled() {
      document.body.classList.toggle("scrolled", window.scrollY > 100)
    },
    toggleMobileNav() {
      this.mobileOpen = !this.mobileOpen
      this.mobileProductsOpen = false
      document.body.classList.toggle("mobile-nav-active", this.mobileOpen)
      window.dispatchEvent(new CustomEvent("kafeinarts:menu", { detail: { open: this.mobileOpen } }))
    },
  },
}
</script>

<style scoped>
.logo {
  text-decoration: none;
}
.logo-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem 0.55rem;
  background: #b7ff2a;
  border: 2px solid #b7ff2a;
  box-shadow: 3px 3px 0 #fff;
  font-family: var(--mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: #080808;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.logo:hover .logo-mark {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 #fff;
}
.header-actions {
  z-index: 3;
}
.header-wa,
.header-quick {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 2px solid #b7ff2a;
  background: #0e0e0e;
  box-shadow: 3px 3px 0 #fff;
  color: #b7ff2a;
  font-size: 1.1rem;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease;
}
.header-quick {
  border-color: #f7f7f2;
  box-shadow: 3px 3px 0 #b7ff2a;
  color: #f7f7f2;
}
.header-wa:hover,
.header-quick:hover {
  background: #b7ff2a;
  color: #080808;
  transform: translate(-2px, -2px);
}
.header :deep(.btn-getstarted) {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font);
}
.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.1rem;
  border-bottom: 2px solid #b7ff2a;
  font-family: var(--mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #b7ff2a;
}
.drawer-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  background: #b7ff2a;
  border: 2px solid #b7ff2a;
  color: #080808;
  cursor: pointer;
  font-size: 0.9rem;
}
.drawer-foot {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1rem 1.1rem 1.4rem;
  border-top: 2px solid #b7ff2a;
}
.drawer-quick-btn,
.drawer-wa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.75rem 1rem;
  font-family: var(--mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
}
.drawer-quick-btn {
  background: #b7ff2a;
  border: 2px solid #b7ff2a;
  box-shadow: 3px 3px 0 #fff;
  color: #080808;
}
.drawer-wa-btn {
  background: #0e0e0e;
  border: 2px solid #f7f7f2;
  color: #f7f7f2;
}
</style>
