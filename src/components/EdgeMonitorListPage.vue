<template>
  <section class="edge-page">
    <header class="edge-page__header">
      <div>
        <h2>边缘监控</h2>
        <p>集中巡检边缘设备系统信息、在线状态、点位同步健康度与运行状态。</p>
      </div>
    </header>

    <div class="metric-grid">
      <OverviewMetricCard title="在线设备数" :value="summary.onlineCount" hint="当前链路稳定在线" tone="green" />
      <OverviewMetricCard title="离线设备数" :value="summary.offlineCount" hint="等待现场链路恢复" tone="red" />
      <OverviewMetricCard title="接入商户数" :value="summary.projectCount" hint="已纳入云端巡检" tone="blue" />
      <OverviewMetricCard title="平均同步延迟" :value="summary.avgSyncDelay" hint="云边链路健康度" tone="blue" />
      <OverviewMetricCard title="算法纳管设备数" :value="summary.algorithmManagedCount" hint="按设备算法实例管理版本" tone="green" />
    </div>

    <section class="monitor-table-panel">
      <div class="monitor-table-panel__toolbar">
        <div>
          <h3>边缘设备运维列表</h3>
          <p>支持大规模设备场景下的集中巡检与单设备详情进入。</p>
        </div>
        <div class="toolbar">
          <input v-model.trim="keyword" class="toolbar__search" type="text" placeholder="搜索设备名称 / 编码 / SN / 所属商户" />
        </div>
      </div>
      <div class="monitor-table-panel__scroll">
        <table class="monitor-table">
          <thead>
            <tr>
              <th>设备名称</th>
              <th>设备编码</th>
              <th>
                <div class="table-filter-head">
                  <span>设备型号</span>
                  <select v-model="modelFilter">
                    <option value="">全部型号</option>
                    <option v-for="model in modelOptions" :key="model" :value="model">{{ model }}</option>
                  </select>
                </div>
              </th>
              <th>SN</th>
              <th>所属商户</th>
              <th>
                <div class="table-filter-head">
                  <span>系统版本号</span>
                  <select v-model="systemVersionFilter">
                    <option value="">全部版本</option>
                    <option v-for="version in systemVersionOptions" :key="version" :value="version">{{ version }}</option>
                  </select>
                </div>
              </th>
              <th>
                <div class="table-filter-head">
                  <span>在线状态</span>
                  <select v-model="onlineFilter">
                    <option value="">全部状态</option>
                    <option value="online">在线</option>
                    <option value="offline">离线</option>
                  </select>
                </div>
              </th>
              <th>CPU占用</th>
              <th>
                <div class="table-filter-head">
                  <span>内存占用</span>
                  <select v-model="resourceFilter">
                    <option value="">全部资源</option>
                    <option value="normal">资源正常</option>
                    <option value="warning">资源偏高</option>
                    <option value="critical">高负载</option>
                  </select>
                </div>
              </th>
              <th>信号强度</th>
              <th>测点总数</th>
              <th>
                <div class="table-filter-head">
                  <span>在线测点数</span>
                  <select v-model="pointFilter">
                    <option value="">全部点位</option>
                    <option value="normal">正常</option>
                    <option value="abnormal">存在异常</option>
                  </select>
                </div>
              </th>
              <th>最近同步时间</th>
              <th>最近上报时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="device in filteredDevices" :key="device.id">
              <td>{{ device.name }}</td>
              <td>{{ device.code }}</td>
              <td>{{ device.model }}</td>
              <td>{{ device.sn }}</td>
              <td>{{ device.siteName }}</td>
              <td>{{ device.systemVersion }}</td>
              <td><StatusBadge :label="statusLabel(device.status)" :tone="statusTone(device.status)" /></td>
              <td>
                <span class="resource-pill" :class="`is-${resourceTone(device.resourceUsage?.cpuUsage)}`">
                  {{ resourcePercent(device.resourceUsage?.cpuUsage) }}
                </span>
              </td>
              <td>
                <span class="resource-pill" :class="`is-${resourceTone(device.resourceUsage?.memoryUsage)}`">
                  {{ resourcePercent(device.resourceUsage?.memoryUsage) }}
                </span>
                <small>{{ memorySummary(device.resourceUsage) }}</small>
              </td>
              <td>{{ device.signalStrength }}</td>
              <td>{{ device.pointTotal }}</td>
              <td>{{ device.onlinePointCount }}</td>
              <td>{{ device.lastSyncedAt }}</td>
              <td>{{ device.lastReportedAt }}</td>
              <td>
                <div class="table-actions">
                  <button type="button" @click="$emit('open-detail', device.id)">进入详情</button>
                  <button type="button" @click="$emit('open-modal', 'remote', device.id)">远程访问</button>
                  <button type="button" @click="$emit('open-modal', 'refresh', device.id)">刷新状态</button>
                  <div class="more-wrap">
                    <button type="button" @click="$emit('toggle-more', device.id)">更多</button>
                    <div v-if="moreMenuDeviceId === device.id" class="more-menu">
                      <button type="button" @click="$emit('open-modal', 'logs', device.id)">查看日志</button>
                      <button type="button" @click="$emit('open-modal', 'version-history', device.id)">查看版本记录</button>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!filteredDevices.length" class="empty-state">当前筛选条件下暂无边缘设备。</div>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import OverviewMetricCard from './OverviewMetricCard.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  summary: {
    type: Object,
    required: true
  },
  devices: {
    type: Array,
    required: true
  },
  moreMenuDeviceId: {
    type: String,
    default: null
  }
})

defineEmits(['open-detail', 'open-modal', 'toggle-more'])

const keyword = ref('')
const modelFilter = ref('')
const onlineFilter = ref('')
const systemVersionFilter = ref('')
const pointFilter = ref('')
const resourceFilter = ref('')

const modelOptions = computed(() => [...new Set(props.devices.map((device) => device.model))])
const systemVersionOptions = computed(() => [...new Set(props.devices.map((device) => device.systemVersion))])

const filteredDevices = computed(() => {
  const query = keyword.value.toLowerCase()

  return props.devices.filter((device) => {
    const matchedKeyword =
      !query ||
      [device.name, device.code, device.sn, device.siteName].some((field) =>
        String(field).toLowerCase().includes(query)
      )
    const matchedOnline = !onlineFilter.value || device.status === onlineFilter.value
    const matchedModel = !modelFilter.value || device.model === modelFilter.value
    const matchedVersion = !systemVersionFilter.value || device.systemVersion === systemVersionFilter.value
    const hasPointAbnormal =
      device.onlinePointCount < device.pointTotal ||
      device.childDevices?.some((child) => child.pointStatus !== '正常')
    const matchedPoint =
      !pointFilter.value ||
      (pointFilter.value === 'normal' && !hasPointAbnormal) ||
      (pointFilter.value === 'abnormal' && hasPointAbnormal)
    const matchedResource = !resourceFilter.value || resourceLevel(device.resourceUsage) === resourceFilter.value

    return matchedKeyword && matchedOnline && matchedModel && matchedVersion && matchedPoint && matchedResource
  })
})

const resourceLevel = (usage) => {
  const maxUsage = Math.max(Number(usage?.cpuUsage ?? 0), Number(usage?.memoryUsage ?? 0))
  if (maxUsage >= 80) return 'critical'
  if (maxUsage >= 60) return 'warning'
  return 'normal'
}

const statusTone = (status) => {
  if (status === 'online') return 'green'
  if (status === 'offline') return 'red'
  return 'blue'
}

const statusLabel = (status) => {
  if (status === 'online') return '在线'
  if (status === 'offline') return '离线'
  return status
}

const resourceTone = (value) => {
  if (Number(value) >= 80) return 'red'
  if (Number(value) >= 60) return 'amber'
  return 'green'
}

const resourcePercent = (value) => (value === undefined || value === null ? '--' : `${value}%`)

const memorySummary = (usage) => {
  if (!usage?.memoryUsed || !usage?.memoryTotal) return '--'
  return `${usage.memoryUsed} / ${usage.memoryTotal}`
}
</script>

<style scoped>
.edge-page {
  padding: 14px;
}

.edge-page__header,
.monitor-table-panel__toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.edge-page__header {
  margin-bottom: 14px;
}

.edge-page__header h2,
.monitor-table-panel__toolbar h3 {
  margin: 0;
  color: #23304a;
}

.edge-page__header h2 {
  font-size: 24px;
}

.edge-page__header p,
.monitor-table-panel__toolbar p {
  margin: 8px 0 0;
  color: #76839a;
  font-size: 13px;
}

.toolbar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.toolbar__search,
.toolbar__filter {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #5f6d85;
  font: inherit;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.monitor-table-panel {
  margin-top: 14px;
  border: 1px solid rgba(231, 236, 246, 0.9);
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.monitor-table-panel__toolbar {
  padding: 18px;
  border-bottom: 1px solid #edf1f8;
}

.monitor-table-panel__scroll {
  overflow: auto;
  padding: 0 14px 14px;
}

.monitor-table {
  width: 100%;
  min-width: 1500px;
  border-collapse: collapse;
}

.monitor-table thead th {
  padding: 12px;
  color: #334155;
  font-size: 13px;
  text-align: left;
  background: #fafbfd;
  white-space: nowrap;
}

.table-filter-head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 112px;
}

.table-filter-head select {
  width: 100%;
  height: 30px;
  padding: 0 8px;
  border: 1px solid #dce3f1;
  border-radius: 8px;
  background: #fff;
  color: #5f6d85;
  font: inherit;
  font-size: 12px;
}

.monitor-table tbody td {
  padding: 14px 12px;
  border-bottom: 1px solid #eef2f8;
  color: #637287;
  font-size: 13px;
  vertical-align: middle;
}

.monitor-table tbody td small {
  display: block;
  margin-top: 4px;
  color: #8a96a9;
  font-size: 12px;
}

.resource-pill {
  display: inline-flex;
  min-width: 54px;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 999px;
  font-weight: 700;
}

.resource-pill.is-green {
  background: rgba(24, 181, 121, 0.1);
  color: #15835a;
}

.resource-pill.is-amber {
  background: rgba(245, 158, 11, 0.14);
  color: #b46b00;
}

.resource-pill.is-red {
  background: rgba(239, 68, 68, 0.12);
  color: #d53939;
}

.empty-state {
  padding: 24px;
  color: #7a879b;
  text-align: center;
  font-size: 13px;
}

.table-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}

.table-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.more-wrap {
  position: relative;
}

.more-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  display: flex;
  flex-direction: column;
  min-width: 150px;
  padding: 6px;
  border: 1px solid #e6ebf5;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.12);
  z-index: 6;
}

.more-menu button {
  height: 34px;
  padding: 0 10px;
  border-radius: 8px;
  color: #4f607b;
  text-align: left;
}

.more-menu button:hover {
  background: #f5f8ff;
}

@media (max-width: 1360px) {
  .metric-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 920px) {
  .edge-page__header,
  .monitor-table-panel__toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .metric-grid {
    grid-template-columns: 1fr;
  }
}
</style>
