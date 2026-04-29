<template>
  <section class="panel table-panel">
    <div class="table-panel__toolbar">
      <button class="create-btn" type="button">
        <span>＋</span>
        <span>创建产品</span>
      </button>
    </div>

    <div class="table-panel__scroll">
      <table class="product-table">
        <thead>
          <tr>
            <th>产品ID</th>
            <th>产品名称</th>
            <th>厂商品牌</th>
            <th>协议类型</th>
            <th>总接入设备</th>
            <th>创建时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.id">
            <td>{{ row.productId }}</td>
            <td>{{ row.name }}</td>
            <td>{{ row.brand }}</td>
            <td>{{ row.protocol }}</td>
            <td>{{ row.deviceCount }}</td>
            <td>{{ row.createdAt }}</td>
            <td>
              <div class="table-actions">
                <button type="button">产品配置</button>
                <button type="button">详情</button>
                <button type="button">编辑</button>
                <button type="button" aria-label="更多">...</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="table-panel__footer">
      <div class="table-panel__count">共{{ rows.length }}条</div>
      <div class="table-panel__pager">
        <button class="pager-select" type="button">15条/页 ▾</button>
        <div class="pager-buttons">
          <button type="button" aria-label="上一页">‹</button>
          <button type="button" class="is-active">1</button>
          <button type="button" aria-label="下一页">›</button>
        </div>
        <div class="pager-jump">
          <span>前往</span>
          <input type="text" value="1" aria-label="页码" />
          <span>页</span>
        </div>
      </div>
    </footer>
  </section>
</template>

<script setup>
defineProps({
  rows: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.panel {
  background: #fff;
  border: 1px solid rgba(231, 236, 246, 0.9);
  border-radius: 10px;
  box-shadow: var(--shadow-card);
}

.table-panel {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 118px);
}

.table-panel__toolbar {
  padding: 12px 12px 0;
}

.create-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 14px;
  border: 0;
  border-radius: 4px;
  background: var(--color-primary);
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.table-panel__scroll {
  flex: 1;
  overflow: auto;
  padding: 12px;
}

.product-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 980px;
}

.product-table thead th {
  padding: 12px 12px;
  background: #fafbfd;
  color: var(--color-text-primary);
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  white-space: nowrap;
}

.product-table tbody td {
  padding: 14px 12px;
  border-bottom: 1px solid #eef2f8;
  color: #626f85;
  font-size: 14px;
  vertical-align: middle;
}

.product-table tbody tr:hover {
  background: #fbfcff;
}

.table-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  white-space: nowrap;
}

.table-actions button {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.table-panel__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 24px;
  padding: 0 16px 14px;
  color: #68758d;
  font-size: 13px;
}

.table-panel__pager,
.pager-buttons,
.pager-jump {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pager-select,
.pager-buttons button,
.pager-jump input {
  height: 28px;
  border: 1px solid #dde3f0;
  background: #fff;
  color: #66738b;
  font-size: 13px;
}

.pager-select {
  padding: 0 12px;
  border-radius: 4px;
  cursor: pointer;
}

.pager-buttons button {
  min-width: 28px;
  padding: 0 8px;
  border-radius: 4px;
  cursor: pointer;
}

.pager-buttons button.is-active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: #fff;
}

.pager-jump input {
  width: 36px;
  border-radius: 4px;
  text-align: center;
}

@media (max-width: 960px) {
  .table-panel__footer {
    flex-direction: column;
    align-items: flex-end;
  }
}
</style>
