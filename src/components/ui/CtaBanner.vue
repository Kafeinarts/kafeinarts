<template>
  <!-- CtaBanner: banner ajakan bertindak di bawah halaman (reusable) -->
  <div class="cta-banner" data-aos="fade-up">
    <h3>{{ title }}</h3>
    <p>{{ desc }}</p>
    <div class="d-flex flex-wrap justify-content-center gap-3">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "CtaBanner",
  props: {
    title: { type: String, required: true },
    desc: { type: String, default: "" },
  },
}
</script>

<style scoped>
.cta-banner {
  text-align: center;
  background: #b7ff2a;
  color: #080808;
  border: 2px solid #b7ff2a;
  box-shadow: 8px 8px 0 #fff;
  border-radius: 0;
  padding: clamp(28px, 5vw, 48px);
}

.cta-banner h3 {
  color: #080808;
  font-size: clamp(1.2rem, 3vw, 1.6rem);
  margin-bottom: 12px;
}

.cta-banner p {
  max-width: 640px;
  margin: 0 auto 22px;
  opacity: 0.9;
}
</style>
