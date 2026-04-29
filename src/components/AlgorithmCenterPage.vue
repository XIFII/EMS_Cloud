<template>
  <section class="algorithm-page">
    <header class="algorithm-page__header">
      <div>
        <h2>边缘 EMS 算法管理</h2>
        <p>管理云端算法字典、通用算法版本和边缘设备运行状态。</p>
      </div>
      <div class="header-actions">
        <button class="ghost-btn" type="button" @click="openDictionaryDrawer">算法字典</button>
        <button class="primary-btn" type="button" @click="openModal('new-version')">新增通用版本</button>
      </div>
    </header>

    <div class="metric-grid">
      <OverviewMetricCard title="算法定义" :value="activeDictionaryCount" hint="云端算法字典" tone="blue" />
      <OverviewMetricCard title="通用版本" :value="localPublicVersions.length" hint="可被边缘设备选择" tone="green" />
      <OverviewMetricCard title="运行实例" :value="runningRows.length" hint="设备侧算法实例" tone="blue" />
      <OverviewMetricCard title="定制版实例" :value="customRuntimeCount" hint="商户私有版本" tone="amber" />
    </div>

    <section class="panel">
      <div class="panel__header">
        <div>
          <h3>版本管理</h3>
          <p>维护云端发布的通用算法版本和引用设备。</p>
        </div>
      </div>
      <div class="toolbar compact-toolbar">
        <input v-model.trim="versionKeyword" class="toolbar__search" type="text" placeholder="搜索算法 / 版本 / 负责人" />
        <select v-model="versionCategoryFilter" class="toolbar__filter">
          <option value="">全部算法类型</option>
          <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
        </select>
        <select v-model="versionTypeFilter" class="toolbar__filter">
          <option value="">全部版本类型</option>
          <option>通用版</option>
          <option>定制版</option>
        </select>
        <select v-model="versionStatusFilter" class="toolbar__filter">
          <option value="">全部发布状态</option>
          <option>已发布</option>
          <option>已废弃</option>
        </select>
      </div>
      <div class="table-wrap">
        <table class="data-table version-table">
          <thead>
            <tr>
              <th>算法名称</th>
              <th>版本号</th>
              <th>版本类型</th>
              <th>算法类型</th>
              <th>运行环境</th>
              <th>兼容系统版本</th>
              <th>发布状态</th>
              <th>发布时间</th>
              <th>负责人</th>
              <th>发布说明</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filteredVersionRows" :key="row.id">
              <td>
                <strong>{{ row.algorithmName }}</strong>
                <span>{{ row.algorithm?.scenario ?? '--' }}</span>
              </td>
              <td>{{ row.version }}</td>
              <td><StatusBadge :label="row.versionTypeLabel ?? '通用版'" tone="blue" /></td>
              <td>{{ row.algorithm?.category ?? '--' }}</td>
              <td>{{ row.runtime }}</td>
              <td>{{ row.compatibleSystemVersions.join(' / ') }}</td>
              <td><StatusBadge :label="row.releaseStatus" :tone="row.releaseStatus === '已发布' ? 'green' : 'slate'" /></td>
              <td>{{ row.publishedAt }}</td>
              <td>{{ row.publisher }}</td>
              <td>{{ row.releaseNote }}</td>
              <td>
                <div class="table-actions">
                  <button type="button" @click="openModal('update-version', { algorithm: row.algorithm, version: row })">更新版本</button>
                  <button type="button" @click="openModal('deprecate-version', { algorithm: row.algorithm, version: row })">废弃版本</button>
                  <button type="button" @click="openModal('references', { algorithm: row.algorithm })">引用设备</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!filteredVersionRows.length" class="empty-state">当前筛选条件下暂无算法版本。</div>
      </div>
    </section>

    <section class="panel">
      <div class="panel__header">
        <div>
          <h3>算法运行列表</h3>
          <p>按设备批量管理算法实例的运行状态、版本来源和下发记录。</p>
        </div>
      </div>
      <div class="toolbar compact-toolbar">
        <input v-model.trim="runtimeKeyword" class="toolbar__search" type="text" placeholder="搜索设备 / SN / 商户 / 算法 / 版本" />
        <select v-model="runtimeDeviceFilter" class="toolbar__filter">
          <option value="">全部设备</option>
          <option v-for="device in runtimeDeviceOptions" :key="device" :value="device">{{ device }}</option>
        </select>
        <select v-model="runtimeAlgorithmFilter" class="toolbar__filter">
          <option value="">全部算法</option>
          <option v-for="algorithm in runtimeAlgorithmOptions" :key="algorithm" :value="algorithm">{{ algorithm }}</option>
        </select>
        <select v-model="runtimeSourceFilter" class="toolbar__filter">
          <option value="">全部版本来源</option>
          <option>通用版</option>
          <option>定制版</option>
        </select>
        <select v-model="runtimeStatusFilter" class="toolbar__filter">
          <option value="">全部运行状态</option>
          <option v-for="status in runtimeStatusOptions" :key="status" :value="status">{{ status }}</option>
        </select>
      </div>
      <div class="batch-toolbar">
        <span>已选 {{ selectedRuntimeCount }} 个算法实例</span>
        <button class="ghost-btn" type="button" @click="batchUpdateRuntimeAlgorithms">批量更新算法</button>
        <button class="ghost-btn" type="button" @click="batchDisableRuntimeAlgorithms">批量停用算法</button>
        <button class="ghost-btn" type="button" @click="clearRuntimeSelection">清空选择</button>
      </div>
      <div class="table-wrap">
        <table class="data-table runtime-table">
          <thead>
            <tr>
              <th class="selection-cell">
                <input
                  type="checkbox"
                  :checked="allFilteredRuntimeSelected"
                  :disabled="!filteredRunningRows.length"
                  @change="toggleAllFilteredRuntimeRows"
                />
              </th>
              <th>设备名称</th>
              <th>设备 SN</th>
              <th>所属商户</th>
              <th>算法名称</th>
              <th>当前版本</th>
              <th>版本来源</th>
              <th>运行状态</th>
              <th>最近下发</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filteredRunningRows" :key="row.id">
              <td class="selection-cell">
                <input
                  type="checkbox"
                  :checked="selectedRuntimeIds.includes(row.id)"
                  @change="toggleRuntimeRow(row.id)"
                />
              </td>
              <td>
                <strong>{{ row.deviceName }}</strong>
                <span>{{ row.deviceCode }}</span>
              </td>
              <td>{{ row.deviceSn }}</td>
              <td>{{ row.siteName }}</td>
              <td>{{ row.algorithmName }}</td>
              <td>{{ row.currentVersion }}</td>
              <td><StatusBadge :label="row.versionSource" :tone="row.versionSource === '通用版' ? 'green' : 'amber'" /></td>
              <td><StatusBadge :label="row.runtimeStatus" :tone="runtimeTone(row.runtimeStatus)" /></td>
              <td>{{ row.lastDeployedAt }}</td>
              <td>
                <div class="table-actions">
                  <button type="button" @click="updateRuntimeAlgorithm(row)">更新算法</button>
                  <button type="button" @click="disableRuntimeAlgorithm(row)">停用算法</button>
                  <button type="button" @click="openModal('runtime-log', { runtime: row })">查看日志</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!filteredRunningRows.length" class="empty-state">当前筛选条件下暂无算法运行实例。</div>
      </div>
    </section>

    <AlgorithmActionModal
      :open="Boolean(activeModal)"
      :mode="activeModal"
      :context="activeContext"
      :catalog="enabledCatalog"
      :deployments="localDeployments"
      :public-versions="localPublicVersions"
      @close="closeModal"
      @submit="handleSubmit"
    />

    <Teleport to="body">
      <div v-if="dictionaryDrawerOpen" class="algorithm-dictionary-drawer-wrap">
        <div class="algorithm-dictionary-drawer-wrap__mask" @click="closeDictionaryDrawer"></div>
        <aside class="algorithm-dictionary-drawer">
          <header class="algorithm-dictionary-drawer__header">
            <div>
              <p>算法字典</p>
              <h3>算法定义维护</h3>
            </div>
            <button type="button" @click="closeDictionaryDrawer">✕</button>
          </header>
          <div class="algorithm-dictionary-drawer__body">
            <div class="algorithm-dictionary-drawer__toolbar">
              <button class="primary-btn" type="button" @click="startCreateDictionary">新增算法定义</button>
            </div>
            <div class="dictionary-layout">
              <div class="dictionary-list">
                <button
                  v-for="item in localCatalog"
                  :key="item.id"
                  class="dictionary-item"
                  :class="{ 'is-active': item.id === editingDictionaryId }"
                  type="button"
                  @click="editDictionary(item)"
                >
                  <strong>{{ item.name }}</strong>
                  <span>{{ item.category }} · {{ item.status }}</span>
                </button>
              </div>
              <div class="dictionary-form">
                <label class="field">
                  <span>算法名称</span>
                  <input v-model="dictionaryForm.name" />
                </label>
                <label class="field">
                  <span>算法类型</span>
                  <input v-model="dictionaryForm.category" />
                </label>
                <label class="field">
                  <span>适用场景</span>
                  <input v-model="dictionaryForm.scenario" />
                </label>
                <label class="field">
                  <span>负责人</span>
                  <input v-model="dictionaryForm.owner" />
                </label>
                <label class="field">
                  <span>维护状态</span>
                  <select v-model="dictionaryForm.status">
                    <option>已发布</option>
                    <option>已废弃</option>
                  </select>
                </label>
                <label class="field">
                  <span>算法说明</span>
                  <textarea v-model="dictionaryForm.description" rows="5"></textarea>
                </label>
              </div>
            </div>
          </div>
          <footer class="algorithm-dictionary-drawer__footer">
            <button class="ghost-btn" type="button" @click="toggleCurrentDictionaryStatus">
              {{ dictionaryForm.status === '已废弃' ? '启用' : '停用' }}
            </button>
            <button class="primary-btn" type="button" @click="saveDictionary">保存定义</button>
          </footer>
        </aside>
      </div>
    </Teleport>

    <div v-if="feedback" class="feedback-bar">
      <span>{{ feedback }}</span>
      <button type="button" @click="feedback = ''">关闭</button>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import AlgorithmActionModal from './AlgorithmActionModal.vue'
import OverviewMetricCard from './OverviewMetricCard.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  catalog: {
    type: Array,
    required: true
  },
  publicVersions: {
    type: Array,
    required: true
  },
  deployments: {
    type: Array,
    required: true
  },
  devices: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update-public-versions'])

const clone = (value) => JSON.parse(JSON.stringify(value))
const normalizeVersionSource = (source) => {
  if (source === '公共版本') return '通用版'
  if (source === '定制算法包') return '定制版'
  return source
}
const normalizeCatalogStatus = (items) =>
  clone(items).map((item) => ({
    ...item,
    status: item.status === '训练中' ? '已发布' : item.status
  }))
const createRunningRows = (devices) =>
  devices.flatMap((device) =>
    (device.algorithms ?? []).map((algorithm) => ({
      id: `${device.id}-${algorithm.id}`,
      deviceId: device.id,
      deviceCode: device.code,
      deviceSn: device.sn,
      deviceName: device.name,
      siteName: device.siteName,
      algorithmId: algorithm.algorithmId,
      algorithmName: algorithm.name,
      category: algorithm.category,
      currentVersion: algorithm.currentVersion,
      versionSource: normalizeVersionSource(algorithm.versionSource),
      runtimeStatus: algorithm.runtimeStatus,
      customPackageName: algorithm.customPackageName,
      packageChecksum: algorithm.packageChecksum,
      lastDeployedAt: algorithm.lastDeployedAt,
      lastValidatedAt: algorithm.lastValidatedAt,
      resourceUsage: algorithm.resourceUsage,
      owner: algorithm.owner,
      description: algorithm.description
    }))
  )

const localCatalog = ref(normalizeCatalogStatus(props.catalog))
const localPublicVersions = ref(clone(props.publicVersions))
const localDeployments = ref(clone(props.deployments))
const runningRows = ref(createRunningRows(props.devices))

const activeModal = ref('')
const activeContext = ref({})
const feedback = ref('')

const versionKeyword = ref('')
const versionCategoryFilter = ref('')
const versionTypeFilter = ref('')
const versionStatusFilter = ref('')
const runtimeKeyword = ref('')
const runtimeDeviceFilter = ref('')
const runtimeAlgorithmFilter = ref('')
const runtimeSourceFilter = ref('')
const runtimeStatusFilter = ref('')
const selectedRuntimeIds = ref([])

const dictionaryDrawerOpen = ref(false)
const editingDictionaryId = ref('')
const dictionaryForm = reactive({
  id: '',
  name: '',
  category: '',
  scenario: '',
  description: '',
  owner: '',
  status: '已发布',
  latestPublicVersion: '',
  versionCount: 0,
  lastUpdatedAt: ''
})

const categories = computed(() => [...new Set(localCatalog.value.map((item) => item.category))])
const enabledCatalog = computed(() => localCatalog.value.filter((item) => item.status !== '已废弃'))
const activeDictionaryCount = computed(() => enabledCatalog.value.length)
const customRuntimeCount = computed(() => runningRows.value.filter((row) => row.versionSource === '定制版').length)

const algorithmById = (algorithmId) => localCatalog.value.find((item) => item.id === algorithmId) ?? null
const algorithmName = (algorithmId) => algorithmById(algorithmId)?.name ?? algorithmId

const versionRows = computed(() =>
  localPublicVersions.value.map((version) => {
    const algorithm = algorithmById(version.algorithmId)
    return {
      ...version,
      algorithm,
      algorithmName: algorithm?.name ?? version.algorithmId
    }
  })
)

const filteredVersionRows = computed(() => {
  const query = versionKeyword.value.toLowerCase()
  return versionRows.value.filter((row) => {
    const matchedKeyword =
      !query ||
      [row.algorithmName, row.version, row.publisher, row.releaseNote].some((value) =>
        String(value).toLowerCase().includes(query)
      )
    const matchedCategory = !versionCategoryFilter.value || row.algorithm?.category === versionCategoryFilter.value
    const matchedType = !versionTypeFilter.value || (row.versionTypeLabel ?? '通用版') === versionTypeFilter.value
    const matchedStatus = !versionStatusFilter.value || row.releaseStatus === versionStatusFilter.value
    return matchedKeyword && matchedCategory && matchedType && matchedStatus
  })
})

const runtimeDeviceOptions = computed(() => [...new Set(runningRows.value.map((row) => row.deviceName))])
const runtimeAlgorithmOptions = computed(() => [...new Set(runningRows.value.map((row) => row.algorithmName))])
const runtimeStatusOptions = computed(() => [...new Set(runningRows.value.map((row) => row.runtimeStatus))])

const filteredRunningRows = computed(() => {
  const query = runtimeKeyword.value.toLowerCase()
  return runningRows.value.filter((row) => {
    const matchedKeyword =
      !query ||
      [row.deviceName, row.deviceCode, row.deviceSn, row.siteName, row.algorithmName, row.currentVersion].some((value) =>
        String(value).toLowerCase().includes(query)
      )
    const matchedDevice = !runtimeDeviceFilter.value || row.deviceName === runtimeDeviceFilter.value
    const matchedAlgorithm = !runtimeAlgorithmFilter.value || row.algorithmName === runtimeAlgorithmFilter.value
    const matchedSource = !runtimeSourceFilter.value || row.versionSource === runtimeSourceFilter.value
    const matchedStatus = !runtimeStatusFilter.value || row.runtimeStatus === runtimeStatusFilter.value
    return matchedKeyword && matchedDevice && matchedAlgorithm && matchedSource && matchedStatus
  })
})
const selectedRuntimeCount = computed(() => selectedRuntimeIds.value.length)
const allFilteredRuntimeSelected = computed(
  () => filteredRunningRows.value.length > 0 && filteredRunningRows.value.every((row) => selectedRuntimeIds.value.includes(row.id))
)

const openModal = (mode, context = {}) => {
  activeModal.value = mode
  activeContext.value = context
}

const closeModal = () => {
  activeModal.value = ''
  activeContext.value = {}
}

const nowText = () => '2026-04-24 16:30:00'

const updateRuntimeRow = (rowId, patch) => {
  runningRows.value = runningRows.value.map((row) => (row.id === rowId ? { ...row, ...patch } : row))
}

const updateRuntimeRows = (rowIds, patch) => {
  runningRows.value = runningRows.value.map((row) => (rowIds.includes(row.id) ? { ...row, ...patch } : row))
}

const toggleRuntimeRow = (rowId) => {
  selectedRuntimeIds.value = selectedRuntimeIds.value.includes(rowId)
    ? selectedRuntimeIds.value.filter((id) => id !== rowId)
    : [...selectedRuntimeIds.value, rowId]
}

const toggleAllFilteredRuntimeRows = () => {
  const filteredIds = filteredRunningRows.value.map((row) => row.id)
  if (allFilteredRuntimeSelected.value) {
    selectedRuntimeIds.value = selectedRuntimeIds.value.filter((id) => !filteredIds.includes(id))
    return
  }

  selectedRuntimeIds.value = [...new Set([...selectedRuntimeIds.value, ...filteredIds])]
}

const clearRuntimeSelection = () => {
  selectedRuntimeIds.value = []
}

const requireRuntimeSelection = () => {
  if (selectedRuntimeIds.value.length) return true
  feedback.value = '请先选择算法运行实例。'
  return false
}

const updateRuntimeAlgorithm = (row) => {
  openModal('runtime-version-deploy', { runtime: row })
}

const disableRuntimeAlgorithm = (row) => {
  updateRuntimeRow(row.id, {
    runtimeStatus: '停用'
  })
  feedback.value = `已停用 ${row.deviceName} 的 ${row.algorithmName}。`
}

const batchUpdateRuntimeAlgorithms = () => {
  if (!requireRuntimeSelection()) return
  const runtimeRows = runningRows.value.filter((row) => selectedRuntimeIds.value.includes(row.id))
  openModal('batch-runtime-version-deploy', { runtimeRows })
}

const batchDisableRuntimeAlgorithms = () => {
  if (!requireRuntimeSelection()) return
  updateRuntimeRows(selectedRuntimeIds.value, {
    runtimeStatus: '停用'
  })
  const count = selectedRuntimeIds.value.length
  clearRuntimeSelection()
  feedback.value = `已批量停用 ${count} 个算法运行实例。`
}

const handleSubmit = (payload) => {
  const { mode, message, context, selectedVersionId, batchVersionSelection } =
    typeof payload === 'string' ? { mode: activeModal.value, message: payload, context: activeContext.value } : payload

  if (mode === 'new-version') {
    const algorithm = enabledCatalog.value[0] ?? localCatalog.value[0]
    if (algorithm) {
      const version = `${algorithm.name} 2026.05`
      localPublicVersions.value = [
        {
          id: `pub-local-${Date.now()}`,
          algorithmId: algorithm.id,
          version,
          versionType: 'public',
          versionTypeLabel: '通用版',
          releaseStatus: '已发布',
          runtime: 'Python 3.11 / ONNX',
          compatibleSystemVersions: ['SYS 2.8.x', 'SYS 2.9.x'],
          checksum: 'sha256:local...demo',
          releaseNote: '由云端版本管理新增的通用版本。',
          publishedAt: nowText(),
          publisher: algorithm.owner
        },
        ...localPublicVersions.value
      ]
      updateCatalogVersion(algorithm.id, version)
    }
  }

  if (mode === 'update-version' && context.version) {
    localPublicVersions.value = localPublicVersions.value.map((item) =>
      item.id === context.version.id
        ? { ...item, publishedAt: nowText(), releaseNote: '已更新版本说明、兼容性和运行环境（演示）。' }
        : item
    )
  }

  if (mode === 'deprecate-version' && context.version) {
    localPublicVersions.value = localPublicVersions.value.map((item) =>
      item.id === context.version.id ? { ...item, releaseStatus: '已废弃' } : item
    )
  }

  if (mode === 'runtime-version-deploy' && context.runtime) {
    if (payload.deployType === 'custom') {
      updateRuntimeRow(context.runtime.id, {
        currentVersion: payload.customVersion,
        versionSource: '定制版',
        runtimeStatus: '运行中',
        customPackageName: payload.customPackageName,
        packageChecksum: payload.customChecksum,
        lastDeployedAt: nowText()
      })
      feedback.value = `已下发 ${context.runtime.deviceName} 的 ${context.runtime.algorithmName} 定制版 ${payload.customVersion}。`
      closeModal()
      return
    }

    const version = localPublicVersions.value.find((item) => item.id === selectedVersionId)
    if (!version) {
      feedback.value = '当前算法暂无可下发的已发布通用版本。'
      return
    }
    updateRuntimeRow(context.runtime.id, {
      currentVersion: version.version,
      versionSource: '通用版',
      runtimeStatus: '运行中',
      customPackageName: '--',
      packageChecksum: version.checksum,
      lastDeployedAt: nowText()
    })
    feedback.value = `已下发 ${context.runtime.deviceName} 的 ${context.runtime.algorithmName} 至 ${version.version}。`
    closeModal()
    return
  }

  if (mode === 'batch-runtime-version-deploy' && context.runtimeRows?.length) {
    if (payload.deployType === 'custom') {
      const rowIds = context.runtimeRows.map((row) => row.id)
      runningRows.value = runningRows.value.map((row) => {
        if (!rowIds.includes(row.id)) return row
        const custom = payload.batchCustomSelection?.[row.algorithmId]
        if (!custom?.version) return row
        return {
          ...row,
          currentVersion: custom.version,
          versionSource: '定制版',
          runtimeStatus: '运行中',
          customPackageName: custom.packageName,
          packageChecksum: custom.checksum,
          lastDeployedAt: nowText()
        }
      })
      const count = context.runtimeRows.length
      clearRuntimeSelection()
      feedback.value = `已批量下发 ${count} 个算法运行实例定制版。`
      closeModal()
      return
    }

    const selection = batchVersionSelection ?? {}
    const rowIds = context.runtimeRows.map((row) => row.id)
    let updatedCount = 0
    runningRows.value = runningRows.value.map((row) => {
      if (!rowIds.includes(row.id)) return row
      const version = localPublicVersions.value.find((item) => item.id === selection[row.algorithmId])
      if (!version) return row
      updatedCount += 1
      return {
        ...row,
        currentVersion: version.version,
        versionSource: '通用版',
        runtimeStatus: '运行中',
        customPackageName: '--',
        packageChecksum: version.checksum,
        lastDeployedAt: nowText()
      }
    })
    clearRuntimeSelection()
    feedback.value = updatedCount
      ? `已批量下发 ${updatedCount} 个算法运行实例通用版本。`
      : '已选算法暂无可下发的已发布通用版本。'
    closeModal()
    return
  }

  emit('update-public-versions', localPublicVersions.value)
  feedback.value = message
  closeModal()
}

const updateCatalogVersion = (algorithmId, version) => {
  localCatalog.value = localCatalog.value.map((item) =>
    item.id === algorithmId
      ? {
          ...item,
          status: '已发布',
          latestPublicVersion: version,
          versionCount: item.versionCount + 1,
          lastUpdatedAt: nowText()
        }
      : item
  )
}

const runtimeTone = (status) => {
  if (status === '运行中') return 'green'
  if (status === '待验证' || status === '停用') return 'amber'
  return 'blue'
}

const openDictionaryDrawer = () => {
  dictionaryDrawerOpen.value = true
  editDictionary(localCatalog.value[0])
}

const closeDictionaryDrawer = () => {
  dictionaryDrawerOpen.value = false
}

const fillDictionaryForm = (item) => {
  dictionaryForm.id = item?.id ?? ''
  dictionaryForm.name = item?.name ?? ''
  dictionaryForm.category = item?.category ?? ''
  dictionaryForm.scenario = item?.scenario ?? ''
  dictionaryForm.description = item?.description ?? ''
  dictionaryForm.owner = item?.owner ?? ''
  dictionaryForm.status = item?.status ?? '已发布'
  dictionaryForm.latestPublicVersion = item?.latestPublicVersion ?? ''
  dictionaryForm.versionCount = item?.versionCount ?? 0
  dictionaryForm.lastUpdatedAt = item?.lastUpdatedAt ?? nowText()
}

const editDictionary = (item) => {
  if (!item) return
  editingDictionaryId.value = item.id
  fillDictionaryForm(item)
}

const startCreateDictionary = () => {
  editingDictionaryId.value = ''
  fillDictionaryForm({
    id: '',
    name: '新建算法定义',
    category: '策略控制类',
    scenario: '补充适用场景',
    description: '维护算法用途、输入输出和适用边界。',
    owner: '算法平台组',
    status: '已发布',
    latestPublicVersion: '--',
    versionCount: 0,
    lastUpdatedAt: nowText()
  })
}

const saveDictionary = () => {
  const next = {
    id: dictionaryForm.id || `alg-local-${Date.now()}`,
    name: dictionaryForm.name,
    category: dictionaryForm.category,
    scenario: dictionaryForm.scenario,
    description: dictionaryForm.description,
    owner: dictionaryForm.owner,
    status: dictionaryForm.status,
    latestPublicVersion: dictionaryForm.latestPublicVersion || '--',
    versionCount: Number(dictionaryForm.versionCount) || 0,
    lastUpdatedAt: nowText()
  }

  if (editingDictionaryId.value) {
    localCatalog.value = localCatalog.value.map((item) => (item.id === editingDictionaryId.value ? next : item))
  } else {
    localCatalog.value = [next, ...localCatalog.value]
  }

  editingDictionaryId.value = next.id
  fillDictionaryForm(next)
  feedback.value = '已保存算法字典定义。'
}

const toggleCurrentDictionaryStatus = () => {
  dictionaryForm.status = dictionaryForm.status === '已废弃' ? '已发布' : '已废弃'
  saveDictionary()
}
</script>

<style scoped>
.algorithm-page {
  padding: 14px;
}

.algorithm-page__header,
.panel__header,
.header-actions,
.toolbar,
.table-actions,
.algorithm-dictionary-drawer__toolbar,
.algorithm-dictionary-drawer__footer {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.algorithm-page__header,
.panel__header {
  align-items: flex-start;
  justify-content: space-between;
}

.algorithm-page__header {
  margin-bottom: 14px;
}

.algorithm-page h2,
.panel h3,
.algorithm-dictionary-drawer h3 {
  margin: 0;
  color: #23304a;
}

.algorithm-page p,
.panel__header p,
.algorithm-dictionary-drawer__header p {
  margin: 8px 0 0;
  color: #76839a;
  font-size: 13px;
}

.header-actions,
.algorithm-dictionary-drawer__footer {
  align-items: center;
  justify-content: flex-end;
}

.toolbar {
  margin-top: 14px;
}

.batch-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid #e4ebf7;
  border-radius: 12px;
  background: #fbfcff;
}

.batch-toolbar span {
  color: #5f6d85;
  font-size: 13px;
  font-weight: 600;
}

.toolbar__search,
.toolbar__filter,
.field input,
.field select,
.field textarea {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #5f6d85;
  font: inherit;
}

.field textarea {
  padding: 10px 12px;
  resize: vertical;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}

.panel {
  margin-bottom: 14px;
  padding: 18px;
  border: 1px solid #e8edf7;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.table-wrap {
  margin-top: 14px;
  overflow: auto;
}

.data-table {
  width: 100%;
  min-width: 1260px;
  border-collapse: collapse;
}

.runtime-table {
  min-width: 1240px;
}

.data-table th,
.data-table td {
  padding: 12px;
  border-bottom: 1px solid #eef2f8;
  color: #5f6d85;
  font-size: 13px;
  text-align: left;
  vertical-align: top;
}

.data-table th {
  background: #fafbfd;
  color: #334155;
  white-space: nowrap;
}

.selection-cell {
  width: 44px;
  text-align: center;
}

.selection-cell input {
  width: 16px;
  height: 16px;
  accent-color: var(--color-primary);
  cursor: pointer;
}

.data-table td strong {
  display: block;
  color: #2f3b52;
}

.data-table td span {
  display: block;
  margin-top: 5px;
  color: #8a96a9;
  line-height: 1.5;
}

.table-actions {
  min-width: 220px;
}

.table-actions button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.primary-btn,
.ghost-btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 10px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.primary-btn {
  border: 0;
  background: var(--color-primary);
  color: #fff;
}

.ghost-btn {
  border: 1px solid #dce3f1;
  background: #fff;
  color: #5f6d85;
}

.empty-state {
  padding: 24px;
  color: #7a879b;
  text-align: center;
  font-size: 13px;
}

.algorithm-dictionary-drawer-wrap {
  position: fixed;
  inset: 0;
  z-index: 120;
}

.algorithm-dictionary-drawer-wrap__mask {
  position: absolute;
  inset: 0;
  background: rgba(17, 24, 39, 0.18);
  backdrop-filter: blur(2px);
}

.algorithm-dictionary-drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: min(760px, 100vw);
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  box-shadow: -12px 0 28px rgba(24, 47, 96, 0.14);
}

.algorithm-dictionary-drawer__header,
.algorithm-dictionary-drawer__footer {
  padding: 18px 20px;
  border-bottom: 1px solid #edf1f8;
}

.algorithm-dictionary-drawer__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.algorithm-dictionary-drawer__header button {
  width: 32px;
  height: 32px;
  border: 1px solid #dfe5f2;
  border-radius: 8px;
  background: #fff;
  color: #64748b;
  cursor: pointer;
}

.algorithm-dictionary-drawer__body {
  flex: 1;
  overflow: auto;
  padding: 18px 20px;
}

.algorithm-dictionary-drawer__footer {
  border-top: 1px solid #edf1f8;
  border-bottom: 0;
  background: #fbfcff;
}

.dictionary-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 16px;
  margin-top: 16px;
}

.dictionary-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dictionary-item {
  padding: 12px;
  border: 1px solid #edf1f8;
  border-radius: 12px;
  background: #fbfcff;
  text-align: left;
  cursor: pointer;
}

.dictionary-item.is-active {
  border-color: rgba(42, 106, 236, 0.28);
  background: rgba(42, 106, 236, 0.08);
}

.dictionary-item strong {
  display: block;
  color: #2f3b52;
}

.dictionary-item span {
  display: block;
  margin-top: 6px;
  color: #7b879d;
  font-size: 12px;
}

.dictionary-form,
.field {
  display: flex;
  flex-direction: column;
}

.dictionary-form {
  gap: 14px;
}

.field {
  gap: 8px;
}

.field span {
  color: #607089;
  font-size: 13px;
  font-weight: 600;
}

.feedback-bar {
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid #d9e7ff;
  border-radius: 12px;
  background: #f8fbff;
  color: #3960b0;
  box-shadow: var(--shadow-soft);
}

.feedback-bar button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
}

@media (max-width: 1180px) {
  .metric-grid,
  .dictionary-layout {
    grid-template-columns: 1fr;
  }

  .algorithm-page__header,
  .panel__header {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
