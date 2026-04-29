<template>
  <span class="status-badge" :class="`is-${tone}`">{{ label }}</span>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  tone: {
    type: String,
    default: 'blue'
  }
})
</script>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 24px;
  padding: 0 10px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.status-badge.is-blue {
  background: rgba(42, 106, 236, 0.08);
  border-color: rgba(42, 106, 236, 0.18);
  color: #2a6aec;
}

.status-badge.is-green {
  background: rgba(24, 181, 121, 0.1);
  border-color: rgba(24, 181, 121, 0.22);
  color: #15835a;
}

.status-badge.is-amber {
  background: rgba(245, 158, 11, 0.12);
  border-color: rgba(245, 158, 11, 0.24);
  color: #b66b00;
}

.status-badge.is-red {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.2);
  color: #d53939;
}

.status-badge.is-slate {
  background: rgba(95, 109, 133, 0.08);
  border-color: rgba(95, 109, 133, 0.16);
  color: #5f6d85;
}
</style>
