<template>
  <BaseModal
    :open="open"
    :title="meta.title"
    :description="meta.description"
    :eyebrow="meta.eyebrow"
    :danger="meta.danger"
    @close="$emit('close')"
  >
    <template v-if="device">
      <div class="device-summary">
        <strong>{{ device.name }}</strong>
        <span>{{ device.code }} · {{ device.siteName }}</span>
      </div>
    </template>

    <template v-if="mode === 'remote' && device">
      <dl class="detail-list">
        <div><dt>访问入口</dt><dd>{{ device.remoteAccess.path }}</dd></div>
        <div><dt>令牌状态</dt><dd>{{ device.remoteAccess.tokenStatus }}</dd></div>
        <div><dt>最近访问人</dt><dd>{{ device.remoteAccess.lastVisitedBy }}</dd></div>
        <div><dt>访问说明</dt><dd>通过云端代理入口访问边缘设备控制台，本演示不建立真实代理连接。</dd></div>
      </dl>
    </template>

    <template v-else-if="mode === 'refresh'">
      <div class="warn-box">
        <p>确认后将重新拉取设备心跳、点位统计、在线状态和最近同步时间。</p>
      </div>
    </template>

    <template v-else-if="mode === 'sync-algorithms' && device">
      <div class="warn-box">
        <p>确认后将从边缘设备同步算法实例、当前版本、运行状态、项目定制包和最近验证结果。</p>
      </div>
    </template>

    <template v-else-if="mode === 'algorithm-version-detail' && algorithm">
      <dl class="detail-list">
        <div><dt>算法名称</dt><dd>{{ algorithm.name }}</dd></div>
        <div><dt>当前版本</dt><dd>{{ algorithm.currentVersion }}</dd></div>
        <div><dt>版本来源</dt><dd>{{ algorithm.versionSource }}</dd></div>
        <div><dt>运行状态</dt><dd>{{ algorithm.runtimeStatus }}</dd></div>
        <div><dt>CPU占用</dt><dd>{{ resourcePercent(algorithm.resourceUsage?.cpuUsage) }}</dd></div>
        <div><dt>内存占用</dt><dd>{{ resourcePercent(algorithm.resourceUsage?.memoryUsage) }} · {{ algorithmMemorySummary(algorithm.resourceUsage) }}</dd></div>
        <div><dt>算法包</dt><dd>{{ algorithm.customPackageName }}</dd></div>
        <div><dt>校验摘要</dt><dd>{{ algorithm.packageChecksum }}</dd></div>
      </dl>
    </template>

    <template v-else-if="mode === 'select-public-algorithm-version' && algorithm">
      <div class="form-grid">
        <div class="segmented field--wide">
          <button type="button" :class="{ 'is-active': deployType === 'common' }" @click="deployType = 'common'">通用版</button>
          <button type="button" :class="{ 'is-active': deployType === 'custom' }" @click="deployType = 'custom'">定制版</button>
        </div>
        <label class="field">
          <span>当前版本</span>
          <input :value="algorithm.currentVersion" readonly />
        </label>
        <label v-if="deployType === 'common'" class="field">
          <span>目标通用版本</span>
          <select v-model="selectedVersionId">
            <option
              v-for="version in availablePublicVersions"
              :key="version.id"
              :value="version.id"
            >
              {{ version.version }} · {{ version.runtime }}
            </option>
          </select>
        </label>
        <label v-if="deployType === 'common'" class="field">
          <span>兼容系统版本</span>
          <input :value="selectedVersion?.compatibleSystemVersions.join(' / ') ?? '--'" readonly />
        </label>
        <label v-if="deployType === 'common'" class="field">
          <span>发布说明</span>
          <textarea :value="selectedVersion?.releaseNote ?? '当前算法暂无可下发的已发布通用版本。'" rows="4" readonly></textarea>
        </label>
        <template v-else>
          <label class="field">
            <span>定制包版本号</span>
            <input v-model="customDeployForm.version" />
          </label>
          <label class="field">
            <span>算法包文件</span>
            <input v-model="customDeployForm.packageName" />
          </label>
          <label class="field">
            <span>校验摘要</span>
            <input v-model="customDeployForm.checksum" />
          </label>
          <label class="field">
            <span>适配说明</span>
            <textarea v-model="customDeployForm.note" rows="4"></textarea>
          </label>
        </template>
      </div>
    </template>

    <template v-else-if="mode === 'disable-algorithm-runtime' && algorithm">
      <div class="warn-box">
        <p>确认后将停用 {{ algorithm.name }} 当前运行实例。停用只影响当前边缘设备，不影响通用版本库和其他设备。</p>
      </div>
    </template>

    <template v-else-if="mode === 'algorithm-operation-history' && algorithm">
      <ul class="timeline">
        <li>
          <strong>版本下发 · {{ algorithm.currentVersion }}</strong>
          <span>{{ algorithm.lastDeployedAt }}</span>
          <p>{{ algorithm.name }} 当前版本来源为 {{ algorithm.versionSource }}，运行状态为 {{ algorithm.runtimeStatus }}。</p>
        </li>
        <li>
          <strong>验证记录 · {{ algorithm.lastValidatedAt }}</strong>
          <span>{{ algorithm.owner }}</span>
          <p>最近一次验证通过后允许进入项目下发窗口。</p>
        </li>
      </ul>
    </template>

    <template v-else-if="mode === 'child-points' && childDevice">
      <div class="point-summary">
        <strong>{{ childDevice.name }}</strong>
        <span>{{ childDevice.code }} · {{ childDevice.type }} · {{ childDevice.protocol }}</span>
      </div>
      <div class="point-filter-bar">
        <input v-model.trim="pointKeyword" type="text" placeholder="搜索测点名称 / 编码" />
        <select v-model="pointStatusFilter">
          <option value="">全部测点状态</option>
          <option>正常</option>
          <option>告警</option>
          <option>异常</option>
        </select>
      </div>
      <div class="point-table-wrap">
        <table class="point-table">
          <thead>
            <tr>
              <th>测点名称</th>
              <th>测点编码</th>
              <th>当前值</th>
              <th>单位</th>
              <th>测点状态</th>
              <th>质量标识</th>
              <th>更新时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="point in filteredPoints" :key="point.id">
              <td>{{ point.name }}</td>
              <td>{{ point.code }}</td>
              <td>{{ pointValue(point).value }}</td>
              <td>{{ pointValue(point).unit }}</td>
              <td>{{ point.status }}</td>
              <td>{{ point.status === '正常' ? 'Good' : 'Bad' }}</td>
              <td>{{ point.updatedAt }}</td>
            </tr>
          </tbody>
        </table>
        <div v-if="!filteredPoints.length" class="empty-state">当前筛选条件下暂无测点。</div>
      </div>
    </template>

    <template v-else-if="mode === 'child-alarms' && childDevice">
      <ul class="timeline">
        <li>
          <strong>{{ childDevice.name }} · {{ childDevice.alert }}</strong>
          <span>{{ childDevice.dataUpdatedAt }}</span>
          <p>当前子设备在线状态为 {{ childDevice.status === 'online' ? '在线' : '离线' }}，测点状态为 {{ childDevice.pointStatus }}。</p>
        </li>
      </ul>
    </template>

    <template v-else-if="mode === 'reboot' && device">
      <div class="warn-box warn-box--danger">
        <p>重启期间设备将短暂不可达，远程访问、同步任务与边缘策略会临时中断。</p>
      </div>
    </template>

    <template v-else-if="mode === 'logs' && device">
      <ul class="timeline">
        <li v-for="item in device.eventLogs" :key="`${item.time}-${item.title}`">
          <strong>{{ item.title }}</strong>
          <span>{{ item.time }}</span>
          <p>{{ item.detail }}</p>
        </li>
      </ul>
    </template>

    <template v-else-if="mode === 'version-history' && device">
      <ul class="timeline">
        <li v-for="item in device.versionHistory" :key="`${item.time}-${item.version}`">
          <strong>{{ item.type }} · {{ item.version }}</strong>
          <span>{{ item.time }}</span>
          <p>{{ item.note }}</p>
        </li>
      </ul>
    </template>

    <template #footer>
      <button class="btn btn--ghost" type="button" @click="$emit('close')">取消</button>
      <button
        v-for="action in footerActions"
        :key="action.key"
        class="btn"
        :class="{ 'btn--danger': action.danger }"
        type="button"
        @click="$emit('submit', { message: action.message, selectedVersionId, deployType, customDeployForm: { ...customDeployForm } })"
      >
        {{ action.label }}
      </button>
    </template>
  </BaseModal>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import BaseModal from './BaseModal.vue'

const props = defineProps({
  open: {
    type: Boolean,
    required: true
  },
  mode: {
    type: String,
    required: true
  },
  device: {
    type: Object,
    default: null
  },
  childDevice: {
    type: Object,
    default: null
  },
  algorithm: {
    type: Object,
    default: null
  },
  publicVersions: {
    type: Array,
    default: () => []
  }
})

defineEmits(['close', 'submit'])

const pointKeyword = ref('')
const pointStatusFilter = ref('')
const selectedVersionId = ref('')
const deployType = ref('common')
const customDeployForm = reactive({
  version: '',
  packageName: '',
  checksum: '',
  note: ''
})

const meta = computed(() => {
  const map = {
    remote: { eyebrow: '远程访问', title: '远程访问入口', description: '查看设备代理入口、令牌状态和访问说明。' },
    refresh: { eyebrow: '状态刷新', title: '刷新设备状态', description: '确认后将重新拉取当前设备的运行状态与同步信息。' },
    'sync-algorithms': { eyebrow: '算法管理', title: '同步算法实例', description: '从边缘侧同步算法实例、版本来源和运行状态。' },
    'algorithm-version-detail': { eyebrow: '算法版本', title: '查看算法版本', description: '查看当前算法实例的版本来源、校验摘要和验证信息。' },
    'select-public-algorithm-version': { eyebrow: '算法下发', title: '更新算法', description: '选择通用版或填写定制版包信息并下发到当前设备算法实例。' },
    'disable-algorithm-runtime': { eyebrow: '算法停用', title: '停用算法', description: '停用当前设备上的算法运行实例。' },
    'algorithm-operation-history': { eyebrow: '算法日志', title: '查看算法运行日志', description: '查看通用版、定制版下发和运行状态记录。' },
    'child-points': { eyebrow: '子设备测点', title: '查看测点状态', description: '查看子设备测点数量、测点状态和最近更新时间。' },
    'child-alarms': { eyebrow: '子设备告警', title: '查看子设备告警', description: '查看子设备当前告警和数据更新时间。' },
    reboot: { eyebrow: '高风险操作', title: '设备重启', description: '设备重启会造成短时不可达，请确认影响。', danger: true },
    logs: { eyebrow: '运维日志', title: '查看运维日志', description: '展示最近告警、同步、算法和远程访问事件。' },
    'version-history': { eyebrow: '版本记录', title: '查看版本记录', description: '展示系统版本与算法版本的变更历史。' }
  }
  return map[props.mode] ?? { eyebrow: '', title: '操作', description: '' }
})

const availablePublicVersions = computed(() =>
  props.publicVersions.filter(
    (version) =>
      version.algorithmId === props.algorithm?.algorithmId &&
      version.releaseStatus === '已发布'
  )
)

const selectedVersion = computed(() =>
  availablePublicVersions.value.find((version) => version.id === selectedVersionId.value)
)

watch(
  () => [props.mode, props.childDevice?.id, props.algorithm?.id, props.open],
  () => {
    pointKeyword.value = ''
    pointStatusFilter.value = ''
    if (props.mode === 'select-public-algorithm-version') {
      deployType.value = 'common'
      selectedVersionId.value = availablePublicVersions.value[0]?.id ?? ''
      customDeployForm.version = `${props.algorithm?.algorithmId ?? 'ALG'}-CUSTOM-2026.04.24`
      customDeployForm.packageName = `${props.algorithm?.algorithmId ?? 'algorithm'}-custom-20260424.zip`
      customDeployForm.checksum = 'sha256:demo...custom'
      customDeployForm.note = '提交后该算法实例将切换为定制版，仅影响当前边缘设备。'
    }
  },
  { immediate: true }
)

const filteredPoints = computed(() => {
  const query = pointKeyword.value.toLowerCase()
  return (props.childDevice?.points ?? []).filter((point) => {
    const matchedKeyword =
      !query || [point.name, point.code].some((field) => String(field).toLowerCase().includes(query))
    const matchedStatus = !pointStatusFilter.value || point.status === pointStatusFilter.value
    return matchedKeyword && matchedStatus
  })
})

const pointValue = (point) => {
  const text = String(point.value ?? '--')
  const match = text.match(/^(.+?)\s+([a-zA-Z%/]+|kvar|kW|V|A|Hz|C)$/)
  return match ? { value: match[1], unit: match[2] } : { value: text, unit: '--' }
}

const resourcePercent = (value) => (value === undefined || value === null ? '--' : `${value}%`)

const algorithmMemorySummary = (usage) => {
  if (!usage?.memoryUsed || !usage?.memoryLimit) return '--'
  return `${usage.memoryUsed} / ${usage.memoryLimit}`
}

const footerActions = computed(() => {
  switch (props.mode) {
    case 'remote':
      return [{ key: 'copy', label: '复制入口', message: '已复制远程访问入口（演示）。' }]
    case 'refresh':
      return [{ key: 'confirm', label: '确认刷新', message: '已刷新设备状态。' }]
    case 'sync-algorithms':
      return [{ key: 'confirm', label: '确认同步', message: '已同步设备算法实例状态。' }]
    case 'select-public-algorithm-version':
      return [{ key: 'confirm', label: '确认下发', message: '已下发算法版本。' }]
    case 'disable-algorithm-runtime':
      return [{ key: 'confirm', label: '确认停用', message: '已停用当前设备算法实例。' }]
    case 'reboot':
      return [{ key: 'confirm', label: '确认重启', danger: true, message: '已发起设备重启任务。' }]
    default:
      return []
  }
})
</script>

<style scoped>
.device-summary {
  margin-bottom: 16px;
  padding: 12px 14px;
  border: 1px solid #e3ebfb;
  border-radius: 12px;
  background: #f8fbff;
}

.device-summary strong,
.timeline strong {
  display: block;
  color: #23304a;
}

.device-summary span,
.timeline span,
.detail-list dt {
  display: block;
  margin-top: 6px;
  color: #72809a;
  font-size: 13px;
}

.detail-list,
.form-grid {
  display: grid;
  gap: 14px;
  margin: 0;
}

.detail-list dd {
  margin: 6px 0 0;
  color: #2f3b52;
  font-size: 14px;
  line-height: 1.5;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field--wide {
  grid-column: 1 / -1;
}

.field > span {
  color: #607089;
  font-size: 13px;
  font-weight: 600;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  min-height: 40px;
  padding: 10px 12px;
  border: 1px solid #dde4f1;
  border-radius: 10px;
  background: #fff;
  color: #2f3b52;
  font: inherit;
}

.segmented {
  display: inline-flex;
  width: fit-content;
  padding: 3px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #f7f9fd;
}

.segmented button {
  min-width: 82px;
  height: 32px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #62728b;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.segmented button.is-active {
  background: #fff;
  color: var(--color-primary);
  box-shadow: 0 5px 14px rgba(15, 23, 42, 0.08);
}

.warn-box {
  padding: 14px;
  border: 1px solid #e3ebfb;
  border-radius: 12px;
  background: #f8fbff;
  color: #4f607b;
  line-height: 1.6;
}

.warn-box--danger {
  border-color: #f5d2d2;
  background: rgba(239, 68, 68, 0.06);
  color: #8f3a3a;
}

.point-summary {
  margin-bottom: 16px;
  padding: 12px 14px;
  border: 1px solid #e3ebfb;
  border-radius: 12px;
  background: #f8fbff;
}

.point-summary strong {
  display: block;
  color: #23304a;
}

.point-summary span {
  display: block;
  margin-top: 6px;
  color: #72809a;
  font-size: 13px;
}

.point-table-wrap {
  overflow: auto;
}

.point-filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.point-filter-bar input,
.point-filter-bar select {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #5f6d85;
  font: inherit;
}

.point-table {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
}

.point-table th {
  padding: 12px;
  background: #fafbfd;
  color: #334155;
  font-size: 12px;
  text-align: left;
  white-space: nowrap;
}

.point-table td {
  padding: 13px 12px;
  border-bottom: 1px solid #eef2f8;
  color: #5f6d85;
  font-size: 13px;
}

.empty-state {
  padding: 20px;
  color: #7a879b;
  text-align: center;
  font-size: 13px;
}

.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  padding: 12px 14px;
  border: 1px solid #edf1f8;
  border-radius: 12px;
  background: #fbfcff;
}

.timeline li + li {
  margin-top: 10px;
}

.timeline p {
  margin: 8px 0 0;
  color: #55657d;
  font-size: 13px;
  line-height: 1.6;
}

.btn {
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

.btn--ghost {
  border: 1px solid #dce3f1;
  background: #fff;
  color: #5c6d87;
}

.btn--danger {
  background: #e44747;
}
</style>
