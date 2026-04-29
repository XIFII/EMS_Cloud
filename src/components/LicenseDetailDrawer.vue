<template>
  <div v-if="open && device" class="drawer-wrap">
    <div class="drawer-wrap__mask" @click="$emit('close')"></div>
    <aside class="drawer">
      <header class="drawer__header">
        <div>
          <p class="drawer__eyebrow">边缘 EMS 档案</p>
          <h3 class="drawer__title">{{ device.name }}</h3>
          <p class="drawer__subtitle">{{ device.code }} · {{ device.sn }} · {{ device.siteName }}</p>
        </div>
        <button class="drawer__close" type="button" @click="$emit('close')">✕</button>
      </header>

      <div class="drawer__body">
        <section class="drawer-group">
          <h4>系统信息</h4>
          <dl>
            <div><dt>设备型号</dt><dd>{{ device.model }}</dd></div>
            <div><dt>SN</dt><dd>{{ device.sn }}</dd></div>
            <div><dt>系统版本号</dt><dd>{{ device.systemVersion }}</dd></div>
            <div><dt>硬件版本</dt><dd>{{ device.hardwareVersion }}</dd></div>
            <div><dt>出厂日期</dt><dd>{{ device.manufactureDate }}</dd></div>
          </dl>
        </section>

        <section class="drawer-group">
          <h4>出库信息</h4>
          <dl>
            <div><dt>设备状态</dt><dd>{{ device.deviceStatus }}</dd></div>
            <div><dt>库位</dt><dd>{{ device.warehouseLocation }}</dd></div>
            <div><dt>入库时间</dt><dd>{{ device.storedAt }}</dd></div>
            <div><dt>出库人</dt><dd>{{ device.shippedBy }}</dd></div>
            <div><dt>出库时间</dt><dd>{{ device.shippedAt }}</dd></div>
            <div><dt>交付状态</dt><dd>{{ device.deliveryStatus }}</dd></div>
            <div><dt>最近上线时间</dt><dd>{{ device.lastOnlineAt }}</dd></div>
            <div><dt>安装位置</dt><dd>{{ device.archive.installLocation }}</dd></div>
          </dl>
        </section>

        <section class="drawer-group">
          <h4>交付信息</h4>
          <dl>
            <div><dt>型号</dt><dd>{{ device.model }}</dd></div>
            <div><dt>交付商户</dt><dd>{{ device.deliveryProject }}</dd></div>
            <div><dt>客户</dt><dd>{{ device.customer }}</dd></div>
            <div><dt>网络方式</dt><dd>{{ device.archive.network }}</dd></div>
            <div><dt>负责人</dt><dd>{{ device.owner }}</dd></div>
            <div><dt>商户负责人</dt><dd>{{ device.projectOwner }}</dd></div>
          </dl>
        </section>

        <section class="drawer-group">
          <h4>归档信息</h4>
          <dl>
            <div><dt>归档时间</dt><dd>{{ device.archivedAt }}</dd></div>
            <div><dt>归档原因</dt><dd>{{ device.archiveReason }}</dd></div>
            <div><dt>归档说明</dt><dd>{{ device.deviceStatus === '已归档' ? '已从常用台账隐藏，可通过恢复档案重新启用。' : '当前未归档。' }}</dd></div>
          </dl>
        </section>

        <section class="drawer-group">
          <h4>操作记录</h4>
          <dl>
            <div><dt>接入能力</dt><dd>{{ device.moduleOptions.join(' / ') }}</dd></div>
            <div><dt>交付备注</dt><dd>{{ device.archive.remark }}</dd></div>
          </dl>
          <ul class="drawer-log">
            <li v-for="log in device.handoverLogs" :key="log">{{ log }}</li>
          </ul>
        </section>
      </div>

      <footer class="drawer__footer">
        <button
          v-if="device.deviceStatus !== '已归档'"
          class="drawer__btn drawer__btn--ghost"
          type="button"
          @click="$emit('action', 'edit')"
        >
          编辑档案
        </button>
        <button
          v-if="device.deviceStatus === '已归档'"
          class="drawer__btn drawer__btn--ghost"
          type="button"
          @click="$emit('action', 'restore')"
        >
          恢复档案
        </button>
        <button class="drawer__btn drawer__btn--ghost" type="button" @click="$emit('action', 'logs')">查看日志</button>
        <button class="drawer__btn" type="button" @click="$emit('close')">关闭</button>
      </footer>
    </aside>
  </div>
</template>

<script setup>
defineProps({
  open: {
    type: Boolean,
    required: true
  },
  device: {
    type: Object,
    default: null
  }
})

defineEmits(['close', 'action'])
</script>

<style scoped>
.drawer-wrap {
  position: fixed;
  inset: 0;
  z-index: 80;
}

.drawer-wrap__mask {
  position: absolute;
  inset: 0;
  background: rgba(17, 24, 39, 0.18);
  backdrop-filter: blur(2px);
}

.drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: min(520px, 100vw);
  height: 100vh;
  background: #fff;
  box-shadow: -12px 0 28px rgba(24, 47, 96, 0.14);
  display: flex;
  flex-direction: column;
}

.drawer__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 20px 18px;
  border-bottom: 1px solid #edf1f8;
}

.drawer__eyebrow {
  margin: 0;
  color: #6f88c8;
  font-size: 12px;
  font-weight: 700;
}

.drawer__title {
  margin: 8px 0 6px;
  color: #23304a;
  font-size: 22px;
}

.drawer__subtitle {
  margin: 0;
  color: #7c879a;
  font-size: 13px;
}

.drawer__close {
  width: 32px;
  height: 32px;
  border: 1px solid #dfe5f2;
  border-radius: 8px;
  background: #fff;
  color: #64748b;
  cursor: pointer;
}

.drawer__body {
  flex: 1;
  overflow: auto;
  padding: 18px 20px 24px;
}

.drawer__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid #edf1f8;
  background: #fbfcff;
}

.drawer__btn {
  height: 34px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: var(--color-primary);
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.drawer__btn--ghost {
  border: 1px solid #dce3f1;
  background: #fff;
  color: #5c6d87;
}

.drawer-group + .drawer-group {
  margin-top: 18px;
}

.drawer-group {
  padding: 16px;
  border: 1px solid #ebeff7;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #fbfcff 100%);
}

.drawer-group h4 {
  margin: 0 0 14px;
  color: #2f3b52;
  font-size: 15px;
}

.drawer-group dl {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  margin: 0;
}

.drawer-group dt {
  color: #8c97aa;
  font-size: 12px;
}

.drawer-group dd {
  margin: 4px 0 0;
  color: #344154;
  font-size: 14px;
  line-height: 1.5;
}

.drawer-log {
  margin: 14px 0 0;
  padding-left: 18px;
  color: #5e6d82;
  font-size: 13px;
}

.drawer-log li + li {
  margin-top: 8px;
}
</style>
