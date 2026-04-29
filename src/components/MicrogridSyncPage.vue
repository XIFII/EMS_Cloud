<template>
  <section class="microgrid-page">
    <section class="micro-card">
      <div class="toolbar">
        <div class="toolbar__title">
          <h3>云边同步</h3>
          <p>查看镜像对象的云边版本差异，并执行下发、回读和基线管理。</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="sync-table">
          <thead>
            <tr>
              <th>同步对象</th>
              <th>适用范围</th>
              <th>云端版本</th>
              <th>边缘版本</th>
              <th>同步状态</th>
              <th>最后同步方向</th>
              <th>最后同步时间</th>
              <th>最近操作人</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.id">
              <td>{{ item.objectName }}</td>
              <td>{{ item.scope }}</td>
              <td>{{ item.cloudVersion }}</td>
              <td>{{ item.edgeVersion }}</td>
              <td><StatusBadge :label="item.syncStatus" :tone="syncTone(item.syncStatus)" /></td>
              <td>{{ item.direction }}</td>
              <td>{{ item.lastSyncedAt }}</td>
              <td>{{ item.operator }}</td>
              <td>
                <div class="sync-actions">
                  <button type="button" @click="$emit('open-modal', 'diff', { syncItemId: item.id })">查看差异</button>
                  <button type="button" @click="$emit('open-modal', 'push', { syncItemId: item.id })">推送到边缘</button>
                  <button type="button" @click="$emit('open-modal', 'pull', { syncItemId: item.id })">从边缘回读</button>
                  <button type="button" @click="$emit('open-modal', 'baseline', { syncItemId: item.id })">标记为基线</button>
                  <button type="button" @click="$emit('open-modal', 'audit', { syncItemId: item.id })">查看日志</button>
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
import StatusBadge from './StatusBadge.vue'

defineProps({
  items: {
    type: Array,
    required: true
  }
})

defineEmits(['open-modal'])

const syncTone = (status) => {
  if (status === '已同步') return 'green'
  if (status === '待下发' || status === '边缘已变更') return 'amber'
  return 'red'
}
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

.table-wrap {
  overflow-x: auto;
}

.sync-table {
  width: 100%;
  min-width: 1360px;
  border-collapse: collapse;
}

.sync-table th,
.sync-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #edf1f8;
  color: #34405a;
  font-size: 13px;
  text-align: left;
}

.sync-table th {
  color: #7a879f;
  font-weight: 600;
  background: #fbfcff;
}

.sync-actions {
  display: flex;
  gap: 10px;
}

.sync-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
  white-space: nowrap;
}
</style>
