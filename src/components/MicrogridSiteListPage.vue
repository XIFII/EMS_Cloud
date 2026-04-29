<template>
  <section class="microgrid-page">
    <section class="micro-card">
      <div class="toolbar">
        <div class="toolbar__title">
          <h3>站点管理</h3>
          <p>按站点查看云边状态、版本和同步风险。</p>
        </div>
        <div class="toolbar__filters">
          <input v-model.trim="keyword" type="text" placeholder="搜索站点名称 / EMS 编码 / 所属商户" />
          <select v-model="onlineFilter">
            <option value="">全部在线状态</option>
            <option value="在线">在线</option>
            <option value="离线">离线</option>
          </select>
          <select v-model="syncFilter">
            <option value="">全部同步状态</option>
            <option value="已同步">已同步</option>
            <option value="待下发">待下发</option>
            <option value="边缘已变更">边缘已变更</option>
            <option value="同步失败">同步失败</option>
            <option value="冲突待处理">冲突待处理</option>
          </select>
          <select v-model="modeFilter">
            <option value="">全部控制模式</option>
            <option value="本地自治">本地自治</option>
            <option value="云端辅助">云端辅助</option>
            <option value="电网调度">电网调度</option>
          </select>
        </div>
      </div>

      <div class="table-wrap">
        <table class="site-table">
          <thead>
            <tr>
              <th>站点名称</th>
              <th>EMS名称</th>
              <th>边缘设备编码</th>
              <th>所属商户</th>
              <th>控制模式</th>
              <th>在线状态</th>
              <th>系统版本</th>
              <th>策略版本</th>
              <th>电价版本</th>
              <th>同步状态</th>
              <th>最近同步时间</th>
              <th>今日收益</th>
              <th>今日告警</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="site in filteredSites" :key="site.id">
              <td>{{ site.siteName }}</td>
              <td>{{ site.emsName }}</td>
              <td>{{ site.edgeDeviceCode }}</td>
              <td>{{ site.projectName }}</td>
              <td>{{ site.controlMode }}</td>
              <td><StatusBadge :label="site.onlineStatus" :tone="site.onlineStatus === '在线' ? 'green' : 'red'" /></td>
              <td>{{ site.systemVersion }}</td>
              <td>{{ site.strategyVersion }}</td>
              <td>{{ site.tariffVersion }}</td>
              <td><StatusBadge :label="site.syncStatus" :tone="syncTone(site.syncStatus)" /></td>
              <td>{{ site.lastSyncedAt }}</td>
              <td>{{ site.todayRevenue }}</td>
              <td>{{ site.todayAlarmCount }}</td>
              <td>
                <div class="site-actions">
                  <button type="button" @click="$emit('open-site', site.id)">进入详情</button>
                  <button type="button" @click="$emit('open-modal', 'diff', { siteId: site.id })">查看同步</button>
                  <button type="button" @click="$emit('open-modal', 'push', { siteId: site.id })">下发配置</button>
                  <button type="button" @click="$emit('open-modal', 'audit', { siteId: site.id })">远程协助</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  sites: {
    type: Array,
    required: true
  }
})

defineEmits(['open-site', 'open-modal'])

const keyword = ref('')
const onlineFilter = ref('')
const syncFilter = ref('')
const modeFilter = ref('')

const syncTone = (status) => {
  if (status === '已同步') return 'green'
  if (status === '待下发' || status === '边缘已变更') return 'amber'
  return 'red'
}

const filteredSites = computed(() =>
  props.sites.filter((site) => {
    const search = `${site.siteName} ${site.edgeDeviceCode} ${site.emsName} ${site.projectName}`.toLowerCase()
    const matchKeyword = !keyword.value || search.includes(keyword.value.toLowerCase())
    const matchOnline = !onlineFilter.value || site.onlineStatus === onlineFilter.value
    const matchSync = !syncFilter.value || site.syncStatus === syncFilter.value
    const matchMode = !modeFilter.value || site.controlMode === modeFilter.value
    return matchKeyword && matchOnline && matchSync && matchMode
  })
)
</script>

<style scoped>
.microgrid-page {
  padding: 14px;
}

.micro-card {
  border: 1px solid #e7edf8;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
  border-bottom: 1px solid #edf1f8;
}

.toolbar__title h3 {
  margin: 0;
  color: #24314a;
  font-size: 18px;
}

.toolbar__title p {
  margin: 6px 0 0;
  color: #8390a6;
  font-size: 13px;
}

.toolbar__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.toolbar__filters input,
.toolbar__filters select {
  min-width: 180px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid #d9e2f1;
  border-radius: 10px;
  background: #fff;
  color: #52627d;
}

.table-wrap {
  overflow-x: auto;
}

.site-table {
  width: 100%;
  min-width: 1500px;
  border-collapse: collapse;
}

.site-table th,
.site-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #edf1f8;
  color: #34405a;
  font-size: 13px;
  text-align: left;
}

.site-table th {
  color: #7a879f;
  font-weight: 600;
  background: #fbfcff;
}

.site-actions {
  display: flex;
  gap: 10px;
}

.site-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
}

@media (max-width: 1180px) {
  .toolbar {
    flex-direction: column;
  }

  .toolbar__filters {
    width: 100%;
  }

  .toolbar__filters input,
  .toolbar__filters select {
    min-width: 0;
    flex: 1 1 180px;
  }
}
</style>
