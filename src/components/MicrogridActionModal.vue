<template>
  <BaseModal
    :open="open"
    :title="modalTitle"
    :description="modalDescription"
    :eyebrow="modalEyebrow"
    :width="mode === 'audit' || mode === 'diff' ? 'wide' : 'default'"
    @close="$emit('close')"
  >
    <template v-if="mode === 'diff'">
      <div class="summary-grid">
        <div class="summary-card">
          <span>云端版本</span>
          <strong>{{ currentSyncItem?.cloudVersion || currentSiteMirror?.cloudVersion || currentSite?.strategyVersion || '--' }}</strong>
        </div>
        <div class="summary-card">
          <span>边缘版本</span>
          <strong>{{ currentSyncItem?.edgeVersion || currentSiteMirror?.edgeVersion || currentSite?.strategyVersion || '--' }}</strong>
        </div>
      </div>
      <div class="detail-card">
        <strong>差异摘要</strong>
        <p>{{ currentSyncItem?.diffSummary || currentSiteMirror?.summary || '当前仅展示结构化差异摘要，不提供真实配置项逐行比对。' }}</p>
      </div>
      <div class="detail-card">
        <strong>风险提示</strong>
        <p>{{ currentSyncItem?.riskHint || '下发前需要确认边缘当前配置与云端目标版本的兼容性。' }}</p>
      </div>
    </template>

    <template v-else-if="mode === 'push'">
      <div class="detail-card">
        <strong>下发对象</strong>
        <p>{{ currentSyncItem?.objectName || currentSite?.siteName || '当前站点配置' }}</p>
      </div>
      <div class="detail-card">
        <strong>下发说明</strong>
        <p>云端将使用目标版本覆盖边缘当前版本，当前为 Demo 确认流程，不连接真实任务系统。</p>
      </div>
    </template>

    <template v-else-if="mode === 'pull'">
      <div class="detail-card">
        <strong>回读对象</strong>
        <p>{{ currentSyncItem?.objectName || currentSite?.siteName || '当前站点配置' }}</p>
      </div>
      <div class="detail-card">
        <strong>回读说明</strong>
        <p>从边缘读取最新生效配置，用于更新云端镜像与审计记录。</p>
      </div>
    </template>

    <template v-else-if="mode === 'baseline'">
      <div class="detail-card">
        <strong>标记对象</strong>
        <p>{{ currentSyncItem?.objectName || '当前同步对象' }}</p>
      </div>
      <div class="detail-card">
        <strong>基线处理</strong>
        <p>将当前版本标记为新基线，后续站点同步和差异比对都以该版本为准。</p>
      </div>
    </template>

    <template v-else-if="mode === 'audit'">
      <div class="audit-list">
        <article
          v-for="item in currentLogs"
          :key="`${item.time}-${item.title}`"
          class="audit-item"
        >
          <div class="audit-item__dot"></div>
          <div class="audit-item__body">
            <div class="audit-item__head">
              <strong>{{ item.title }}</strong>
              <span>{{ item.time }}</span>
            </div>
            <p>{{ item.detail }}</p>
          </div>
        </article>
      </div>
    </template>

    <template #footer>
      <button class="ghost-btn" type="button" @click="$emit('close')">关闭</button>
      <button v-if="mode !== 'audit' && mode !== 'diff'" class="page-primary-btn" type="button" @click="$emit('close')">
        确认
      </button>
    </template>
  </BaseModal>
</template>

<script setup>
import { computed } from 'vue'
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
  sites: {
    type: Array,
    required: true
  },
  syncItems: {
    type: Array,
    required: true
  },
  auditLogs: {
    type: Array,
    required: true
  }
})

defineEmits(['close'])

const currentSite = computed(() => props.sites.find((item) => item.id === props.context.siteId))
const currentSyncItem = computed(() => props.syncItems.find((item) => item.id === props.context.syncItemId))
const currentSiteMirror = computed(() =>
  props.context.mirrorKey && currentSite.value ? currentSite.value.mirrors[props.context.mirrorKey] : null
)

const currentLogs = computed(() => currentSite.value?.auditTrail || props.auditLogs)

const titles = {
  diff: '同步差异详情',
  push: '推送到边缘',
  pull: '从边缘回读',
  baseline: '标记为基线',
  audit: '审计与操作日志'
}

const modalTitle = computed(() => titles[props.mode] || '微电网操作')
const modalEyebrow = computed(() => (currentSite.value ? currentSite.value.siteName : '云端微电网 EMS'))
const modalDescription = computed(() => {
  if (props.mode === 'diff') return '查看云边版本差异、关键字段变更摘要和风险提示。'
  if (props.mode === 'push') return '确认将云端目标版本下发到站点边缘 EMS。'
  if (props.mode === 'pull') return '确认从边缘回读当前生效配置并更新云端镜像。'
  if (props.mode === 'baseline') return '确认将当前版本标记为新的云端基线。'
  return '查看最近的模式切换、策略下发、电价发布和同步异常记录。'
})
</script>

<style scoped>
.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.summary-card,
.detail-card {
  padding: 16px;
  border: 1px solid #e7edf8;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff 0%, #fbfcff 100%);
}

.summary-card span,
.detail-card p,
.audit-item p {
  color: #8390a6;
  font-size: 13px;
}

.summary-card strong,
.detail-card strong,
.audit-item__head strong {
  color: #24314a;
}

.summary-card strong {
  display: block;
  margin-top: 10px;
  font-size: 22px;
}

.detail-card + .detail-card {
  margin-top: 12px;
}

.detail-card p {
  margin: 8px 0 0;
  line-height: 1.5;
}

.audit-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.audit-item {
  display: flex;
  gap: 12px;
}

.audit-item__dot {
  width: 10px;
  height: 10px;
  margin-top: 8px;
  border-radius: 50%;
  background: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(42, 106, 236, 0.12);
}

.audit-item__body {
  flex: 1;
  padding-bottom: 14px;
  border-bottom: 1px solid #edf1f8;
}

.audit-item__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.audit-item__head span {
  color: #90a0b6;
  font-size: 12px;
}

.audit-item p {
  margin: 8px 0 0;
  line-height: 1.5;
}

.ghost-btn,
.page-primary-btn {
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  cursor: pointer;
}

.ghost-btn {
  border: 1px solid #d9e2f1;
  background: #fff;
  color: #4d5d77;
}

.page-primary-btn {
  border: 0;
  background: var(--color-primary);
  color: #fff;
}

@media (max-width: 860px) {
  .summary-grid {
    grid-template-columns: 1fr;
  }
}
</style>
