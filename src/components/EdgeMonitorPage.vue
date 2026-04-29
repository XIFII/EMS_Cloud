<template>
  <div>
    <EdgeMonitorListPage
      v-if="pageMode === 'list'"
      :summary="summary"
      :devices="localDevices"
      :more-menu-device-id="monitorMoreMenuDeviceId"
      @open-detail="$emit('open-detail', $event)"
      @open-modal="openModal"
      @toggle-more="toggleMore"
    />

    <EdgeMonitorDetailPage
      v-else-if="selectedDevice"
      :device="selectedDevice"
      @back="$emit('back-to-list')"
      @open-modal="openModal"
    />

    <MonitorActionModal
      v-if="activeMonitorModal"
      :open="Boolean(activeMonitorModal)"
      :mode="activeMonitorModal"
      :device="selectedDevice"
      :child-device="selectedChildDevice"
      :algorithm="selectedAlgorithm"
      :public-versions="publicAlgorithmVersions"
      @close="closeModal"
      @submit="handleModalSubmit"
    />

    <div v-if="actionFeedback" class="feedback-bar">
      <span>{{ actionFeedback }}</span>
      <button type="button" @click="actionFeedback = ''">关闭</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import EdgeMonitorDetailPage from './EdgeMonitorDetailPage.vue'
import EdgeMonitorListPage from './EdgeMonitorListPage.vue'
import MonitorActionModal from './MonitorActionModal.vue'

const clone = (value) => JSON.parse(JSON.stringify(value))

const props = defineProps({
  summary: {
    type: Object,
    required: true
  },
  devices: {
    type: Array,
    required: true
  },
  pageMode: {
    type: String,
    required: true
  },
  selectedDeviceId: {
    type: String,
    default: ''
  },
  publicAlgorithmVersions: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['open-detail', 'back-to-list', 'select-device'])

const activeMonitorModal = ref(null)
const actionFeedback = ref('')
const monitorMoreMenuDeviceId = ref(null)
const selectedChildDeviceId = ref('')
const selectedAlgorithmId = ref('')
const localDevices = ref(clone(props.devices))

const selectedDevice = computed(
  () => localDevices.value.find((device) => device.id === props.selectedDeviceId) ?? localDevices.value[0] ?? null
)

const selectedChildDevice = computed(
  () => selectedDevice.value?.childDevices?.find((child) => child.id === selectedChildDeviceId.value) ?? null
)

const selectedAlgorithm = computed(
  () => selectedDevice.value?.algorithms?.find((algorithm) => algorithm.id === selectedAlgorithmId.value) ?? null
)

const algorithmModes = new Set([
  'algorithm-version-detail',
  'select-public-algorithm-version',
  'disable-algorithm-runtime',
  'algorithm-operation-history'
])

const openModal = (mode, deviceId, contextId = '') => {
  if (deviceId) {
    emit('select-device', deviceId)
  }
  selectedAlgorithmId.value = algorithmModes.has(mode) ? contextId : ''
  selectedChildDeviceId.value = algorithmModes.has(mode) ? '' : contextId
  activeMonitorModal.value = mode
  monitorMoreMenuDeviceId.value = null
}

const closeModal = () => {
  activeMonitorModal.value = null
  selectedChildDeviceId.value = ''
  selectedAlgorithmId.value = ''
}

const toggleMore = (deviceId) => {
  monitorMoreMenuDeviceId.value = monitorMoreMenuDeviceId.value === deviceId ? null : deviceId
}

const updateSelectedDevice = (updater) => {
  if (!selectedDevice.value) return
  localDevices.value = localDevices.value.map((device) =>
    device.id === selectedDevice.value.id ? updater(clone(device)) : device
  )
}

const updateSelectedAlgorithm = (updater) => {
  if (!selectedAlgorithm.value) return
  updateSelectedDevice((device) => ({
    ...device,
    algorithms: device.algorithms.map((algorithm) =>
      algorithm.id === selectedAlgorithm.value.id ? updater({ ...algorithm }) : algorithm
    )
  }))
}

const nowText = () => '2026-04-24 16:30:00'

const handleModalSubmit = (payload) => {
  const message = typeof payload === 'string' ? payload : payload.message
  const selectedVersionId = typeof payload === 'string' ? '' : payload.selectedVersionId
  const deployType = typeof payload === 'string' ? 'common' : payload.deployType
  const customDeployForm = typeof payload === 'string' ? null : payload.customDeployForm

  if (activeMonitorModal.value === 'refresh') {
    updateSelectedDevice((device) => ({
      ...device,
      lastSyncedAt: '刚刚',
      lastReportedAt: nowText(),
      eventLogs: [
        { time: nowText(), type: 'sync', title: '手动刷新状态', detail: '已重新拉取设备状态与点位统计。' },
        ...device.eventLogs
      ]
    }))
  }

  if (activeMonitorModal.value === 'select-public-algorithm-version') {
    if (deployType === 'custom') {
      const customVersion = customDeployForm?.version || `${selectedAlgorithm.value?.algorithmId ?? 'ALG'}-CUSTOM`
      const packageName = customDeployForm?.packageName || `${selectedAlgorithm.value?.algorithmId ?? 'algorithm'}-custom.zip`
      const checksum = customDeployForm?.checksum || 'sha256:demo...custom'
      updateSelectedAlgorithm((algorithm) => ({
        ...algorithm,
        currentVersion: customVersion,
        versionSource: '定制版',
        runtimeStatus: '运行中',
        customPackageName: packageName,
        packageChecksum: checksum,
        lastDeployedAt: nowText(),
        lastValidatedAt: nowText()
      }))
      actionFeedback.value = selectedAlgorithm.value
        ? `已下发 ${selectedAlgorithm.value.name} 的定制版 ${customVersion}。`
        : message
      closeModal()
      return
    }

    const version = props.publicAlgorithmVersions.find((item) => item.id === selectedVersionId)
    if (!version) {
      actionFeedback.value = '当前算法暂无可下发的已发布通用版本。'
      closeModal()
      return
    }
    updateSelectedAlgorithm((algorithm) => ({
      ...algorithm,
      currentVersion: version.version,
      versionSource: '通用版',
      runtimeStatus: '运行中',
      customPackageName: '--',
      packageChecksum: version.checksum,
      lastDeployedAt: nowText()
    }))
    actionFeedback.value = selectedAlgorithm.value
      ? `已下发 ${selectedAlgorithm.value.name} 至 ${version.version}。`
      : message
    closeModal()
    return
  }

  if (activeMonitorModal.value === 'disable-algorithm-runtime') {
    updateSelectedAlgorithm((algorithm) => ({
      ...algorithm,
      runtimeStatus: '停用'
    }))
  }

  actionFeedback.value = message
  closeModal()
}
</script>

<style scoped>
.feedback-bar {
  position: fixed;
  right: 18px;
  bottom: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid #d9e7ff;
  border-radius: 12px;
  background: linear-gradient(90deg, rgba(42, 106, 236, 0.1), rgba(42, 106, 236, 0.02));
  color: #3960b0;
  font-size: 13px;
  box-shadow: var(--shadow-soft);
  z-index: 50;
}

.feedback-bar button {
  height: 30px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 8px;
  background: #fff;
  color: #5c6d87;
  font: inherit;
  cursor: pointer;
}
</style>
