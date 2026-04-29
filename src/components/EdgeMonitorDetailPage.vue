<template>
  <section class="edge-page">
    <header class="detail-hero">
      <div class="detail-hero__main">
        <p class="detail-hero__eyebrow">边缘设备详情</p>
        <h2>{{ device.name }}</h2>
        <p class="detail-hero__subtitle">{{ device.code }} · {{ device.siteName }}</p>
        <div class="detail-hero__meta">
          <StatusBadge :label="statusLabel(device.status)" :tone="statusTone(device.status)" />
          <span>系统版本 {{ device.systemVersion }}</span>
          <span>接入子设备 {{ device.childDevices.length }} 台</span>
          <span>{{ device.sn }}</span>
        </div>
      </div>
      <div class="detail-hero__actions">
        <button class="ghost-btn" type="button" @click="$emit('back')">返回列表</button>
        <button class="page-primary-btn" type="button" @click="$emit('open-modal', 'remote', device.id)">远程访问</button>
        <button class="ghost-btn" type="button" @click="$emit('open-modal', 'refresh', device.id)">刷新状态</button>
        <button class="ghost-btn" type="button" @click="$emit('open-modal', 'sync-algorithms', device.id)">同步算法实例</button>
        <button class="ghost-btn" type="button" @click="$emit('open-modal', 'logs', device.id)">查看日志</button>
        <button class="ghost-btn ghost-btn--danger" type="button" @click="$emit('open-modal', 'reboot', device.id)">设备重启</button>
      </div>
    </header>

    <div class="detail-view-switch">
      <button
        class="detail-view-switch__item"
        :class="{ 'is-active': activeView === 'overview' }"
        type="button"
        @click="activeView = 'overview'"
      >
        设备概览
      </button>
      <button
        class="detail-view-switch__item"
        :class="{ 'is-active': activeView === 'children' }"
        type="button"
        @click="activeView = 'children'"
      >
        接入子设备
      </button>
    </div>

    <div v-if="activeView === 'overview'" class="detail-stack">
      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>实时运行状态</h3>
            <p>查看设备在线状态、同步健康度与点位接入情况。</p>
          </div>
        </div>
        <div class="stat-grid">
          <div class="stat-item"><span>在线状态</span><strong>{{ statusLabel(device.status) }}</strong></div>
          <div class="stat-item"><span>信号强度</span><strong>{{ device.signalStrength }}</strong></div>
          <div class="stat-item"><span>测点总数</span><strong>{{ device.pointTotal }}</strong></div>
          <div class="stat-item"><span>在线测点数</span><strong>{{ device.onlinePointCount }}</strong></div>
          <div class="stat-item"><span>CPU占用</span><strong><span class="resource-pill" :class="`is-${resourceTone(device.resourceUsage?.cpuUsage)}`">{{ resourcePercent(device.resourceUsage?.cpuUsage) }}</span></strong></div>
          <div class="stat-item"><span>内存占用</span><strong><span class="resource-pill" :class="`is-${resourceTone(device.resourceUsage?.memoryUsage)}`">{{ resourcePercent(device.resourceUsage?.memoryUsage) }}</span></strong></div>
          <div class="stat-item"><span>资源更新时间</span><strong>{{ device.resourceUsage?.updatedAt ?? '--' }}</strong></div>
          <div class="stat-item"><span>最近上报时间</span><strong>{{ device.lastReportedAt }}</strong></div>
          <div class="stat-item"><span>最近同步时间</span><strong>{{ device.lastSyncedAt }}</strong></div>
        </div>
        <div class="workspace-banner" :class="`is-${statusTone(device.status)}`">{{ device.linkStatus }}</div>
      </section>

      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>远程访问</h3>
            <p>通过云端代理入口访问边缘运维页面。</p>
          </div>
          <button class="ghost-btn" type="button" @click="$emit('open-modal', 'remote', device.id)">打开入口</button>
        </div>
        <dl class="detail-list detail-list--two">
          <div><dt>访问地址</dt><dd>{{ device.remoteAccess.path }}</dd></div>
          <div><dt>令牌状态</dt><dd>{{ device.remoteAccess.tokenStatus }}</dd></div>
          <div><dt>最近访问时间</dt><dd>{{ device.remoteAccess.lastVisitedAt }}</dd></div>
          <div><dt>最近访问人</dt><dd>{{ device.remoteAccess.lastVisitedBy }}</dd></div>
        </dl>
      </section>

      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>系统版本信息</h3>
            <p>系统版本随项目交付窗口维护，不要求所有设备统一升级到最新版本。</p>
          </div>
          <button class="ghost-btn" type="button" @click="$emit('open-modal', 'version-history', device.id)">查看版本记录</button>
        </div>
        <dl class="detail-list detail-list--two">
          <div><dt>系统版本</dt><dd>{{ device.systemVersion }}</dd></div>
          <div><dt>目标系统版本</dt><dd>{{ device.targetSystemVersion }}</dd></div>
          <div><dt>设备型号</dt><dd>{{ device.model }}</dd></div>
          <div><dt>SN</dt><dd>{{ device.sn }}</dd></div>
          <div class="detail-list__wide"><dt>版本策略</dt><dd>按项目现场配置和交付窗口维护系统版本，云端仅记录目标版本与变更历史。</dd></div>
        </dl>
      </section>

      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>算法实例管理</h3>
            <p>按设备管理算法版本、版本来源和下发状态。</p>
          </div>
          <div class="section-actions">
            <button class="ghost-btn" type="button" @click="$emit('open-modal', 'sync-algorithms', device.id)">同步算法实例</button>
          </div>
        </div>

        <div class="algorithm-summary-grid">
          <div class="summary-card">
            <span>管理状态</span>
            <strong>{{ device.algorithmSummary.managementStatus }}</strong>
          </div>
          <div class="summary-card">
            <span>通用版实例</span>
            <strong>{{ device.algorithmSummary.publicVersionCount }}</strong>
          </div>
          <div class="summary-card">
            <span>定制版实例</span>
            <strong>{{ device.algorithmSummary.customVersionCount }}</strong>
          </div>
          <div class="summary-card">
            <span>最近同步时间</span>
            <strong>{{ device.algorithmSummary.lastSyncedAt }}</strong>
          </div>
        </div>

        <div class="algorithm-table-wrap">
          <table class="algorithm-table">
            <thead>
              <tr>
                <th>算法名称</th>
                <th>算法类型</th>
                <th>当前运行版本</th>
                <th>版本来源</th>
                <th>CPU占用</th>
                <th>内存占用</th>
                <th>最近下发</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="algorithm in device.algorithms" :key="algorithm.id">
                <td>
                  <strong>{{ algorithm.name }}</strong>
                  <span>{{ algorithm.description }}</span>
                </td>
                <td>{{ algorithm.category }}</td>
                <td>{{ algorithm.currentVersion }}</td>
                <td><StatusBadge :label="algorithm.versionSource" :tone="algorithm.versionSource === '通用版' ? 'green' : 'amber'" /></td>
                <td>
                  <span class="resource-pill" :class="`is-${resourceTone(algorithm.resourceUsage?.cpuUsage)}`">
                    {{ resourcePercent(algorithm.resourceUsage?.cpuUsage) }}
                  </span>
                </td>
                <td>
                  <span class="resource-pill" :class="`is-${resourceTone(algorithm.resourceUsage?.memoryUsage)}`">
                    {{ resourcePercent(algorithm.resourceUsage?.memoryUsage) }}
                  </span>
                  <small>{{ algorithmMemorySummary(algorithm.resourceUsage) }}</small>
                </td>
                <td>{{ algorithm.lastDeployedAt }}</td>
                <td>
                  <div class="algorithm-actions">
                    <button type="button" @click="$emit('open-modal', 'algorithm-version-detail', device.id, algorithm.id)">查看版本</button>
                    <button type="button" @click="$emit('open-modal', 'select-public-algorithm-version', device.id, algorithm.id)">更新算法</button>
                    <button type="button" @click="$emit('open-modal', 'disable-algorithm-runtime', device.id, algorithm.id)">停用算法</button>
                    <button type="button" @click="$emit('open-modal', 'algorithm-operation-history', device.id, algorithm.id)">查看日志</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="algorithm-note">
          <strong>管理说明</strong>
          <p>{{ device.algorithmSummary.note }}</p>
        </div>
      </section>

      <MonitorEventTimeline :items="device.eventLogs" />
    </div>

    <div v-else class="detail-stack">
      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>接入子设备运行</h3>
            <p>查看边缘设备下接入的子设备在线情况、数据更新时间和测点数据状态。</p>
          </div>
        </div>

        <div class="child-summary-grid">
          <div class="summary-card">
            <span>子设备总数</span>
            <strong>{{ childSummary.total }}</strong>
          </div>
          <div class="summary-card">
            <span>离线设备数</span>
            <strong>{{ childSummary.offline }}</strong>
          </div>
          <div class="summary-card">
            <span>测点异常数</span>
            <strong>{{ childSummary.pointAbnormal }}</strong>
          </div>
          <div class="summary-card">
            <span>最近数据更新时间</span>
            <strong>{{ childSummary.latestDataUpdatedAt }}</strong>
          </div>
        </div>

        <div class="child-toolbar">
          <input v-model.trim="childKeyword" class="child-toolbar__search" type="text" placeholder="搜索子设备名称 / 编码 / 类型" />
          <select v-model="childOnlineFilter" class="child-toolbar__filter">
            <option value="">全部状态</option>
            <option value="online">在线</option>
            <option value="offline">离线</option>
          </select>
          <select v-model="childPointFilter" class="child-toolbar__filter">
            <option value="">全部测点状态</option>
            <option>正常</option>
            <option>告警</option>
            <option>异常</option>
          </select>
          <select v-model="childProtocolFilter" class="child-toolbar__filter">
            <option value="">全部协议</option>
            <option v-for="protocol in childProtocolOptions" :key="protocol" :value="protocol">{{ protocol }}</option>
          </select>
        </div>

        <div class="child-table-wrap">
          <table class="child-table">
            <thead>
              <tr>
                <th>子设备名称</th>
                <th>设备编码</th>
                <th>设备类型</th>
                <th>在线状态</th>
                <th>数据更新时间</th>
                <th>测点数据状态</th>
                <th>测点更新时间</th>
                <th>测点数量</th>
                <th>接入协议</th>
                <th>当前告警</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="child in filteredChildDevices" :key="child.id">
                <td>{{ child.name }}</td>
                <td>{{ child.code }}</td>
                <td>{{ child.type }}</td>
                <td><StatusBadge :label="statusLabel(child.status)" :tone="statusTone(child.status)" /></td>
                <td>{{ child.dataUpdatedAt }}</td>
                <td><StatusBadge :label="child.pointStatus" :tone="pointTone(child.pointStatus)" /></td>
                <td>{{ child.pointUpdatedAt }}</td>
                <td>{{ child.pointCount }}</td>
                <td>{{ child.protocol }}</td>
                <td>{{ child.alert }}</td>
                <td>
                  <div class="child-actions">
                    <button type="button" @click="$emit('open-modal', 'child-points', device.id, child.id)">查看测点</button>
                    <button type="button" @click="$emit('open-modal', 'child-alarms', device.id, child.id)">查看告警</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="!filteredChildDevices.length" class="empty-state">当前筛选条件下暂无子设备。</div>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import MonitorEventTimeline from './MonitorEventTimeline.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  device: {
    type: Object,
    required: true
  }
})

defineEmits(['back', 'open-modal'])

const activeView = ref('overview')
const childKeyword = ref('')
const childOnlineFilter = ref('')
const childPointFilter = ref('')
const childProtocolFilter = ref('')

watch(
  () => props.device.id,
  () => {
    activeView.value = 'overview'
  }
)

const childSummary = computed(() => {
  const total = props.device.childDevices.length
  const offline = props.device.childDevices.filter((item) => item.status === 'offline').length
  const pointAbnormal = props.device.childDevices.filter((item) => item.pointStatus !== '正常').length
  const latest = props.device.childDevices[0]?.dataUpdatedAt ?? '--'

  return {
    total,
    offline,
    pointAbnormal,
    latestDataUpdatedAt: latest
  }
})

const childProtocolOptions = computed(() => [...new Set(props.device.childDevices.map((item) => item.protocol))])

const filteredChildDevices = computed(() => {
  const query = childKeyword.value.toLowerCase()

  return props.device.childDevices.filter((child) => {
    const matchedKeyword =
      !query ||
      [child.name, child.code, child.type].some((field) => String(field).toLowerCase().includes(query))
    const matchedOnline = !childOnlineFilter.value || child.status === childOnlineFilter.value
    const matchedPoint = !childPointFilter.value || child.pointStatus === childPointFilter.value
    const matchedProtocol = !childProtocolFilter.value || child.protocol === childProtocolFilter.value
    return matchedKeyword && matchedOnline && matchedPoint && matchedProtocol
  })
})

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

const pointTone = (status) => {
  if (status === '正常') return 'green'
  if (status === '告警') return 'amber'
  if (status === '异常') return 'red'
  return 'blue'
}

const resourceTone = (value) => {
  if (Number(value) >= 80) return 'red'
  if (Number(value) >= 60) return 'amber'
  return 'green'
}

const resourcePercent = (value) => (value === undefined || value === null ? '--' : `${value}%`)

const algorithmMemorySummary = (usage) => {
  if (!usage?.memoryUsed || !usage?.memoryLimit) return '--'
  return `${usage.memoryUsed} / ${usage.memoryLimit}`
}
</script>

<style scoped>
.edge-page {
  padding: 14px;
}

.detail-hero,
.workspace-card,
.detail-view-switch {
  border: 1px solid #e8edf7;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.detail-hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 20px;
}

.detail-hero__eyebrow {
  margin: 0 0 8px;
  color: #6f88c8;
  font-size: 12px;
  font-weight: 700;
}

.detail-hero h2,
.workspace-card__header h3 {
  margin: 0;
  color: #23304a;
}

.detail-hero h2 {
  font-size: 24px;
}

.detail-hero__subtitle,
.workspace-card__header p {
  margin: 8px 0 0;
  color: #76839a;
  font-size: 13px;
}

.detail-hero__meta,
.detail-hero__actions,
.section-actions,
.child-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.detail-hero__meta {
  margin-top: 12px;
}

.detail-view-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  padding: 8px;
}

.detail-view-switch__item {
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #607089;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.detail-view-switch__item.is-active {
  background: rgba(42, 106, 236, 0.1);
  color: var(--color-primary);
}

.detail-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 14px;
}

.workspace-card {
  padding: 18px;
}

.workspace-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 14px;
}

.stat-grid,
.algorithm-summary-grid,
.child-summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.stat-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.stat-item,
.summary-card {
  padding: 14px;
  border: 1px solid #edf1f8;
  border-radius: 12px;
  background: #fafcff;
}

.stat-item span,
.summary-card span,
.detail-list dt {
  color: #8591a6;
  font-size: 12px;
}

.stat-item strong,
.summary-card strong,
.detail-list dd {
  display: block;
  margin-top: 8px;
  color: #2f3b52;
  font-size: 14px;
  line-height: 1.5;
}

.workspace-banner {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}

.workspace-banner.is-green {
  background: rgba(24, 181, 121, 0.1);
  color: #15835a;
}

.workspace-banner.is-red {
  background: rgba(239, 68, 68, 0.12);
  color: #d53939;
}

.detail-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin: 0;
}

.detail-list--two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.detail-list__wide {
  grid-column: 1 / -1;
}

.algorithm-table-wrap {
  margin-top: 14px;
  overflow: auto;
}

.algorithm-table {
  width: 100%;
  min-width: 1240px;
  border-collapse: collapse;
}

.algorithm-table th {
  padding: 12px;
  background: #fafbfd;
  color: #334155;
  font-size: 12px;
  text-align: left;
  white-space: nowrap;
}

.algorithm-table td {
  padding: 13px 12px;
  border-bottom: 1px solid #eef2f8;
  color: #5f6d85;
  font-size: 13px;
  vertical-align: top;
}

.algorithm-table td strong {
  display: block;
  color: #2f3b52;
}

.algorithm-table td span {
  display: block;
  margin-top: 5px;
  color: #8a96a9;
  line-height: 1.5;
}

.algorithm-table td small {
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
  font-size: 13px;
  font-weight: 700;
}

.algorithm-table .resource-pill {
  display: inline-flex;
  margin-top: 0;
}

.resource-pill.is-green {
  background: rgba(24, 181, 121, 0.1);
  color: #15835a;
}

.algorithm-table .resource-pill.is-green {
  color: #15835a;
}

.resource-pill.is-amber {
  background: rgba(245, 158, 11, 0.14);
  color: #b46b00;
}

.algorithm-table .resource-pill.is-amber {
  color: #b46b00;
}

.resource-pill.is-red {
  background: rgba(239, 68, 68, 0.12);
  color: #d53939;
}

.algorithm-table .resource-pill.is-red {
  color: #d53939;
}

.algorithm-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 220px;
}

.algorithm-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.algorithm-capability-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}

.capability-card {
  padding: 14px;
  border: 1px solid #edf1f8;
  border-radius: 12px;
  background: #fbfcff;
}

.capability-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.capability-card strong,
.algorithm-note strong {
  color: #2f3b52;
}

.capability-card p,
.algorithm-note p {
  margin: 10px 0 0;
  color: #637287;
  font-size: 13px;
  line-height: 1.6;
}

.capability-card span {
  display: block;
  margin-top: 10px;
  color: #8a96a9;
  font-size: 12px;
}

.algorithm-note {
  margin-top: 14px;
  padding: 14px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(42, 106, 236, 0.06), rgba(42, 106, 236, 0.02));
  border: 1px solid rgba(42, 106, 236, 0.12);
}

.child-toolbar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.child-toolbar__search,
.child-toolbar__filter {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #5f6d85;
  font: inherit;
}

.child-table-wrap {
  overflow: auto;
}

.child-table {
  width: 100%;
  min-width: 1320px;
  border-collapse: collapse;
}

.child-table th {
  padding: 12px;
  background: #fafbfd;
  color: #334155;
  font-size: 12px;
  text-align: left;
  white-space: nowrap;
}

.child-table td {
  padding: 13px 12px;
  border-bottom: 1px solid #eef2f8;
  color: #5f6d85;
  font-size: 13px;
  vertical-align: middle;
}

.empty-state {
  padding: 24px;
  color: #7a879b;
  text-align: center;
  font-size: 13px;
}

.child-actions button,
.page-primary-btn,
.ghost-btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 10px;
  font: inherit;
  cursor: pointer;
}

.child-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font-weight: 600;
}

.page-primary-btn {
  border: 0;
  background: var(--color-primary);
  color: #fff;
  font-weight: 600;
}

.ghost-btn {
  border: 1px solid #dce3f1;
  background: #fff;
  color: #5f6d85;
}

.ghost-btn--danger {
  border-color: rgba(228, 71, 71, 0.26);
  color: #d53939;
}

@media (max-width: 980px) {
  .detail-hero,
  .workspace-card__header {
    flex-direction: column;
    align-items: stretch;
  }

  .stat-grid,
  .algorithm-summary-grid,
  .child-summary-grid,
  .detail-list--two,
  .algorithm-capability-grid {
    grid-template-columns: 1fr;
  }
}
</style>
