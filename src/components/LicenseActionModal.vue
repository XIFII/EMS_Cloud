<template>
  <BaseModal
    :open="open"
    :title="modalMeta.title"
    :description="modalMeta.description"
    :eyebrow="modalMeta.eyebrow"
    :width="modalMeta.width"
    :danger="modalMeta.danger"
    @close="$emit('close')"
  >
    <template v-if="device && !batchModes.includes(mode)">
      <div class="summary-card">
        <strong>{{ device.name }}</strong>
        <span>{{ device.code }} · {{ device.sn }} · {{ displayProject(device) }}</span>
      </div>
    </template>

    <template v-if="mode === 'create' || mode === 'edit'">
      <div class="form-grid form-grid--two">
        <label class="field is-required">
          <span>设备编码</span>
          <input v-model="form.code" />
        </label>
        <label class="field is-required">
          <span>设备名称</span>
          <input v-model="form.name" />
        </label>
        <label class="field is-required">
          <span>设备型号</span>
          <select v-model="form.model">
            <option>ZE-EMS-3000</option>
            <option>ZE-EDGE-2600</option>
            <option>ZE-EDGE-2200</option>
          </select>
        </label>
        <label class="field is-required">
          <span>SN</span>
          <input v-model="form.sn" />
        </label>
        <label class="field is-required">
          <span>系统版本号</span>
          <select v-model="form.systemVersion">
            <option>SYS 2.9.0</option>
            <option>SYS 2.8.1</option>
            <option>SYS 2.8.0</option>
            <option>SYS 2.2.0</option>
            <option>SYS 1.9.1</option>
          </select>
        </label>
        <label class="field">
          <span>硬件版本</span>
          <input v-model="form.hardwareVersion" />
        </label>
        <label class="field is-required">
          <span>入库时间</span>
          <input v-model="form.storedAt" type="datetime-local" />
        </label>
        <label class="field">
          <span>库位</span>
          <input v-model="form.warehouseLocation" />
        </label>
        <label class="field is-required">
          <span>负责人</span>
          <select v-model="form.owner">
            <option>仓储管理员</option>
            <option>华东交付组</option>
            <option>南京交付组</option>
            <option>管理员</option>
          </select>
        </label>
        <label class="field">
          <span>出厂日期</span>
          <input v-model="form.manufactureDate" type="date" />
        </label>
        <label class="field field--wide">
          <span>接入能力</span>
          <textarea v-model="form.moduleOptionsText" rows="3"></textarea>
        </label>
        <label class="field field--wide">
          <span>备注</span>
          <textarea v-model="form.remark" rows="3"></textarea>
        </label>
      </div>
    </template>

    <template v-else-if="mode === 'shipment'">
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>设备状态</span>
          <input :value="device?.deviceStatus ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>出库动作</span>
          <select v-model="form.shipmentAction">
            <option>登记为已出库</option>
            <option>更新出库信息</option>
          </select>
        </label>
        <label class="field">
          <span>出库时间</span>
          <input v-model="form.shippedAt" type="datetime-local" />
        </label>
        <label class="field">
          <span>出库人</span>
          <input v-model="form.shippedBy" />
        </label>
        <label class="field is-required">
          <span>所属商户</span>
          <select v-model="form.projectId">
            <option value="" disabled>请选择商户</option>
            <option v-for="project in projectOptions" :key="project.id" :value="project.id">{{ project.name }}</option>
          </select>
        </label>
        <label class="field">
          <span>客户</span>
          <input :value="selectedProject?.customer ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>商户负责人</span>
          <input :value="selectedProject?.owner ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>负责人</span>
          <input v-model="form.owner" />
        </label>
      </div>
      <label class="field">
        <span>交付备注</span>
        <textarea v-model="form.remark" rows="3"></textarea>
      </label>
    </template>

    <template v-else-if="mode === 'reassign'">
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>当前商户</span>
          <input :value="device?.siteName ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>目标商户</span>
          <select v-model="form.projectId">
            <option value="" disabled>请选择商户</option>
            <option v-for="project in projectOptions" :key="project.id" :value="project.id">{{ project.name }}</option>
          </select>
        </label>
        <label class="field">
          <span>客户</span>
          <input :value="selectedProject?.customer ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>商户负责人</span>
          <input :value="selectedProject?.owner ?? '--'" readonly class="readonly-field" />
        </label>
      </div>
      <label class="field">
        <span>调整原因</span>
        <textarea v-model="form.remark" rows="3"></textarea>
      </label>
    </template>

    <template v-else-if="mode === 'archive'">
      <div class="warn-card">
        <strong>{{ device?.name }}</strong>
        <p>归档后设备会从常用台账中移除，但仍保留审计、出库和交付记录。</p>
      </div>
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>当前状态</span>
          <input :value="device?.deviceStatus ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>当前商户</span>
          <input :value="displayProject(device)" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>最近上线时间</span>
          <input :value="device?.lastOnlineAt ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>归档时间</span>
          <input v-model="form.archivedAt" type="datetime-local" />
        </label>
        <label class="field">
          <span>归档原因</span>
          <select v-model="form.archiveReason">
            <option>商户交付结束</option>
            <option>设备退库</option>
            <option>长期停用</option>
            <option>重复档案</option>
            <option>其他</option>
          </select>
        </label>
        <label class="field">
          <span>是否保留在常用列表</span>
          <select v-model="form.keepVisible">
            <option value="否">否</option>
            <option value="是">是</option>
          </select>
        </label>
      </div>
      <label class="field">
        <span>影响说明</span>
        <textarea v-model="form.impact" rows="3"></textarea>
      </label>
      <label class="field">
        <span>归档备注</span>
        <textarea v-model="form.remark" rows="3"></textarea>
      </label>
    </template>

    <template v-else-if="mode === 'restore'">
      <div class="warn-card">
        <strong>{{ device?.name }}</strong>
        <p>恢复后设备会重新出现在台账中，并回到指定的可操作状态。</p>
      </div>
      <label class="field">
        <span>恢复后状态</span>
        <input value="待出库" readonly class="readonly-field" />
      </label>
    </template>

    <template v-else-if="mode === 'batch-import'">
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>导入模板</span>
          <select v-model="form.importTemplate">
            <option>边缘设备标准模板</option>
            <option>储能站批量模板</option>
            <option>网关批量模板</option>
          </select>
        </label>
        <label class="field">
          <span>导入目标</span>
          <input value="内部仓库" readonly class="readonly-field" />
        </label>
      </div>
      <label class="field">
        <span>导入说明</span>
        <textarea v-model="form.importRemark" rows="3"></textarea>
      </label>
      <div class="summary-card">
        <strong>校验结果占位</strong>
        <span>成功 2 条 / 失败 1 条 / 待修正 1 条，导入后设备统一进入内部仓库。</span>
      </div>
    </template>

    <template v-else-if="mode === 'batch-shipment'">
      <div class="summary-card">
        <strong>已选设备 {{ selectedDevices.length }} 台</strong>
        <span>仅支持待出库设备执行批量出库。</span>
      </div>
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>所属商户</span>
          <select v-model="form.projectId">
            <option value="" disabled>请选择商户</option>
            <option v-for="project in projectOptions" :key="project.id" :value="project.id">{{ project.name }}</option>
          </select>
        </label>
        <label class="field">
          <span>客户</span>
          <input :value="selectedProject?.customer ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>商户负责人</span>
          <input :value="selectedProject?.owner ?? '--'" readonly class="readonly-field" />
        </label>
        <label class="field">
          <span>出库人</span>
          <input v-model="form.shippedBy" />
        </label>
        <label class="field">
          <span>出库时间</span>
          <input v-model="form.shippedAt" type="datetime-local" />
        </label>
      </div>
      <label class="field">
        <span>批量出库备注</span>
        <textarea v-model="form.remark" rows="3"></textarea>
      </label>
    </template>

    <template v-else-if="mode === 'batch-archive'">
      <div class="summary-card">
        <strong>已选设备 {{ selectedDevices.length }} 台</strong>
        <span>批量归档会保留审计记录，并从常用台账中隐藏。</span>
      </div>
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>归档时间</span>
          <input v-model="form.archivedAt" type="datetime-local" />
        </label>
        <label class="field">
          <span>归档原因</span>
          <select v-model="form.archiveReason">
            <option>商户交付结束</option>
            <option>设备退库</option>
            <option>长期停用</option>
            <option>重复档案</option>
            <option>其他</option>
          </select>
        </label>
      </div>
      <label class="field">
        <span>批量归档备注</span>
        <textarea v-model="form.remark" rows="3"></textarea>
      </label>
    </template>

    <template v-else-if="mode === 'export'">
      <div class="form-grid form-grid--two">
        <label class="field">
          <span>导出范围</span>
          <select v-model="form.exportRange">
            <option>全部设备</option>
            <option>当前筛选结果</option>
            <option>当前页</option>
          </select>
        </label>
        <label class="field">
          <span>导出格式</span>
          <select v-model="form.exportFormat">
            <option>XLSX</option>
            <option>CSV</option>
            <option>PDF</option>
          </select>
        </label>
        <label class="field">
          <span>脱敏方式</span>
          <select v-model="form.masking">
            <option>不脱敏</option>
            <option>SN 脱敏</option>
            <option>客户信息脱敏</option>
          </select>
        </label>
        <label class="field">
          <span>导出字段</span>
          <textarea v-model="form.exportFields" rows="3"></textarea>
        </label>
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
        @click="submit(action)"
      >
        {{ action.label }}
      </button>
    </template>
  </BaseModal>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'
import BaseModal from './BaseModal.vue'

const props = defineProps({
  open: { type: Boolean, required: true },
  mode: { type: String, required: true },
  device: { type: Object, default: null },
  selectedDevices: { type: Array, default: () => [] },
  projectOptions: { type: Array, default: () => [] }
})

const emit = defineEmits(['close', 'submit'])

const batchModes = ['batch-import', 'batch-shipment', 'batch-archive', 'export']

const form = reactive({
  code: '',
  name: '',
  model: '',
  sn: '',
  systemVersion: '',
  hardwareVersion: '',
  owner: '',
  warehouseLocation: '',
  storedAt: '',
  manufactureDate: '',
  moduleOptionsText: '',
  remark: '',
  shipmentAction: '登记为已出库',
  shippedAt: '',
  shippedBy: '',
  projectId: '',
  archivedAt: '',
  archiveReason: '商户交付结束',
  keepVisible: '否',
  impact: '归档后设备不再出现在常用台账，但保留交付、日志和审计信息。',
  restoreTo: '待出库',
  importTemplate: '边缘设备标准模板',
  importRemark: '批量导入设备后统一进入内部仓库，待后续商户出库。',
  exportRange: '全部设备',
  exportFormat: 'XLSX',
  masking: '不脱敏',
  exportFields: '设备编码、设备名称、设备型号、SN、所属商户、客户、系统版本号、设备状态、入库时间、出库时间、负责人、最近上线时间'
})

const selectedProject = computed(() => props.projectOptions.find((project) => project.id === form.projectId) ?? null)

const displayProject = (device) => {
  if (!device) return '--'
  if (device.deviceStatus === '待出库') return '--'
  return device.siteName
}

const setFormDefaults = () => {
  const device = props.device
  form.code = device?.code ?? 'EDGE-EMS-NEW01'
  form.name = device?.name ?? '新建边缘 EMS'
  form.model = device?.model ?? 'ZE-EMS-3000'
  form.sn = device?.sn ?? `SN-NEW-${Date.now()}`
  form.systemVersion = device?.systemVersion ?? 'SYS 2.9.0'
  form.hardwareVersion = device?.hardwareVersion ?? 'HW 2.1'
  form.owner = device?.owner ?? '仓储管理员'
  form.warehouseLocation = device?.warehouseLocation ?? '华东总仓 E-01'
  form.storedAt = device?.storedAt ?? '2026-04-24 10:30:00'
  form.manufactureDate = device?.manufactureDate ?? '2026-04-24'
  form.moduleOptionsText = (device?.moduleOptions ?? ['实时监控', '云边协同', '远程访问']).join(' / ')
  form.remark = device?.archive?.remark ?? '用于内部仓库入库登记。'
  form.shipmentAction = '登记为已出库'
  form.shippedAt = device?.shippedAt && device.shippedAt !== '--' ? device.shippedAt : '2026-04-24 15:30:00'
  form.shippedBy = device?.shippedBy && device.shippedBy !== '--' ? device.shippedBy : '管理员'
  form.projectId = device?.projectId ?? props.projectOptions[0]?.id ?? ''
  form.archivedAt = '2026-04-24 18:30:00'
  form.archiveReason = device?.archiveReason && device.archiveReason !== '--' ? device.archiveReason : '商户交付结束'
  form.keepVisible = '否'
  form.impact = '归档后设备不再出现在常用台账，但保留交付、日志和审计信息。'
  form.restoreTo = '待出库'
  form.importTemplate = '边缘设备标准模板'
  form.importRemark = '批量导入设备后统一进入内部仓库，待后续商户出库。'
  form.exportRange = '全部设备'
  form.exportFormat = 'XLSX'
  form.masking = '不脱敏'
  form.exportFields = '设备编码、设备名称、设备型号、SN、所属商户、客户、系统版本号、设备状态、入库时间、出库时间、负责人、最近上线时间'
}

watch(
  () => [props.open, props.mode, props.device?.id],
  () => {
    if (props.open) setFormDefaults()
  },
  { immediate: true }
)

const modalMeta = computed(() => {
  const map = {
    create: {
      eyebrow: '内部仓库',
      title: '新增设备档案',
      description: '新增设备后进入待出库状态，不指定商户，后续通过出库登记进入商户。',
      width: 'wide'
    },
    edit: {
      eyebrow: '档案维护',
      title: '编辑设备档案',
      description: '维护待出库设备的基础信息，不直接修改商户归属。',
      width: 'wide'
    },
    shipment: {
      eyebrow: '出库登记',
      title: '登记设备出库',
      description: '出库时必须选择商户，下拉联动客户和商户负责人。'
    },
    reassign: {
      eyebrow: '商户调整',
      title: '调整设备所属商户',
      description: '仅已出库设备支持商户调整，并记录变更原因。'
    },
    archive: {
      eyebrow: '档案归档',
      title: '归档设备',
      description: '归档后设备从常用台账中隐藏，但保留完整审计与交付记录。',
      danger: true
    },
    restore: {
      eyebrow: '档案恢复',
      title: '恢复已归档设备',
      description: '将归档设备恢复到待出库状态。'
    },
    'batch-import': {
      eyebrow: '批量导入',
      title: '批量导入设备',
      description: '批量导入的设备统一进入待出库状态。',
      width: 'wide'
    },
    'batch-shipment': {
      eyebrow: '批量出库',
      title: '批量出库登记',
      description: '为已选待出库设备统一登记项目和出库信息。',
      width: 'wide'
    },
    'batch-archive': {
      eyebrow: '批量归档',
      title: '批量归档设备',
      description: '为已选设备统一配置归档原因和归档备注。',
      danger: true
    },
    export: {
      eyebrow: '导出档案',
      title: '生成导出任务',
      description: '按仓储台账字段生成导出任务。'
    },
    'mark-pending': undefined,
    'return-stock': undefined
  }
  return map[props.mode] ?? { eyebrow: '', title: '操作', description: '' }
})

const footerActions = computed(() => {
  const label = props.device?.name ?? '设备'
  switch (props.mode) {
    case 'create':
      return [
        { key: 'draft', label: '保存草稿', message: '已保存新增设备档案草稿。' },
        { key: 'confirm', label: '确认新增', message: '已新增设备档案并进入待出库状态。' }
      ]
    case 'edit':
      return [{ key: 'confirm', label: '保存档案', message: `已保存 ${label} 的档案变更。` }]
    case 'shipment':
      return [{ key: 'confirm', label: '确认出库', message: `已登记 ${label} 的出库信息。` }]
    case 'reassign':
      return [{ key: 'confirm', label: '确认调整', message: `已提交 ${label} 的商户调整记录。` }]
    case 'archive':
      return [{ key: 'confirm', label: '确认归档', danger: true, message: `已归档 ${label} 的设备档案。` }]
    case 'restore':
      return [{ key: 'confirm', label: '确认恢复', message: `已恢复 ${label} 的设备档案。` }]
    case 'batch-import':
      return [{ key: 'confirm', label: '确认导入', message: '已导入设备并进入待出库状态。' }]
    case 'batch-shipment':
      return [{ key: 'confirm', label: '确认批量出库', message: '已完成批量出库登记。' }]
    case 'batch-archive':
      return [{ key: 'confirm', label: '确认批量归档', danger: true, message: '已完成批量归档。' }]
    case 'export':
      return [{ key: 'confirm', label: '生成导出任务', message: '已生成设备档案导出任务。' }]
    default:
      return []
  }
})

const submit = (action) => {
  emit('submit', {
    mode: props.mode,
    action: action.key,
    message: action.message,
    values: {
      ...form,
      moduleOptions: form.moduleOptionsText
        .split('/')
        .map((item) => item.trim())
        .filter(Boolean)
    }
  })
}
</script>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.form-grid--two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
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

.field.is-required > span::after {
  content: ' *';
  color: #e44747;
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

.field input[readonly],
.field textarea[readonly],
.readonly-field {
  background: #f5f7fb;
  color: #7a879b;
  border-color: #e4e9f2;
  cursor: not-allowed;
}

.summary-card,
.warn-card {
  margin-bottom: 16px;
  padding: 14px 16px;
  border-radius: 12px;
}

.summary-card {
  border: 1px solid #e3ebfb;
  background: linear-gradient(90deg, rgba(42, 106, 236, 0.08), rgba(42, 106, 236, 0.02));
}

.summary-card strong,
.warn-card strong {
  display: block;
  color: #23304a;
  font-size: 16px;
}

.summary-card span,
.warn-card p {
  display: block;
  margin-top: 6px;
  color: #708099;
  font-size: 13px;
  line-height: 1.5;
}

.warn-card {
  border: 1px solid #f5d2d2;
  background: linear-gradient(90deg, rgba(239, 68, 68, 0.08), rgba(239, 68, 68, 0.02));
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

@media (max-width: 860px) {
  .form-grid--two {
    grid-template-columns: 1fr;
  }
}
</style>
