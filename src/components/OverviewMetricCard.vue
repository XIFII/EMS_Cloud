<template>
  <section class="metric-card" :class="`is-${tone}`">
    <div class="metric-card__title">{{ title }}</div>
    <div class="metric-card__value">{{ value }}</div>
    <div class="metric-card__hint">{{ hint }}</div>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  hint: {
    type: String,
    default: ''
  },
  tone: {
    type: String,
    default: 'blue'
  }
})
</script>

<style scoped>
.metric-card {
  position: relative;
  overflow: hidden;
  padding: 18px 18px 16px;
  border: 1px solid #e8edf7;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff 0%, #fbfcff 100%);
  box-shadow: var(--shadow-card);
}

.metric-card::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 86px;
  height: 86px;
  border-radius: 50%;
  transform: translate(26px, -30px);
  opacity: 0.12;
}

.metric-card.is-blue::after {
  background: #2a6aec;
}

.metric-card.is-green::after {
  background: #18b579;
}

.metric-card.is-amber::after {
  background: #f59e0b;
}

.metric-card.is-red::after {
  background: #ef4444;
}

.metric-card__title {
  color: #7b879d;
  font-size: 13px;
}

.metric-card__value {
  margin-top: 12px;
  color: #23304a;
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
}

.metric-card__hint {
  margin-top: 10px;
  color: #8b96aa;
  font-size: 12px;
}
</style>
