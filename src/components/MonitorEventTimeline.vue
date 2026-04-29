<template>
  <section class="workspace-card">
    <div class="workspace-card__header">
      <div>
        <h3>运维事件</h3>
        <p>按时间查看最近告警、同步、算法、系统版本和访问记录。</p>
      </div>
    </div>
    <ol class="timeline">
      <li v-for="item in items" :key="`${item.time}-${item.title}`">
        <span class="timeline__tag" :class="`is-${item.type}`">{{ typeLabel(item.type) }}</span>
        <div class="timeline__content">
          <strong>{{ item.title }}</strong>
          <span>{{ item.time }}</span>
          <p>{{ item.detail }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => []
  }
})

const typeLabel = (type) => {
  const map = {
    sync: '同步',
    algorithm: '算法',
    strategy: '策略',
    system: '系统',
    alarm: '告警',
    remote: '远程访问',
    offline: '离线',
    inventory: '库存'
  }
  return map[type] ?? '事件'
}
</script>

<style scoped>
.workspace-card {
  border: 1px solid #e8edf7;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
  padding: 18px;
}

.workspace-card__header h3 {
  margin: 0;
  color: #2d3950;
  font-size: 16px;
}

.workspace-card__header p {
  margin: 6px 0 0;
  color: #7d879b;
  font-size: 13px;
}

.timeline {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #eff2f8;
}

.timeline li:last-child {
  border-bottom: 0;
}

.timeline__tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.timeline__tag.is-sync,
.timeline__tag.is-remote {
  background: rgba(42, 106, 236, 0.1);
  color: #2a6aec;
}

.timeline__tag.is-algorithm,
.timeline__tag.is-strategy {
  background: rgba(24, 181, 121, 0.12);
  color: #15835a;
}

.timeline__tag.is-alarm,
.timeline__tag.is-offline {
  background: rgba(239, 68, 68, 0.12);
  color: #d53939;
}

.timeline__tag.is-inventory,
.timeline__tag.is-system {
  background: rgba(95, 109, 133, 0.12);
  color: #5f6d85;
}

.timeline__content strong {
  display: block;
  color: #2c3b52;
  font-size: 14px;
}

.timeline__content span {
  display: block;
  margin-top: 6px;
  color: #8b97aa;
  font-size: 12px;
}

.timeline__content p {
  margin: 8px 0 0;
  color: #5b6a80;
  font-size: 13px;
  line-height: 1.6;
}

@media (max-width: 820px) {
  .timeline li {
    grid-template-columns: 1fr;
  }
}
</style>
