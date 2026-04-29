<template>
  <BaseModal
    :open="open"
    :title="meta.title"
    :description="meta.description"
    :eyebrow="meta.eyebrow"
    :danger="meta.danger"
    width="wide"
    @close="$emit('close')"
  >
    <template v-if="mode === 'catalog-detail' && context.algorithm">
      <dl class="detail-grid">
        <div><dt>算法名称</dt><dd>{{ context.algorithm.name }}</dd></div>
        <div><dt>算法类型</dt><dd>{{ context.algorithm.category }}</dd></div>
        <div><dt>适用场景</dt><dd>{{ context.algorithm.scenario }}</dd></div>
        <div><dt>最新通用版本</dt><dd>{{ context.algorithm.latestPublicVersion }}</dd></div>
        <div><dt>负责人</dt><dd>{{ context.algorithm.owner }}</dd></div>
        <div><dt>维护状态</dt><dd>{{ context.algorithm.status }}</dd></div>
        <div class="detail-grid__wide"><dt>算法说明</dt><dd>{{ context.algorithm.description }}</dd></div>
      </dl>
    </template>

    <template v-else-if="mode === 'new-version' || mode === 'update-version'">
      <div class="form-grid">
        <label class="field">
          <span>选择算法</span>
          <select>
            <option
              v-for="algorithm in catalog"
              :key="algorithm.id"
              :selected="algorithm.id === context.algorithm?.id"
            >
              {{ algorithm.name }} · {{ algorithm.category }}
            </option>
          </select>
        </label>
        <label class="field">
          <span>版本号</span>
          <input :value="mode === 'new-version' ? 'ALG 2026.05.0' : context.version?.version || context.algorithm?.latestPublicVersion" />
        </label>
        <label class="field">
          <span>兼容系统版本</span>
          <input value="SYS 2.8.x / SYS 2.9.x" />
        </label>
        <label class="field">
          <span>运行环境</span>
          <input value="Python 3.11 / ONNX" />
        </label>
        <label class="field field--wide">
          <span>发布说明</span>
          <textarea rows="4">补充版本变更、适用场景、风险提示和回滚策略。</textarea>
        </label>
      </div>
    </template>

    <template v-else-if="mode === 'deprecate-version'">
      <div class="warn-box warn-box--danger">
        <p>废弃版本后，新设备将不能选择该通用版本。已部署设备不自动回滚，需要单独创建替换任务。</p>
      </div>
    </template>

    <template v-else-if="mode === 'references'">
      <table class="mini-table">
        <thead>
          <tr><th>设备</th><th>商户</th><th>版本</th><th>状态</th><th>操作人</th><th>时间</th></tr>
        </thead>
        <tbody>
          <tr v-for="item in deployments" :key="item.id">
            <td>{{ item.deviceName }}</td>
            <td>{{ item.siteName }}</td>
            <td>{{ item.version }}</td>
            <td>{{ item.status }}</td>
            <td>{{ item.operator }}</td>
            <td>{{ item.time }}</td>
          </tr>
        </tbody>
      </table>
    </template>

    <template v-else-if="mode === 'runtime-log' && context.runtime">
      <dl class="detail-grid">
        <div><dt>设备名称</dt><dd>{{ context.runtime.deviceName }}</dd></div>
        <div><dt>设备 SN</dt><dd>{{ context.runtime.deviceSn }}</dd></div>
        <div><dt>所属商户</dt><dd>{{ context.runtime.siteName }}</dd></div>
        <div><dt>设备编码</dt><dd>{{ context.runtime.deviceCode }}</dd></div>
        <div><dt>算法名称</dt><dd>{{ context.runtime.algorithmName }}</dd></div>
        <div><dt>当前版本</dt><dd>{{ context.runtime.currentVersion }}</dd></div>
        <div><dt>版本来源</dt><dd>{{ context.runtime.versionSource }}</dd></div>
        <div><dt>运行状态</dt><dd>{{ context.runtime.runtimeStatus }}</dd></div>
        <div><dt>最近下发</dt><dd>{{ context.runtime.lastDeployedAt }}</dd></div>
        <div><dt>最近验证</dt><dd>{{ context.runtime.lastValidatedAt }}</dd></div>
        <div><dt>算法包</dt><dd>{{ context.runtime.customPackageName }}</dd></div>
        <div><dt>校验摘要</dt><dd>{{ context.runtime.packageChecksum }}</dd></div>
        <div class="detail-grid__wide"><dt>运行说明</dt><dd>{{ context.runtime.description }}</dd></div>
      </dl>
    </template>

    <template v-else-if="mode === 'runtime-version-deploy' && context.runtime">
      <div class="form-grid">
        <div class="segmented field--wide">
          <button type="button" :class="{ 'is-active': deployType === 'common' }" @click="deployType = 'common'">通用版</button>
          <button type="button" :class="{ 'is-active': deployType === 'custom' }" @click="deployType = 'custom'">定制版</button>
        </div>
        <label v-if="deployType === 'common'" class="field field--wide">
          <span>目标通用版本</span>
          <select v-model="singleVersionId">
            <option v-for="version in availableRuntimeVersions" :key="version.id" :value="version.id">
              {{ version.version }} · {{ version.runtime }}
            </option>
          </select>
        </label>
        <template v-if="deployType === 'custom'">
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
        <dl class="detail-grid detail-grid--compact field--wide">
          <div><dt>设备</dt><dd>{{ context.runtime.deviceName }}</dd></div>
          <div><dt>算法</dt><dd>{{ context.runtime.algorithmName }}</dd></div>
          <div><dt>当前版本</dt><dd>{{ context.runtime.currentVersion }}</dd></div>
          <div><dt>当前来源</dt><dd>{{ context.runtime.versionSource }}</dd></div>
        </dl>
        <div v-if="deployType === 'common' && !availableRuntimeVersions.length" class="warn-box">
          <p>当前算法暂无可下发的已发布通用版本。</p>
        </div>
      </div>
    </template>

    <template v-else-if="mode === 'batch-runtime-version-deploy'">
      <div class="segmented">
        <button type="button" :class="{ 'is-active': deployType === 'common' }" @click="deployType = 'common'">通用版</button>
        <button type="button" :class="{ 'is-active': deployType === 'custom' }" @click="deployType = 'custom'">定制版</button>
      </div>
      <div class="batch-version-list">
        <div v-for="group in batchAlgorithmGroups" :key="group.algorithmId" class="batch-version-card">
          <div>
            <strong>{{ group.algorithmName }}</strong>
            <span>{{ group.rows.length }} 个运行实例</span>
          </div>
          <label v-if="deployType === 'common'" class="field">
            <span>目标通用版本</span>
            <select v-model="batchVersionSelection[group.algorithmId]">
              <option v-for="version in group.versions" :key="version.id" :value="version.id">
                {{ version.version }} · {{ version.runtime }}
              </option>
            </select>
          </label>
          <div v-else class="batch-custom-grid">
            <label class="field">
              <span>定制包版本号</span>
              <input v-model="batchCustomSelection[group.algorithmId].version" />
            </label>
            <label class="field">
              <span>算法包文件</span>
              <input v-model="batchCustomSelection[group.algorithmId].packageName" />
            </label>
            <label class="field">
              <span>校验摘要</span>
              <input v-model="batchCustomSelection[group.algorithmId].checksum" />
            </label>
          </div>
          <p v-if="deployType === 'common' && !group.versions.length">当前算法暂无可下发的已发布通用版本。</p>
        </div>
      </div>
    </template>

    <template #footer>
      <button class="btn btn--ghost" type="button" @click="$emit('close')">取消</button>
      <button
        v-for="action in footerActions"
        :key="action.key"
        class="btn"
        :class="{ 'btn--danger': action.danger }"
        type="button"
        @click.stop="submit(action)"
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
    default: ''
  },
  context: {
    type: Object,
    default: () => ({})
  },
  catalog: {
    type: Array,
    required: true
  },
  deployments: {
    type: Array,
    required: true
  },
  publicVersions: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['close', 'submit'])
const singleVersionId = ref('')
const deployType = ref('common')
const customDeployForm = reactive({
  version: '',
  packageName: '',
  checksum: '',
  note: ''
})
const batchVersionSelection = reactive({})
const batchCustomSelection = reactive({})

const publishedVersions = computed(() => props.publicVersions.filter((version) => version.releaseStatus === '已发布'))

const availableRuntimeVersions = computed(() =>
  publishedVersions.value.filter((version) => version.algorithmId === props.context.runtime?.algorithmId)
)

const batchAlgorithmGroups = computed(() => {
  const rows = props.context.runtimeRows ?? []
  const groups = new Map()
  rows.forEach((row) => {
    if (!groups.has(row.algorithmId)) {
      groups.set(row.algorithmId, {
        algorithmId: row.algorithmId,
        algorithmName: row.algorithmName,
        rows: [],
        versions: publishedVersions.value.filter((version) => version.algorithmId === row.algorithmId)
      })
    }
    groups.get(row.algorithmId).rows.push(row)
  })
  return [...groups.values()]
})

watch(
  () => [props.open, props.mode, props.context],
  () => {
    if (!props.open) return

    if (props.mode === 'runtime-version-deploy') {
      deployType.value = 'common'
      singleVersionId.value = availableRuntimeVersions.value[0]?.id ?? ''
      customDeployForm.version = `${props.context.runtime?.algorithmId ?? 'ALG'}-CUSTOM-2026.04.24`
      customDeployForm.packageName = `${props.context.runtime?.algorithmId ?? 'algorithm'}-custom-20260424.zip`
      customDeployForm.checksum = 'sha256:demo...custom'
      customDeployForm.note = '提交后该算法实例将切换为定制版，仅影响当前边缘设备。'
    }

    if (props.mode === 'batch-runtime-version-deploy') {
      deployType.value = 'common'
      Object.keys(batchVersionSelection).forEach((key) => delete batchVersionSelection[key])
      Object.keys(batchCustomSelection).forEach((key) => delete batchCustomSelection[key])
      batchAlgorithmGroups.value.forEach((group) => {
        batchVersionSelection[group.algorithmId] = group.versions[0]?.id ?? ''
        batchCustomSelection[group.algorithmId] = {
          version: `${group.algorithmId}-CUSTOM-2026.04.24`,
          packageName: `${group.algorithmId}-custom-20260424.zip`,
          checksum: 'sha256:demo...custom'
        }
      })
    }
  },
  { immediate: true }
)

const submit = (action) => {
  emit('submit', {
    mode: props.mode,
    action: action.key,
    message: action.message,
    context: props.context,
    deployType: deployType.value,
    selectedVersionId: singleVersionId.value,
    customVersion: customDeployForm.version,
    customPackageName: customDeployForm.packageName,
    customChecksum: customDeployForm.checksum,
    customNote: customDeployForm.note,
    batchVersionSelection: { ...batchVersionSelection },
    batchCustomSelection: JSON.parse(JSON.stringify(batchCustomSelection))
  })
}

const meta = computed(() => {
  const map = {
    'catalog-detail': { eyebrow: '算法库', title: '算法详情', description: '查看算法的类型、场景、版本和维护信息。' },
    'new-version': { eyebrow: '通用版本', title: '新增通用版本', description: '维护可被边缘设备选择的通用算法版本。' },
    'update-version': { eyebrow: '通用版本', title: '更新通用版本', description: '更新算法版本说明、兼容性和运行环境。' },
    'deprecate-version': { eyebrow: '高风险操作', title: '废弃通用版本', description: '废弃后不再允许新设备选择该版本。', danger: true },
    references: { eyebrow: '引用设备', title: '查看引用设备', description: '查看通用版本在商户和边缘设备上的引用情况。' },
    'runtime-log': { eyebrow: '运行日志', title: '查看算法运行日志', description: '查看设备侧算法实例的版本、状态、下发和校验信息。' },
    'runtime-version-deploy': { eyebrow: '算法下发', title: '更新算法', description: '选择通用版或填写定制版包信息并下发到当前设备算法实例。' },
    'batch-runtime-version-deploy': { eyebrow: '批量算法下发', title: '批量更新算法', description: '按算法分组选择通用版或填写定制版包信息，并下发到已选运行实例。' }
  }
  return map[props.mode] ?? { eyebrow: '算法管理', title: '算法操作', description: '' }
})

const footerActions = computed(() => {
  const map = {
    'new-version': [{ key: 'submit', label: '确认新增', message: '已新增通用算法版本（演示）。' }],
    'update-version': [{ key: 'submit', label: '保存更新', message: '已更新通用算法版本（演示）。' }],
    'deprecate-version': [{ key: 'submit', label: '确认废弃', danger: true, message: '已废弃通用算法版本（演示）。' }],
    'runtime-version-deploy': [{ key: 'submit', label: '确认下发', message: '已下发算法版本。' }],
    'batch-runtime-version-deploy': [{ key: 'submit', label: '批量下发', message: '已批量下发算法版本。' }]
  }
  return map[props.mode] ?? []
})
</script>

<style scoped>
.detail-grid,
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.detail-grid dt,
.field span {
  display: block;
  color: #72809a;
  font-size: 12px;
}

.detail-grid dd {
  margin: 6px 0 0;
  color: #253149;
  line-height: 1.5;
}

.detail-grid--compact {
  padding: 12px;
  border: 1px solid #edf1f8;
  border-radius: 12px;
  background: #fbfcff;
}

.detail-grid__wide,
.field--wide {
  grid-column: 1 / -1;
}

.field input,
.field select,
.field textarea {
  width: 100%;
  margin-top: 8px;
  border: 1px solid #dce3f1;
  border-radius: 10px;
  background: #fff;
  color: #2f3b52;
  font: inherit;
}

.field input,
.field select {
  height: 38px;
  padding: 0 12px;
}

.field textarea {
  padding: 10px 12px;
  resize: vertical;
}

.mini-table {
  width: 100%;
  border-collapse: collapse;
}

.mini-table th,
.mini-table td {
  padding: 12px;
  border-bottom: 1px solid #eef2f8;
  color: #5f6d85;
  text-align: left;
  font-size: 13px;
}

.mini-table th {
  background: #fafbfd;
  color: #334155;
}

.timeline {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li,
.warn-box {
  padding: 14px;
  border: 1px solid #e3ebfb;
  border-radius: 12px;
  background: #f8fbff;
}

.timeline strong {
  display: block;
  color: #23304a;
}

.batch-version-list {
  display: grid;
  gap: 12px;
  margin-top: 12px;
}

.batch-version-card {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 14px;
  align-items: center;
  padding: 14px;
  border: 1px solid #e3ebfb;
  border-radius: 12px;
  background: #f8fbff;
}

.batch-version-card strong,
.batch-version-card span {
  display: block;
}

.batch-version-card strong {
  color: #23304a;
}

.batch-version-card span,
.batch-version-card p {
  margin: 6px 0 0;
  color: #72809a;
  font-size: 12px;
}

.segmented {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid #dce3f1;
  border-radius: 12px;
  background: #f8fbff;
}

.segmented button {
  height: 30px;
  padding: 0 14px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: #5f6d85;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.segmented button.is-active {
  background: var(--color-primary);
  color: #fff;
}

.batch-custom-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.timeline span,
.timeline p,
.warn-box p {
  color: #72809a;
  font-size: 13px;
  line-height: 1.6;
}

.warn-box--danger {
  border-color: rgba(228, 71, 71, 0.22);
  background: rgba(228, 71, 71, 0.06);
}

.btn {
  height: 34px;
  padding: 0 14px;
  border: 0;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.btn--ghost {
  border: 1px solid #dce3f1;
  background: #fff;
  color: #5f6d85;
}

.btn--danger {
  background: #e44747;
}
</style>
