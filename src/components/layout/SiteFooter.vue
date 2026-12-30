<template>
  <footer id="footer" class="footer">
    <!-- Newsletter -->
    <div class="footer-newsletter">
      <div class="container">
        <div class="newsletter-grid">
          <div>
            <span class="mono newsletter-kicker">// STAY IN THE LOOP</span>
            <h3>{{ $t('footer.newsletterTitle') }}</h3>
            <p>{{ $t('footer.newsletterDesc') }}</p>
          </div>
          <form class="php-email-form" @submit.prevent="subscribe">
            <div class="newsletter-form" v-show="!subscribed">
              <input
                v-model="email"
                type="email"
                name="email"
                :placeholder="$t('footer.newsletterPlaceholder')"
                required
              />
              <input type="submit" :value="$t('footer.newsletterButton')" />
            </div>
            <div class="loading" v-if="loading" :style="{ display: 'block' }">{{ $t('footer.loading') }}</div>
            <div class="error-message" v-if="error" :style="{ display: 'block' }">{{ error }}</div>
            <div class="sent-message" v-if="subscribed" :style="{ display: 'block' }">
              {{ $t('footer.subscribeSuccess') }}
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Main Footer -->
    <div class="container footer-top">
      <div class="footer-grid">
        <div class="footer-about">
          <router-link :to="{ name: 'home' }" class="footer-brand">
            <span class="footer-logo">&lt;/&gt;</span>
            <span class="sitename">KAFEIN<span>ARTS</span></span>
          </router-link>
          <p class="footer-tagline mono">IT SOLUTION · WEB · SOFTWARE ENGINEERING</p>
          <div class="footer-contact pt-2">
            <p v-for="(line, i) in data.about.address" :key="i">{{ line }}</p>
            <p class="mt-3"><strong>{{ $t('common.phone') }}</strong> <a :href="waUrl" target="_blank" rel="noopener">{{ data.about.phone }}</a></p>
            <p><strong>{{ $t('common.email') }}</strong> <span>{{ data.about.email }}</span></p>
          </div>
        </div>

        <div class="footer-links">
          <h3>{{ $t('footer.usefulLinks') }}</h3>
          <ul>
            <li v-for="link in data.links.useful" :key="link.label">
              <i class="bi bi-arrow-right"></i>
              <router-link :to="link.to">{{ $t(link.i18nKey || link.label) }}</router-link>
            </li>
          </ul>
        </div>

        <div class="footer-links">
          <h3>{{ $t('footer.ourProducts') }}</h3>
          <ul>
            <li v-for="link in data.links.services" :key="link.label">
              <i class="bi bi-arrow-right"></i>
              <router-link :to="link.to">{{ $t(link.i18nKey || link.label) }}</router-link>
            </li>
          </ul>
        </div>

        <div class="footer-links">
          <h3>{{ $t('footer.support') }}</h3>
          <ul>
            <li v-for="link in data.links.support" :key="link.label">
              <i class="bi bi-arrow-right"></i>
              <router-link :to="link.to">{{ $t(link.i18nKey || link.label) }}</router-link>
            </li>
          </ul>
        </div>

        <div>
          <h3>{{ $t('footer.followUs') }}</h3>
          <div class="social-links">
            <a v-for="s in data.social" :key="s.icon" :href="s.href" :aria-label="s.label || s.icon" target="_blank" rel="noopener">
              <i class="bi" :class="s.icon"></i>
            </a>
          </div>
          <router-link :to="{ name: 'order' }" class="footer-cta">
            <span>Mulai Proyek</span><i class="bi bi-arrow-up-right"></i>
          </router-link>
        </div>
      </div>
    </div>

    <div class="container copyright">
      <div class="copyright-inner">
        <p>
          &copy; {{ data.copyright.year }} <strong>{{ data.copyright.brand }}</strong> —
          {{ $t('footer.copyrightNote') }}
        </p>
        <span class="mono">BUILT WITH CODE &amp; CAFFEINE</span>
      </div>
    </div>
  </footer>
</template>

<script>
import { siteData } from "@/data/siteData"
import { getPrimaryWhatsApp, buildWaUrl } from "@/utils/whatsapp"

export default {
  name: "SiteFooter",
  data() {
    const wa = getPrimaryWhatsApp()
    return {
      data: siteData.footer,
      waUrl: buildWaUrl(wa.wa, "Halo Kafeinarts, saya ingin menghubungi tim Anda."),
      email: "",
      loading: false,
      subscribed: false,
      error: "",
    }
  },
  methods: {
    subscribe() {
      this.error = ""
      if (!this.email || !/^\S+@\S+\.\S+$/.test(this.email)) {
        this.error = this.$t("footer.invalidEmail")
        return
      }
      this.loading = true
      setTimeout(() => {
        this.loading = false
        this.subscribed = true
        this.email = ""
      }, 500)
    },
  },
}
</script>

<style scoped>
.footer { background: #050505; color: #f7f7f2; }
.footer-newsletter {
  background: #b7ff2a; color: #080808;
  border-bottom: 2px solid #b7ff2a; padding: 4rem 0;
  background-image: linear-gradient(rgba(8,8,8,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(8,8,8,.07) 1px,transparent 1px);
  background-size: 36px 36px;
}
.newsletter-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; align-items: end }
.newsletter-kicker { font-size: .68rem; font-weight: 700; letter-spacing: .14em; color: #080808 }
.footer-newsletter h3 {
  margin: .6rem 0 .5rem; color: #080808 !important;
  font-size: clamp(2rem, 6vw, 3.4rem); font-weight: 700; line-height: .95; letter-spacing: -.035em; text-transform: uppercase;
}
.footer-newsletter p { margin: 0; color: #080808 !important; max-width: 520px; font-size: .9rem }
.newsletter-form { display: flex; flex-direction: column; gap: .6rem }
.newsletter-form input[type="email"] {
  flex: 1; padding: .9rem 1rem; background: #080808 !important; border: 2px solid #080808 !important;
  color: #fff !important; border-radius: 0 !important; box-shadow: 4px 4px 0 #fff; font-family: var(--font);
}
.newsletter-form input[type="submit"] {
  padding: .9rem 1.5rem; background: #080808 !important; color: #b7ff2a !important;
  border: 2px solid #080808 !important; border-radius: 0 !important;
  box-shadow: 4px 4px 0 #fff; font-family: var(--mono); font-weight: 700; text-transform: uppercase; cursor: pointer;
}
.newsletter-form input[type="submit"]:hover { background: #fff !important; color: #080808 !important }
.footer-top { padding: 4.5rem 0 3.5rem }
.footer-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2.5rem }
.footer-brand { display: inline-flex; align-items: center; gap: .7rem; text-decoration: none }
.footer-logo {
  display: inline-flex; align-items: center; justify-content: center; padding: .35rem .55rem;
  background: #b7ff2a; border: 2px solid #b7ff2a; color: #080808;
  font-family: var(--mono); font-weight: 700; font-size: .8rem;
}
.footer-brand .sitename { font-size: 1.55rem; font-weight: 700; letter-spacing: -.02em; color: #f7f7f2 !important; text-transform: uppercase }
.footer-brand .sitename span { color: #080808; background: #b7ff2a; padding: 0 .25em; margin-left: 2px }
.footer-tagline { font-size: .62rem; font-weight: 700; letter-spacing: .12em; color: #b7ff2a; margin: .9rem 0 1.2rem }
.footer-contact p { color: #b8b8b0; font-size: .88rem; margin-bottom: .4rem }
.footer-contact strong { color: #f7f7f2; display: inline-block; min-width: 68px }
.footer-contact a { color: #b7ff2a !important; text-decoration: none; font-weight: 700 }
.footer h3 {
  color: #b7ff2a !important; font-family: var(--mono); font-size: .72rem;
  font-weight: 700; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 1.2rem;
}
.footer-links ul { list-style: none; padding: 0; margin: 0 }
.footer-links ul li { margin-bottom: .7rem }
.footer-links ul i { color: #b7ff2a; margin-right: .5rem; font-size: .7rem }
.footer-links ul a { color: #e8e8e0 !important; text-decoration: none; font-size: .88rem; transition: color .15s }
.footer-links ul a:hover { color: #b7ff2a !important }
.social-links { display: flex; flex-wrap: wrap; gap: .6rem }
.social-links a {
  display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px;
  border: 2px solid #b7ff2a !important; border-radius: 0 !important; color: #b7ff2a !important;
  transition: background .15s, color .15s, transform .15s;
}
.social-links a:hover { background: #b7ff2a; color: #080808 !important; transform: translate(-2px,-2px) }
.footer-cta {
  display: inline-flex; align-items: center; gap: .6rem; margin-top: 1.5rem;
  padding: .7rem 1rem; background: #b7ff2a; border: 2px solid #b7ff2a;
  color: #080808 !important; text-decoration: none; font-family: var(--mono); font-size: .68rem; font-weight: 700; text-transform: uppercase;
  box-shadow: 4px 4px 0 #fff;
}
.footer-cta:hover { background: #fff; border-color: #fff; transform: translate(-2px,-2px) }
.copyright { border-top: 1px solid #2a2a2a; padding: 1.5rem 0 }
.copyright-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem }
.copyright p { margin: 0; color: #888; font-size: .8rem }
.copyright strong { color: #b7ff2a }
.copyright .mono { font-size: .62rem; font-weight: 700; letter-spacing: .12em; color: #777 }
@media (min-width: 640px) { .newsletter-form { flex-direction: row } }
@media (min-width: 900px) { .footer-grid { grid-template-columns: 1.6fr repeat(4, .8fr); gap: 2rem } }
</style>
