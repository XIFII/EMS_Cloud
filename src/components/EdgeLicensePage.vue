<template>
  <section class="edge-page">
    <header class="edge-page__header">
      <div>
        <h2>边缘设备出库档案</h2>
        <p>围绕内部仓库入库、商户出库交付和设备归档闭环管理边缘 EMS 硬件档案。</p>
      </div>
      <div class="header-actions">
        <button class="ghost-btn" type="button" @click="openModal('batch-import')">批量导入</button>
        <button class="page-primary-btn" type="button" @click="openModal('create')">新增设备档案</button>
      </div>
    </header>

    <div class="metric-grid">
      <OverviewMetricCard title="待出库设备数" :value="derivedSummary.pendingShipment" hint="待指定商户出库" tone="amber" />
      <OverviewMetricCard title="已出库设备数" :value="derivedSummary.shipped" hint="已交付商户运行中" tone="green" />
      <OverviewMetricCard title="已归档设备数" :value="derivedSummary.archived" hint="保留审计和交付记录" tone="slate" />
      <OverviewMetricCard title="待处理设备数" :value="derivedSummary.pendingShipment + derivedSummary.archived" hint="待出库与归档设备总览" tone="blue" />
    </div>

    <div v-if="feedbackText" class="feedback-bar">
      <span>{{ feedbackText }}</span>
      <button type="button" @click="feedbackText = ''">知道了</button>
    </div>

    <section class="license-panel">
      <div class="license-panel__toolbar">
        <div>
          <h3>边缘 EMS 仓储与交付台账</h3>
          <p>支持状态筛选、商户搜索、批量操作和状态驱动的出库/归档流程。</p>
        </div>
        <div class="toolbar-actions">
          <input v-model.trim="searchKeyword" class="toolbar-input" type="text" placeholder="搜索设备名称 / 编码 / SN / 所属商户" />
          <select v-model="selectedStatus" class="toolbar-select">
            <option value="全部">全部状态</option>
            <option value="待出库">待出库</option>
            <option value="已出库">已出库</option>
            <option value="已归档">已归档</option>
          </select>
          <select v-model="selectedOwner" class="toolbar-select">
            <option value="">全部负责人</option>
            <option v-for="owner in ownerOptions" :key="owner" :value="owner">{{ owner }}</option>
          </select>
          <button class="ghost-btn" type="button" @click="openModal('batch-shipment')">批量出库</button>
          <button class="ghost-btn" type="button" @click="openModal('batch-archive')">批量归档</button>
          <button class="ghost-btn" type="button" @click="openModal('export')">导出</button>
        </div>
      </div>

      <div class="license-panel__scroll">
        <table class="license-table">
          <thead>
            <tr>
              <th>
                <input
                  :checked="allSelectableChecked"
                  type="checkbox"
                  @change="toggleSelectAll($event.target.checked)"
                />
              </th>
              <th>设备名称</th>
              <th>设备编码</th>
              <th>设备型号</th>
              <th>SN</th>
              <th>所属商户</th>
              <th>客户</th>
              <th>系统版本号</th>
              <th>设备状态</th>
              <th>入库时间</th>
              <th>出库时间</th>
              <th>负责人</th>
              <th>最近上线时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="device in filteredDevices" :key="device.id" @click="openDrawer(device)">
              <td @click.stop>
                <input
                  :checked="selectedDeviceIds.includes(device.id)"
                  :disabled="device.deviceStatus === '已归档'"
                  type="checkbox"
                  @change="toggleSelect(device.id, $event.target.checked)"
                />
              </td>
              <td>{{ device.name }}</td>
              <td>{{ device.code }}</td>
              <td>{{ device.model }}</td>
              <td>{{ device.sn }}</td>
              <td>{{ displayProject(device) }}</td>
              <td>{{ device.customer }}</td>
              <td>{{ device.systemVersion }}</td>
              <td><StatusBadge :label="device.deviceStatus" :tone="statusTone(device.deviceStatus)" /></td>
              <td>{{ device.storedAt }}</td>
              <td>{{ device.shippedAt }}</td>
              <td>{{ device.owner }}</td>
              <td>{{ device.lastOnlineAt }}</td>
              <td>
                <div class="table-actions" @click.stop>
                  <button type="button" @click="openDrawer(device)">查看档案</button>
                  <template v-for="action in primaryActions(device)" :key="action.key">
                    <button type="button" @click="openModal(action.mode, device)">{{ action.label }}</button>
                  </template>
                  <div v-if="moreActions(device).length" class="more-wrap">
                    <button type="button" @click="toggleMore(device.id)">更多</button>
                    <div v-if="licenseMoreMenuDeviceId === device.id" class="more-menu">
                      <button v-for="action in moreActions(device)" :key="action.key" type="button" @click="openModal(action.mode, device)">
                        {{ action.label }}
                      </button>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr v-if="!filteredDevices.length">
              <td colspan="14" class="empty-cell">当前筛选条件下暂无设备。</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <LicenseDetailDrawer
      :open="drawerOpen"
      :device="selectedDevice"
      @close="drawerOpen = false"
      @action="handleDrawerAction"
    />

    <LicenseActionModal
      v-if="activeLicenseModal && activeLicenseModal !== 'logs'"
      :open="Boolean(activeLicenseModal)"
      :mode="activeLicenseModal"
      :device="selectedDevice"
      :selected-devices="selectedDevices"
      :project-options="projectOptions"
      @close="closeModal"
      @submit="handleModalSubmit"
    />

    <LicenseOperationLogModal
      :open="activeLicenseModal === 'logs'"
      :device="selectedDevice"
      :logs="selectedDevice?.handoverLogs ?? []"
      @close="closeModal"
    />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import LicenseActionModal from './LicenseActionModal.vue'
import LicenseDetailDrawer from './LicenseDetailDrawer.vue'
import LicenseOperationLogModal from './LicenseOperationLogModal.vue'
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
  projectOptions: {
    type: Array,
    default: () => []
  }
})

const clone = (value) => JSON.parse(JSON.stringify(value))

const localDevices = ref(clone(props.devices))
const drawerOpen = ref(false)
const selectedDeviceId = ref(localDevices.value[0]?.id ?? '')
const feedbackText = ref('')
const activeLicenseModal = ref(null)
const licenseMoreMenuDeviceId = ref(null)
const searchKeyword = ref('')
const selectedStatus = ref('全部')
const selectedOwner = ref('')
const selectedDeviceIds = ref([])

const selectedDevice = computed(
  () => localDevices.value.find((device) => device.id === selectedDeviceId.value) ?? null
)

const selectedDevices = computed(() =>
  localDevices.value.filter((device) => selectedDeviceIds.value.includes(device.id))
)

const filteredDevices = computed(() => {
  const keyword = searchKeyword.value.toLowerCase()
  return localDevices.value.filter((device) => {
    const matchesKeyword =
      !keyword ||
      [device.name, device.code, device.sn, device.siteName, device.customer].some((field) =>
        String(field).toLowerCase().includes(keyword)
      )

    const matchesStatus = selectedStatus.value === '全部' || device.deviceStatus === selectedStatus.value
    const matchesOwner = !selectedOwner.value || device.owner === selectedOwner.value

    return matchesKeyword && matchesStatus && matchesOwner
  })
})

const ownerOptions = computed(() => [...new Set(localDevices.value.map((device) => device.owner).filter(Boolean))])

const derivedSummary = computed(() => ({
  pendingShipment: localDevices.value.filter((device) => device.deviceStatus === '待出库').length,
  shipped: localDevices.value.filter((device) => device.deviceStatus === '已出库').length,
  archived: localDevices.value.filter((device) => device.deviceStatus === '已归档').length
}))

const selectableFilteredIds = computed(() =>
  filteredDevices.value.filter((device) => device.deviceStatus !== '已归档').map((device) => device.id)
)

const allSelectableChecked = computed(
  () =>
    selectableFilteredIds.value.length > 0 &&
    selectableFilteredIds.value.every((id) => selectedDeviceIds.value.includes(id))
)

const displayProject = (device) => {
  if (device.deviceStatus === '待出库') return '--'
  return device.siteName
}

const statusTone = (status) => {
  if (status === '已出库') return 'green'
  if (status === '待出库') return 'amber'
  return 'slate'
}

const primaryActions = (device) => {
  switch (device.deviceStatus) {
    case '待出库':
      return [
        { key: 'shipment', label: '出库登记', mode: 'shipment' },
        { key: 'edit', label: '编辑档案', mode: 'edit' }
      ]
    case '已出库':
      return [
        { key: 'reassign', label: '调整商户', mode: 'reassign' },
        { key: 'logs', label: '查看日志', mode: 'logs' }
      ]
    case '已归档':
      return [
        { key: 'restore', label: '恢复档案', mode: 'restore' },
        { key: 'logs', label: '查看日志', mode: 'logs' }
      ]
    default:
      return []
  }
}

const moreActions = (device) => {
  switch (device.deviceStatus) {
    case '待出库':
      return [
        { key: 'archive', label: '归档设备', mode: 'archive' },
        { key: 'logs', label: '查看日志', mode: 'logs' }
      ]
    case '已出库':
      return [
        { key: 'shipment', label: '再次出库登记', mode: 'shipment' },
        { key: 'archive', label: '归档设备', mode: 'archive' },
        { key: 'logs', label: '查看日志', mode: 'logs' }
      ]
    default:
      return []
  }
}

const openDrawer = (device) => {
  selectedDeviceId.value = device.id
  drawerOpen.value = true
  licenseMoreMenuDeviceId.value = null
}

const openModal = (mode, device = null) => {
  if (device) {
    selectedDeviceId.value = device.id
  }

  if ((mode === 'batch-shipment' || mode === 'batch-archive') && !selectedDevices.value.length) {
    feedbackText.value = '请先勾选设备后再执行批量操作。'
    return
  }

  if (mode === 'batch-shipment') {
    const invalid = selectedDevices.value.some((item) => item.deviceStatus !== '待出库')
    if (invalid) {
      feedbackText.value = '批量出库仅支持待出库设备。'
      return
    }
  }

  if (mode === 'batch-archive') {
    const invalid = selectedDevices.value.some((item) => item.deviceStatus === '已归档')
    if (invalid) {
      feedbackText.value = '已归档设备不能重复归档。'
      return
    }
  }

  activeLicenseModal.value = mode
  licenseMoreMenuDeviceId.value = null
}

const closeModal = () => {
  activeLicenseModal.value = null
}

const toggleMore = (deviceId) => {
  licenseMoreMenuDeviceId.value = licenseMoreMenuDeviceId.value === deviceId ? null : deviceId
}

const toggleSelect = (deviceId, checked) => {
  const next = new Set(selectedDeviceIds.value)
  if (checked) next.add(deviceId)
  else next.delete(deviceId)
  selectedDeviceIds.value = [...next]
}

const toggleSelectAll = (checked) => {
  selectedDeviceIds.value = checked ? [...selectableFilteredIds.value] : []
}

const applyProject = (device, projectId) => {
  const project = props.projectOptions.find((item) => item.id === projectId)
  if (!project) return
  device.projectId = project.id
  device.siteName = project.name
  device.customer = project.customer
  device.projectOwner = project.owner
  device.deliveryProject = project.name
}

const updateDevice = (deviceId, patch) => {
  localDevices.value = localDevices.value.map((device) => (device.id === deviceId ? { ...device, ...patch } : device))
}

const createImportedDevice = (index) => ({
  id: `edge-import-${Date.now()}-${index}`,
  code: `EDGE-EMS-IMP${index + 1}`,
  name: `批量导入设备 ${index + 1}`,
  model: 'ZE-EDGE-2600',
  sn: `SN-IMPORT-${Date.now()}-${index + 1}`,
  projectId: '',
  siteName: '--',
  customer: '--',
  systemVersion: 'SYS 2.2.0',
  deviceStatus: '待出库',
  warehouseLocation: '华东总仓 E-01',
  storedAt: '2026-04-24 11:30:00',
  shippedAt: '--',
  shippedBy: '--',
  owner: '仓储管理员',
  projectOwner: '--',
  lastOnlineAt: '--',
  hardwareVersion: 'HW 2.1',
  manufactureDate: '2026-04-24',
  deliveryProject: '--',
  deliveryStatus: '待出库',
  moduleOptions: ['实时监控', '云边协同', '远程访问'],
  handoverLogs: ['2026-04-24 11:30 批量导入进入内部仓库'],
  archivedAt: '--',
  archiveReason: '--',
  archive: {
    remark: '通过批量导入生成的待出库设备档案。',
    network: '未接入',
    installLocation: '华东总仓 E-01'
  }
})

const handleModalSubmit = ({ mode, message, values }) => {
  const device = selectedDevice.value

  if (mode === 'create') {
    localDevices.value = [
      {
        id: `edge-local-${Date.now()}`,
        code: values.code,
        name: values.name,
        model: values.model,
        sn: values.sn,
        projectId: '',
        siteName: '--',
        customer: '--',
        systemVersion: values.systemVersion,
        deviceStatus: '待出库',
        warehouseLocation: values.warehouseLocation,
        storedAt: values.storedAt,
        shippedAt: '--',
        shippedBy: '--',
        owner: values.owner,
        projectOwner: '--',
        lastOnlineAt: '--',
        hardwareVersion: values.hardwareVersion,
        manufactureDate: values.manufactureDate,
        deliveryProject: '--',
        deliveryStatus: '待出库',
        moduleOptions: values.moduleOptions,
        handoverLogs: [`${values.storedAt} 完成内部仓库入库登记`],
        archivedAt: '--',
        archiveReason: '--',
        archive: {
          remark: values.remark,
          network: '未接入',
          installLocation: values.warehouseLocation
        }
      },
      ...localDevices.value
    ]
  }

  if (mode === 'edit' && device) {
    updateDevice(device.id, {
      code: values.code,
      name: values.name,
      model: values.model,
      sn: values.sn,
      systemVersion: values.systemVersion,
      owner: values.owner,
      hardwareVersion: values.hardwareVersion,
      warehouseLocation: values.warehouseLocation,
      archive: {
        ...device.archive,
        remark: values.remark,
        installLocation: values.warehouseLocation
      }
    })
  }

  if (mode === 'shipment' && device) {
    const patch = {
      deviceStatus: '已出库',
      shippedAt: values.shippedAt,
      shippedBy: values.shippedBy,
      deliveryStatus: '已交付'
    }
    applyProject(device, values.projectId)
    updateDevice(device.id, {
      ...patch,
      projectId: device.projectId,
      siteName: device.siteName,
      customer: device.customer,
      projectOwner: device.projectOwner,
      deliveryProject: device.deliveryProject
    })
  }

  if (mode === 'reassign' && device) {
    applyProject(device, values.projectId)
    updateDevice(device.id, {
      projectId: device.projectId,
      siteName: device.siteName,
      customer: device.customer,
      projectOwner: device.projectOwner,
      deliveryProject: device.deliveryProject
    })
  }

  if (mode === 'archive' && device) {
    updateDevice(device.id, {
      deviceStatus: '已归档',
      archivedAt: values.archivedAt,
      archiveReason: values.archiveReason
    })
    selectedDeviceIds.value = selectedDeviceIds.value.filter((id) => id !== device.id)
  }

  if (mode === 'restore' && device) {
    updateDevice(device.id, {
      deviceStatus: '待出库',
      archivedAt: '--',
      archiveReason: '--'
    })
  }

  if (mode === 'batch-import') {
    localDevices.value = [createImportedDevice(0), createImportedDevice(1), ...localDevices.value]
  }

  if (mode === 'batch-shipment') {
    localDevices.value = localDevices.value.map((item) => {
      if (!selectedDeviceIds.value.includes(item.id)) return item
      const project = props.projectOptions.find((entry) => entry.id === values.projectId)
      return {
        ...item,
        deviceStatus: '已出库',
        projectId: project?.id ?? item.projectId,
        siteName: project?.name ?? item.siteName,
        customer: project?.customer ?? item.customer,
        projectOwner: project?.owner ?? item.projectOwner,
        deliveryProject: project?.name ?? item.deliveryProject,
        deliveryStatus: '已交付',
        shippedAt: values.shippedAt,
        shippedBy: values.shippedBy
      }
    })
    selectedDeviceIds.value = []
  }

  if (mode === 'batch-archive') {
    localDevices.value = localDevices.value.map((item) =>
      selectedDeviceIds.value.includes(item.id)
        ? {
            ...item,
            deviceStatus: '已归档',
            archivedAt: values.archivedAt,
            archiveReason: values.archiveReason
          }
        : item
    )
    selectedDeviceIds.value = []
  }

  feedbackText.value = message
  closeModal()
}

const handleDrawerAction = (action) => {
  if (action === 'edit') openModal('edit', selectedDevice.value)
  if (action === 'logs') openModal('logs', selectedDevice.value)
  if (action === 'restore') openModal('restore', selectedDevice.value)
}
</script>

<style scoped>
.edge-page {
  padding: 14px;
}

.edge-page__header,
.license-panel__toolbar,
.toolbar-actions,
.feedback-bar,
.header-actions {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.edge-page__header {
  margin-bottom: 14px;
}

.edge-page__header h2,
.license-panel__toolbar h3 {
  margin: 0;
  color: #23304a;
}

.edge-page__header h2 {
  font-size: 24px;
}

.edge-page__header p,
.license-panel__toolbar p {
  margin: 8px 0 0;
  color: #76839a;
  font-size: 13px;
}

.header-actions,
.toolbar-actions {
  justify-content: flex-end;
  flex-wrap: wrap;
}

.toolbar-input,
.toolbar-select {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #5f6d85;
  font: inherit;
}

.toolbar-input {
  min-width: 220px;
}

.page-primary-btn,
.ghost-btn,
.feedback-bar button,
.table-actions button,
.more-menu button {
  font: inherit;
}

.page-primary-btn {
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: var(--color-primary);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.ghost-btn {
  height: 36px;
  padding: 0 14px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #5c6d87;
  cursor: pointer;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.feedback-bar {
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid #d9e7ff;
  border-radius: 12px;
  background: linear-gradient(90deg, rgba(42, 106, 236, 0.1), rgba(42, 106, 236, 0.02));
  color: #3960b0;
  font-size: 13px;
}

.feedback-bar button {
  height: 30px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 8px;
  background: #fff;
  color: #5c6d87;
  cursor: pointer;
}

.license-panel {
  margin-top: 14px;
  border: 1px solid rgba(231, 236, 246, 0.9);
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.license-panel__toolbar {
  padding: 18px;
  border-bottom: 1px solid #edf1f8;
}

.license-panel__scroll {
  overflow: auto;
  padding: 0 14px 14px;
}

.license-table {
  width: 100%;
  min-width: 1720px;
  border-collapse: collapse;
}

.license-table thead th {
  padding: 12px;
  color: #334155;
  font-size: 13px;
  text-align: left;
  background: #fafbfd;
  white-space: nowrap;
}

.license-table tbody td {
  padding: 14px 12px;
  border-bottom: 1px solid #eef2f8;
  color: #637287;
  font-size: 13px;
  vertical-align: middle;
}

.license-table tbody tr {
  cursor: pointer;
}

.license-table tbody tr:hover {
  background: #fbfcff;
}

.empty-cell {
  text-align: center;
  color: #8c97aa;
}

.table-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
}

.table-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font-size: 13px;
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
  min-width: 168px;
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

@media (max-width: 1280px) {
  .metric-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 980px) {
  .edge-page__header,
  .license-panel__toolbar,
  .feedback-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .metric-grid {
    grid-template-columns: 1fr;
  }
}
</style>
