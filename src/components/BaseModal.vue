<template>
  <div v-if="open" class="modal-root">
    <div class="modal-root__mask" @click="$emit('close')"></div>
    <section class="modal-panel" :class="{ 'is-wide': width === 'wide', 'is-danger': danger }">
      <header class="modal-panel__header">
        <div>
          <p v-if="eyebrow" class="modal-panel__eyebrow">{{ eyebrow }}</p>
          <h3 class="modal-panel__title">{{ title }}</h3>
          <p v-if="description" class="modal-panel__description">{{ description }}</p>
        </div>
        <button class="modal-panel__close" type="button" @click="$emit('close')">✕</button>
      </header>
      <div class="modal-panel__body">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="modal-panel__footer">
        <slot name="footer" />
      </footer>
    </section>
  </div>
</template>

<script setup>
defineProps({
  open: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  eyebrow: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: 'default'
  },
  danger: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])
</script>

<style scoped>
.modal-root {
  position: fixed;
  inset: 0;
  z-index: 90;
}

.modal-root__mask {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.22);
  backdrop-filter: blur(2px);
}

.modal-panel {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(560px, calc(100vw - 32px));
  max-height: calc(100vh - 40px);
  transform: translate(-50%, -50%);
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 24px 60px rgba(16, 24, 40, 0.18);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-panel.is-wide {
  width: min(860px, calc(100vw - 32px));
}

.modal-panel__header,
.modal-panel__footer {
  padding: 18px 20px;
}

.modal-panel__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid #edf1f8;
}

.modal-panel__eyebrow {
  margin: 0 0 6px;
  color: #6f88c8;
  font-size: 12px;
  font-weight: 700;
}

.modal-panel__title {
  margin: 0;
  color: #23304a;
  font-size: 20px;
}

.modal-panel__description {
  margin: 8px 0 0;
  color: #76839a;
  font-size: 13px;
  line-height: 1.5;
}

.modal-panel__close {
  width: 32px;
  height: 32px;
  border: 1px solid #dfe5f2;
  border-radius: 8px;
  background: #fff;
  color: #64748b;
  cursor: pointer;
}

.modal-panel__body {
  overflow: auto;
  padding: 18px 20px;
}

.modal-panel__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid #edf1f8;
  background: #fbfcff;
}
</style>
