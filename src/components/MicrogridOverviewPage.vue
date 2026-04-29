<template>
  <section class="microgrid-page">
    <div class="overview-metrics">
      <OverviewMetricCard
        v-for="item in summary"
        :key="item.key"
        :title="item.title"
        :value="item.value"
        :hint="item.hint"
        :tone="item.tone"
      />
    </div>

    <div class="overview-grid">
      <section class="micro-card">
        <header class="micro-card__header">
          <div>
            <h3>站点运行分布</h3>
            <p>关注站点在线状态与同步风险分布。</p>
          </div>
        </header>
        <div class="distribution-grid">
          <article class="distribution-item">
            <span>在线站点</span>
            <strong>{{ siteDistribution.online }}</strong>
          </article>
          <article class="distribution-item">
            <span>离线站点</span>
            <strong>{{ siteDistribution.offline }}</strong>
          </article>
          <article class="distribution-item">
            <span>告警站点</span>
            <strong>{{ siteDistribution.alarm }}</strong>
          </article>
          <article class="distribution-item">
            <span>同步异常</span>
            <strong>{{ siteDistribution.syncRisk }}</strong>
          </article>
        </div>
        <div class="site-chips">
          <button
            v-for="site in sites"
            :key="site.id"
            class="site-chip"
            type="button"
            @click="$emit('open-site', site.id)"
          >
            <strong>{{ site.siteName }}</strong>
            <div>
              <StatusBadge :label="site.onlineStatus" :tone="site.onlineStatus === '在线' ? 'green' : 'red'" />
              <StatusBadge :label="site.syncStatus" :tone="syncTone(site.syncStatus)" />
            </div>
          </button>
        </div>
      </section>

      <section class="micro-card">
        <header class="micro-card__header">
          <div>
            <h3>同步健康概览</h3>
            <p>按同步状态统计配置对象的下发与回读情况。</p>
          </div>
        </header>
        <div class="health-list">
          <article
            v-for="item in syncHealth"
            :key="item.label"
            class="health-item"
          >
            <div class="health-item__head">
              <span>{{ item.label }}</span>
              <strong>{{ item.count }}</strong>
            </div>
            <div class="health-item__bar">
              <span :class="`is-${item.tone}`" :style="{ width: `${item.percent}%` }"></span>
            </div>
          </article>
        </div>
      </section>
    </div>

    <div class="overview-grid overview-grid--bottom">
      <section class="micro-card">
        <header class="micro-card__header">
          <div>
            <h3>策略与电价基线发布记录</h3>
            <p>展示最近的模板、电价和预测发布动作。</p>
          </div>
        </header>
        <div class="record-list">
          <button
            v-for="item in releaseRecords"
            :key="item.id"
            class="record-item"
            type="button"
            @click="$emit('open-sync')"
          >
            <div>
              <strong>{{ item.title }}</strong>
              <p>{{ item.detail }}</p>
            </div>
            <span>{{ item.time }}</span>
          </button>
        </div>
      </section>

      <section class="micro-card">
        <header class="micro-card__header">
          <div>
            <h3>风险站点清单</h3>
            <p>优先处理同步失败、版本漂移和动态电价缺失站点。</p>
          </div>
        </header>
        <div class="risk-list">
          <button
            v-for="site in riskSites"
            :key="site.id"
            class="risk-item"
            type="button"
            @click="$emit('open-site', site.id)"
          >
            <div class="risk-item__main">
              <strong>{{ site.siteName }}</strong>
              <p>{{ site.riskText }}</p>
            </div>
            <div class="risk-item__meta">
              <StatusBadge :label="site.syncStatus" :tone="syncTone(site.syncStatus)" />
              <span>{{ site.lastSyncedAt }}</span>
            </div>
          </button>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import OverviewMetricCard from './OverviewMetricCard.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  summary: {
    type: Array,
    required: true
  },
  sites: {
    type: Array,
    required: true
  },
  syncItems: {
    type: Array,
    required: true
  },
  auditLogs: {
    type: Array,
    required: true
  }
})

defineEmits(['open-site', 'open-sync'])

const siteDistribution = computed(() => ({
  online: props.sites.filter((item) => item.onlineStatus === '在线').length,
  offline: props.sites.filter((item) => item.onlineStatus === '离线').length,
  alarm: props.sites.filter((item) => item.todayAlarmCount > 0).length,
  syncRisk: props.sites.filter((item) => item.syncStatus !== '已同步').length
}))

const syncTone = (status) => {
  if (status === '已同步') return 'green'
  if (status === '待下发' || status === '边缘已变更') return 'amber'
  return 'red'
}

const syncHealth = computed(() => {
  const groups = [
    { label: '已同步', tone: 'green' },
    { label: '待下发', tone: 'amber' },
    { label: '冲突待处理', tone: 'red' },
    { label: '同步失败', tone: 'red' }
  ]
  const total = Math.max(props.syncItems.length, 1)

  return groups.map((group) => {
    const count = props.syncItems.filter((item) => item.syncStatus === group.label).length
    return {
      ...group,
      count,
      percent: Math.max((count / total) * 100, count > 0 ? 14 : 0)
    }
  })
})

const releaseRecords = computed(() =>
  props.auditLogs.filter((item) => item.type === 'publish' || item.type === 'prediction').slice(0, 4)
)

const riskSites = computed(() =>
  props.sites
    .filter((site) => site.syncStatus !== '已同步' || site.todayAlarmCount > 0 || site.onlineStatus === '离线')
    .map((site) => ({
      ...site,
      riskText:
        site.syncStatus === '同步失败'
          ? '存在配置下发失败，需要检查边缘链路和版本差异。'
          : site.syncStatus === '冲突待处理'
            ? '云边同时修改了策略或电价，需先处理冲突。'
            : site.onlineStatus === '离线'
              ? '边缘站点离线，当前仅可查看最后一次回传数据。'
              : '存在待下发配置或未吸收的边缘变更。'
    }))
)
</script>

<style scoped>
.microgrid-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px;
}

.overview-metrics {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}

.overview-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 14px;
}

.overview-grid--bottom {
  grid-template-columns: 1.1fr 1fr;
}

.micro-card {
  border: 1px solid #e7edf8;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.micro-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid #edf1f8;
}

.micro-card__header h3 {
  margin: 0;
  color: #24314a;
  font-size: 18px;
}

.micro-card__header p {
  margin: 6px 0 0;
  color: #8390a6;
  font-size: 13px;
}

.distribution-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 18px;
}

.distribution-item,
.site-chip,
.record-item,
.risk-item {
  border: 1px solid #ebf0f8;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff 0%, #fbfcff 100%);
}

.distribution-item {
  padding: 16px;
}

.distribution-item span {
  color: #8090a8;
  font-size: 13px;
}

.distribution-item strong {
  display: block;
  margin-top: 10px;
  color: #23304a;
  font-size: 30px;
}

.site-chips,
.health-list,
.record-list,
.risk-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 18px 18px;
}

.site-chip,
.record-item,
.risk-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px;
  text-align: left;
  cursor: pointer;
}

.site-chip strong,
.record-item strong,
.risk-item strong {
  color: #24314a;
  font-size: 15px;
}

.site-chip div,
.risk-item__meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.health-item__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  color: #71809a;
  font-size: 13px;
}

.health-item__head strong {
  color: #24314a;
  font-size: 18px;
}

.health-item__bar {
  overflow: hidden;
  height: 8px;
  border-radius: 999px;
  background: #edf2fa;
}

.health-item__bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
}

.health-item__bar .is-green {
  background: linear-gradient(90deg, #20b973, #46ca8c);
}

.health-item__bar .is-amber {
  background: linear-gradient(90deg, #f3a114, #ffbe46);
}

.health-item__bar .is-red {
  background: linear-gradient(90deg, #ef5350, #ff7a68);
}

.record-item p,
.risk-item p {
  margin: 6px 0 0;
  color: #8390a6;
  font-size: 13px;
  line-height: 1.5;
}

.record-item span,
.risk-item__meta span {
  color: #90a0b6;
  font-size: 12px;
  white-space: nowrap;
}

.risk-item__main {
  min-width: 0;
}

@media (max-width: 1480px) {
  .overview-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .overview-grid,
  .overview-grid--bottom {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 960px) {
  .overview-metrics,
  .distribution-grid {
    grid-template-columns: 1fr;
  }

  .site-chip,
  .record-item,
  .risk-item {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
