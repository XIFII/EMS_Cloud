<template>
  <aside class="device-list">
    <header class="device-list__header">
      <h3>边缘设备列表</h3>
      <p>按站点查看当前在线状态与同步质量。</p>
    </header>

    <button
      v-for="device in devices"
      :key="device.id"
      class="device-item"
      :class="{ 'is-active': device.id === selectedId }"
      type="button"
      @click="$emit('select', device.id)"
    >
      <div class="device-item__top">
        <strong>{{ device.name }}</strong>
        <StatusBadge :label="statusLabel(device.status)" :tone="statusTone(device.status)" />
      </div>
      <div class="device-item__site">{{ device.siteName }}</div>
      <div class="device-item__meta">
        <span>信号 {{ device.signalStrength }}</span>
        <span>同步 {{ device.lastSyncedAt }}</span>
      </div>
    </button>
  </aside>
</template>

<script setup>
import StatusBadge from './StatusBadge.vue'

defineProps({
  devices: {
    type: Array,
    required: true
  },
  selectedId: {
    type: String,
    required: true
  }
})

defineEmits(['select'])

const statusTone = (status) => {
  if (status === 'online') return 'green'
  if (status === 'alarm') return 'amber'
  if (status === 'offline') return 'red'
  return 'blue'
}

const statusLabel = (status) => {
  if (status === 'online') return '在线'
  if (status === 'alarm') return '告警'
  if (status === 'offline') return '离线'
  return status
}
</script>

<style scoped>
.device-list {
  border: 1px solid #e8edf7;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.device-list__header {
  padding: 18px 16px 14px;
  border-bottom: 1px solid #edf1f8;
}

.device-list__header h3 {
  margin: 0;
  color: #2f3b52;
  font-size: 16px;
}

.device-list__header p {
  margin: 6px 0 0;
  color: #7d879b;
  font-size: 13px;
}

.device-item {
  width: 100%;
  padding: 14px 16px;
  border: 0;
  border-top: 1px solid #f0f3f8;
  background: #fff;
  text-align: left;
  cursor: pointer;
}

.device-item.is-active {
  background: linear-gradient(90deg, rgba(42, 106, 236, 0.1), rgba(42, 106, 236, 0.02));
}

.device-item__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.device-item__top strong {
  color: #314055;
  font-size: 14px;
}

.device-item__site {
  margin-top: 8px;
  color: #748299;
  font-size: 13px;
  line-height: 1.5;
}

.device-item__meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 10px;
  color: #8b97a9;
  font-size: 12px;
}
</style>
