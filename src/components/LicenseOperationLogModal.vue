<template>
  <BaseModal
    :open="open"
    title="设备操作日志"
    description="查看当前设备最近的出库、交付、商户调整和运维记录。"
    eyebrow="操作追踪"
    @close="$emit('close')"
  >
    <div v-if="device" class="log-header">
      <strong>{{ device.name }}</strong>
      <span>{{ device.code }} · {{ device.siteName }}</span>
    </div>
    <ol class="timeline">
      <li v-for="log in logs" :key="log">
        <span class="timeline__dot"></span>
        <span class="timeline__text">{{ log }}</span>
      </li>
    </ol>
    <template #footer>
      <button class="btn btn--ghost" type="button" @click="$emit('close')">关闭</button>
    </template>
  </BaseModal>
</template>

<script setup>
import BaseModal from './BaseModal.vue'

defineProps({
  open: {
    type: Boolean,
    required: true
  },
  device: {
    type: Object,
    default: null
  },
  logs: {
    type: Array,
    default: () => []
  }
})

defineEmits(['close'])
</script>

<style scoped>
.log-header {
  padding: 12px 14px;
  border: 1px solid #e3ebfb;
  border-radius: 12px;
  background: #f8fbff;
}

.log-header strong {
  display: block;
  color: #23304a;
  font-size: 16px;
}

.log-header span {
  display: block;
  margin-top: 6px;
  color: #72809a;
  font-size: 13px;
}

.timeline {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  position: relative;
  padding: 0 0 14px 28px;
  color: #4e5d75;
  font-size: 13px;
  line-height: 1.6;
}

.timeline li:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 14px;
  bottom: 0;
  width: 1px;
  background: #d7e1f1;
}

.timeline__dot {
  position: absolute;
  left: 0;
  top: 5px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #2a6aec;
  box-shadow: 0 0 0 4px rgba(42, 106, 236, 0.12);
}

.btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 10px;
  font: inherit;
  cursor: pointer;
}

.btn--ghost {
  border: 1px solid #dce3f1;
  background: #fff;
  color: #5c6d87;
}
</style>
