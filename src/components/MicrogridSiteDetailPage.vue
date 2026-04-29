<template>
  <section class="microgrid-page">
    <header class="detail-hero">
      <div class="detail-hero__main">
        <p class="detail-hero__eyebrow">云端微电网站点详情</p>
        <h2>{{ site.siteName }}</h2>
        <p class="detail-hero__subtitle">{{ site.emsName }} · {{ site.projectName }}</p>
        <div class="detail-hero__meta">
          <StatusBadge :label="site.onlineStatus" :tone="site.onlineStatus === '在线' ? 'green' : 'red'" />
          <span>{{ site.controlMode }}</span>
          <span>{{ site.systemVersion }}</span>
          <span>{{ site.edgeEndpoint }}</span>
        </div>
      </div>
      <div class="detail-hero__actions">
        <button class="ghost-btn" type="button" @click="$emit('back')">返回列表</button>
        <button class="page-primary-btn" type="button" @click="$emit('open-modal', 'diff', { siteId: site.id })">查看同步差异</button>
        <button class="ghost-btn" type="button" @click="$emit('open-modal', 'push', { siteId: site.id })">下发云端配置</button>
        <button class="ghost-btn" type="button" @click="$emit('open-modal', 'pull', { siteId: site.id })">从边缘回读</button>
        <button class="ghost-btn" type="button" @click="$emit('open-modal', 'audit', { siteId: site.id })">查看审计</button>
      </div>
    </header>

    <div class="detail-grid">
      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>实时运行摘要</h3>
            <p>查看当前功率、SOC 和当日运行表现。</p>
          </div>
        </div>
        <div class="stat-grid">
          <div class="stat-item"><span>当前功率</span><strong>{{ site.runtime.currentPower }}</strong></div>
          <div class="stat-item"><span>SOC</span><strong>{{ site.runtime.soc }}</strong></div>
          <div class="stat-item"><span>当日充放电量</span><strong>{{ site.runtime.chargeDischargeEnergy }}</strong></div>
          <div class="stat-item"><span>光伏出力</span><strong>{{ site.runtime.pvPower }}</strong></div>
          <div class="stat-item"><span>负荷功率</span><strong>{{ site.runtime.loadPower }}</strong></div>
          <div class="stat-item"><span>告警数量</span><strong>{{ site.runtime.alarmCount }}</strong></div>
        </div>
      </section>

      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>云边同步状态</h3>
            <p>总览当前站点云端目标版本与边缘版本差异。</p>
          </div>
        </div>
        <dl class="detail-list detail-list--two">
          <div><dt>同步状态</dt><dd><StatusBadge :label="site.syncStatus" :tone="syncTone(site.syncStatus)" /></dd></div>
          <div><dt>最近同步时间</dt><dd>{{ site.lastSyncedAt }}</dd></div>
          <div><dt>控制模式</dt><dd>{{ site.controlMode }}</dd></div>
          <div><dt>最后通信时间</dt><dd>{{ site.lastCommunicationAt }}</dd></div>
          <div><dt>策略版本</dt><dd>{{ site.strategyVersion }}</dd></div>
          <div><dt>电价版本</dt><dd>{{ site.tariffVersion }}</dd></div>
        </dl>
      </section>
    </div>

    <section class="workspace-card">
      <div class="workspace-card__header">
        <div>
          <h3>策略中心镜像</h3>
          <p>L3 策略先生成计划，再被 L2/L1/L0 逐级约束后下发执行。</p>
        </div>
      </div>
      <div class="strategy-topology">
        <div class="strategy-topology__header">
          <div>
            <span>动态策略拓扑</span>
            <strong>L3 → L2 → L1 → L0 → 设备执行对象</strong>
          </div>
          <div class="strategy-topology__chips">
            <span>逐级约束链路</span>
            <span>实时链路</span>
            <span>告警 {{ site.runtime.alarmCount }}</span>
          </div>
        </div>

        <div class="strategy-flow" aria-label="动态策略拓扑">
          <template v-for="(node, index) in strategyTopologyNodes" :key="node.key">
            <article class="strategy-node" :class="`is-${node.tone}`">
              <div class="strategy-node__level">{{ node.level }}</div>
              <strong>{{ node.title }}</strong>
              <p>{{ node.description }}</p>
              <div class="strategy-node__tags">
                <span v-for="tag in node.tags" :key="tag">{{ tag }}</span>
              </div>
            </article>
            <div v-if="index < strategyTopologyNodes.length - 1" class="strategy-arrow">
              <span>{{ strategyTopologyEdges[index] }}</span>
              <b>›</b>
            </div>
          </template>
          <div class="strategy-arrow">
            <span>执行</span>
            <b>›</b>
          </div>

          <aside class="actuator-panel">
            <div class="actuator-panel__title">
              <span>ACTUATORS</span>
              <strong>设备执行对象</strong>
            </div>
            <div class="actuator-list">
              <div v-for="item in actuatorItems" :key="item.name" class="actuator-item">
                <div>
                  <strong>{{ item.name }}</strong>
                  <span>{{ item.description }}</span>
                </div>
                <i :class="`is-${item.tone}`"></i>
              </div>
            </div>
          </aside>
        </div>

        <div class="strategy-steps">
          <div v-for="step in strategySteps" :key="step.title">
            <span>{{ step.index }}</span>
            <strong>{{ step.title }}</strong>
            <p>{{ step.description }}</p>
          </div>
        </div>
      </div>

      <div class="mirror-grid">
        <article
          v-for="mirror in strategyMirrors"
          :key="mirror.key"
          class="mirror-card"
        >
          <div class="mirror-card__header">
            <strong>{{ mirror.data.title }}</strong>
            <StatusBadge :label="mirror.data.syncStatus" :tone="syncTone(mirror.data.syncStatus)" />
          </div>
          <p>{{ mirror.data.summary }}</p>
          <dl>
            <div><dt>云端目标版本</dt><dd>{{ mirror.data.cloudVersion }}</dd></div>
            <div><dt>边缘当前版本</dt><dd>{{ mirror.data.edgeVersion }}</dd></div>
            <div><dt>最近同步时间</dt><dd>{{ mirror.data.lastSyncedAt }}</dd></div>
            <div><dt>最近操作人</dt><dd>{{ mirror.data.operator }}</dd></div>
          </dl>
          <div class="mirror-card__actions">
            <button type="button" @click="$emit('open-modal', 'diff', { siteId: site.id, mirrorKey: mirror.key })">查看详情</button>
            <button type="button" @click="$emit('open-modal', 'push', { siteId: site.id, mirrorKey: mirror.key })">下发</button>
          </div>
        </article>
      </div>
    </section>

    <div class="detail-grid">
      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>电价模式与版本</h3>
            <p>查看当前生效电价模式、云端目标版本和同步状态。</p>
          </div>
        </div>
        <dl class="detail-list detail-list--two">
          <div><dt>当前模式</dt><dd>{{ site.mirrors.tariff.mode }}</dd></div>
          <div><dt>云端目标版本</dt><dd>{{ site.mirrors.tariff.cloudVersion }}</dd></div>
          <div><dt>边缘当前版本</dt><dd>{{ site.mirrors.tariff.edgeVersion }}</dd></div>
          <div><dt>最近更新时间</dt><dd>{{ site.mirrors.tariff.updatedAt }}</dd></div>
          <div><dt>同步状态</dt><dd><StatusBadge :label="site.mirrors.tariff.syncStatus" :tone="syncTone(site.mirrors.tariff.syncStatus)" /></dd></div>
          <div><dt>最近操作人</dt><dd>{{ site.mirrors.tariff.operator }}</dd></div>
        </dl>
      </section>

      <section class="workspace-card">
        <div class="workspace-card__header">
          <div>
            <h3>调度与预测镜像</h3>
            <p>保留当前启用策略、预测来源和收益评估等高层信息。</p>
          </div>
        </div>
        <dl class="detail-list detail-list--two">
          <div><dt>当前启用策略</dt><dd>{{ site.mirrors.dispatch.summary }}</dd></div>
          <div><dt>预测来源</dt><dd>{{ site.mirrors.prediction.source }}</dd></div>
          <div><dt>最近优化任务</dt><dd>{{ site.mirrors.prediction.task }}</dd></div>
          <div><dt>预估收益</dt><dd>{{ site.mirrors.prediction.expectedRevenue }}</dd></div>
          <div><dt>云端目标版本</dt><dd>{{ site.mirrors.prediction.cloudVersion }}</dd></div>
          <div><dt>边缘当前版本</dt><dd>{{ site.mirrors.prediction.edgeVersion }}</dd></div>
        </dl>
      </section>
    </div>

    <section class="workspace-card">
      <div class="workspace-card__header">
        <div>
          <h3>告警与审计时间线</h3>
          <p>记录模式切换、策略下发、电价发布、边缘回读和异常事件。</p>
        </div>
      </div>
      <div class="audit-list">
        <article v-for="item in site.auditTrail" :key="`${item.time}-${item.title}`" class="audit-item">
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
    </section>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  site: {
    type: Object,
    required: true
  }
})

defineEmits(['back', 'open-modal'])

const strategyMirrors = computed(() => [
  {
    key: 'dispatch',
    data: {
      ...props.site.mirrors.dispatch,
      title: 'L3 智能策略',
      summary: props.site.mirrors.dispatch.summary
    }
  },
  {
    key: 'mode',
    data: {
      ...props.site.mirrors.mode,
      title: 'L2 控制边界',
      summary: '按本地自治、云端辅助、并离网模式对 L3 计划做第一层控制边界裁剪。'
    }
  },
  {
    key: 'constraints',
    data: {
      ...props.site.mirrors.constraints,
      title: 'L1 硬性约束',
      summary: '校验防逆流、需量、有序充电等硬约束，超界计划必须被裁剪或拒绝。'
    }
  },
  {
    key: 'envStrategy',
    data: {
      ...props.site.mirrors.envStrategy,
      title: 'L0 环境联锁',
      summary: '消防、门禁、温湿度和动环联锁作为最终安全兜底，必要时直接闭锁执行。'
    }
  }
])

const strategyTopologyNodes = computed(() => [
  {
    key: 'l3',
    level: 'L3 智能策略',
    title: '生成调度计划',
    description: props.site.mirrors.dispatch.summary,
    tags: ['削峰填谷', '经济调度', '预测策略'],
    tone: 'green'
  },
  {
    key: 'l2',
    level: 'L2 控制边界',
    title: '模式/并离网约束',
    description: '按本地自治、云端辅助、并网/离网模式裁剪可执行范围。',
    tags: ['控制模式', '并离网', '本地优先'],
    tone: 'blue'
  },
  {
    key: 'l1',
    level: 'L1 硬性约束',
    title: '安全硬约束裁剪',
    description: props.site.mirrors.constraints.summary,
    tags: ['防逆流', '需量控制', '有序充电'],
    tone: 'amber'
  },
  {
    key: 'l0',
    level: 'L0 环境联锁',
    title: '联锁兜底',
    description: props.site.mirrors.envStrategy.summary,
    tags: ['消防', '门禁', '温湿度'],
    tone: 'cyan'
  }
])

const strategyTopologyEdges = ['模式约束', '硬约束裁剪', '联锁兜底']

const strategySteps = [
  { index: '01', title: 'L3 生成计划', description: '生成削峰填谷/经济调度/预测策略' },
  { index: '02', title: 'L2 控制边界', description: '按本地/云端辅助/并离网模式裁剪' },
  { index: '03', title: 'L1 安全约束', description: '校验防逆流、需量、有序充电等硬约束' },
  { index: '04', title: 'L0 联锁兜底', description: '动环/消防/门禁等安全闭锁' },
  { index: '05', title: '设备执行反馈', description: '执行对象回传状态和日志' }
]

const actuatorItems = [
  { name: 'PCS', description: '充放电 / VF/PQ', tone: 'green' },
  { name: '光伏', description: '逆变器 / 限发', tone: 'amber' },
  { name: '有序充电', description: '降功率 / 暂停新会话', tone: 'blue' },
  { name: '可控负荷', description: '移峰 / 降载', tone: 'purple' },
  { name: 'QF/STS', description: '并离网边界', tone: 'red' }
]

const syncTone = (status) => {
  if (status === '已同步') return 'green'
  if (status === '待下发' || status === '边缘已变更') return 'amber'
  return 'red'
}
</script>

<style scoped>
.microgrid-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px;
}

.detail-hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 22px 24px;
  border-radius: 18px;
  background:
    linear-gradient(120deg, rgba(42, 106, 236, 0.12), rgba(42, 106, 236, 0.03)),
    #fff;
  border: 1px solid #dfe7f6;
  box-shadow: var(--shadow-card);
}

.detail-hero__eyebrow,
.detail-hero__subtitle {
  color: #7b8eb4;
  font-size: 13px;
}

.detail-hero__eyebrow {
  margin: 0 0 8px;
  font-weight: 700;
}

.detail-hero__main h2 {
  margin: 0;
  color: #1f2c45;
  font-size: 30px;
}

.detail-hero__subtitle {
  margin: 10px 0 0;
}

.detail-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
  color: #5f6d85;
  font-size: 13px;
}

.detail-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.ghost-btn,
.page-primary-btn,
.mirror-card__actions button {
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  cursor: pointer;
}

.ghost-btn,
.mirror-card__actions button {
  border: 1px solid #d9e2f1;
  background: #fff;
  color: #4d5d77;
}

.page-primary-btn {
  border: 0;
  background: var(--color-primary);
  color: #fff;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.workspace-card {
  border: 1px solid #e7edf8;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.workspace-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid #edf1f8;
}

.workspace-card__header h3 {
  margin: 0;
  color: #24314a;
  font-size: 18px;
}

.workspace-card__header p {
  margin: 6px 0 0;
  color: #8390a6;
  font-size: 13px;
}

.stat-grid,
.mirror-grid {
  display: grid;
  gap: 12px;
  padding: 18px;
}

.stat-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.stat-item,
.mirror-card {
  padding: 16px;
  border: 1px solid #ebf0f8;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff 0%, #fbfcff 100%);
}

.stat-item span,
.detail-list dt,
.mirror-card p,
.audit-item p {
  color: #8390a6;
  font-size: 13px;
}

.stat-item strong {
  display: block;
  margin-top: 10px;
  color: #23304a;
  font-size: 24px;
}

.detail-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 18px;
  padding: 18px;
  margin: 0;
}

.detail-list div {
  padding: 14px;
  border: 1px solid #edf2f9;
  border-radius: 12px;
}

.detail-list dt {
  margin-bottom: 8px;
}

.detail-list dd {
  margin: 0;
  color: #24314a;
  font-size: 14px;
}

.mirror-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.strategy-topology {
  margin: 18px;
  padding: 18px;
  border: 1px solid rgba(31, 215, 169, 0.28);
  border-radius: 18px;
  background:
    linear-gradient(90deg, rgba(6, 95, 70, 0.48), rgba(15, 23, 42, 0.92)),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0 1px, transparent 1px 96px),
    repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.04) 0 1px, transparent 1px 48px);
  color: #d7fff2;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.18);
}

.strategy-topology__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.strategy-topology__header span,
.strategy-node__level,
.actuator-panel__title span,
.strategy-steps span {
  color: #39f3c4;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0;
}

.strategy-topology__header strong {
  display: block;
  margin-top: 6px;
  color: #f4fffb;
  font-size: 18px;
}

.strategy-topology__chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.strategy-topology__chips span {
  display: inline-flex;
  height: 28px;
  align-items: center;
  padding: 0 10px;
  border: 1px solid rgba(57, 243, 196, 0.28);
  border-radius: 999px;
  background: rgba(12, 35, 45, 0.72);
}

.strategy-flow {
  display: grid;
  grid-template-columns: minmax(155px, 1.1fr) 72px minmax(155px, 1fr) 72px minmax(155px, 1fr) 72px minmax(155px, 1fr) 72px minmax(190px, 1.25fr);
  gap: 0;
  align-items: center;
}

.strategy-node,
.actuator-panel {
  min-height: 150px;
  padding: 16px;
  border: 1px solid rgba(57, 243, 196, 0.28);
  border-radius: 18px;
  background: rgba(7, 28, 36, 0.78);
}

.strategy-node.is-green {
  border-color: rgba(45, 231, 160, 0.78);
}

.strategy-node.is-blue {
  border-color: rgba(125, 179, 255, 0.58);
}

.strategy-node.is-amber {
  border-color: rgba(250, 204, 21, 0.58);
}

.strategy-node.is-cyan {
  border-color: rgba(34, 211, 238, 0.58);
}

.strategy-node strong,
.actuator-panel__title strong {
  display: block;
  margin-top: 8px;
  color: #ffffff;
  font-size: 18px;
}

.strategy-node p {
  min-height: 40px;
  margin: 10px 0 0;
  color: rgba(215, 255, 242, 0.72);
  font-size: 12px;
  line-height: 1.55;
}

.strategy-node__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.strategy-node__tags span {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 9px;
  border: 1px solid rgba(215, 255, 242, 0.14);
  border-radius: 999px;
  color: rgba(230, 255, 248, 0.86);
  font-size: 12px;
}

.strategy-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #39f3c4;
  font-size: 12px;
  font-weight: 800;
}

.strategy-arrow::before {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(57, 243, 196, 0.8), transparent);
  content: '';
}

.strategy-arrow b {
  color: #39f3c4;
  font-size: 26px;
  line-height: 1;
}

.actuator-panel {
  border-color: rgba(125, 179, 255, 0.5);
  background: linear-gradient(160deg, rgba(12, 35, 50, 0.86), rgba(18, 52, 69, 0.7));
}

.actuator-list {
  display: grid;
  gap: 8px;
  margin-top: 12px;
}

.actuator-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid rgba(153, 196, 255, 0.18);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
}

.actuator-item strong,
.actuator-item span {
  display: block;
}

.actuator-item strong {
  color: #fff;
}

.actuator-item span {
  margin-top: 4px;
  color: rgba(215, 255, 242, 0.56);
  font-size: 12px;
}

.actuator-item i {
  width: 10px;
  height: 10px;
  flex: 0 0 auto;
  border-radius: 999px;
}

.actuator-item i.is-green {
  background: #2ee7a0;
  box-shadow: 0 0 18px rgba(46, 231, 160, 0.8);
}

.actuator-item i.is-amber {
  background: #facc15;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.7);
}

.actuator-item i.is-blue {
  background: #60a5fa;
  box-shadow: 0 0 18px rgba(96, 165, 250, 0.75);
}

.actuator-item i.is-purple {
  background: #c084fc;
  box-shadow: 0 0 18px rgba(192, 132, 252, 0.75);
}

.actuator-item i.is-red {
  background: #fb7185;
  box-shadow: 0 0 18px rgba(251, 113, 133, 0.7);
}

.strategy-steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
  margin-top: 18px;
  padding: 12px 14px;
  border: 1px solid rgba(57, 243, 196, 0.2);
  border-radius: 14px;
  background: rgba(5, 22, 28, 0.72);
}

.strategy-steps strong {
  display: block;
  margin-top: 6px;
  color: #ffffff;
  font-size: 13px;
}

.strategy-steps p {
  margin: 6px 0 0;
  color: rgba(215, 255, 242, 0.68);
  font-size: 12px;
  line-height: 1.45;
}

.mirror-card__header,
.audit-item__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.mirror-card__header strong,
.audit-item__head strong {
  color: #24314a;
  font-size: 15px;
}

.mirror-card dl {
  display: grid;
  gap: 10px;
  margin: 14px 0 0;
}

.mirror-card dt {
  color: #8593aa;
  font-size: 12px;
}

.mirror-card dd {
  margin: 4px 0 0;
  color: #24314a;
  font-size: 13px;
}

.mirror-card__actions {
  display: flex;
  gap: 10px;
  margin-top: 16px;
}

.audit-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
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

.audit-item__head span {
  color: #90a0b6;
  font-size: 12px;
}

.audit-item p {
  margin: 8px 0 0;
  line-height: 1.5;
}

@media (max-width: 1480px) {
  .detail-grid,
  .mirror-grid {
    grid-template-columns: 1fr;
  }

  .strategy-flow {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .strategy-arrow {
    min-height: 34px;
  }

  .strategy-arrow::before {
    width: 1px;
    height: 22px;
    background: linear-gradient(180deg, transparent, rgba(57, 243, 196, 0.8), transparent);
  }

  .strategy-arrow b {
    transform: rotate(90deg);
  }

  .strategy-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1080px) {
  .detail-hero {
    flex-direction: column;
  }

  .stat-grid,
  .detail-list {
    grid-template-columns: 1fr;
  }

  .strategy-topology__header {
    flex-direction: column;
  }

  .strategy-steps {
    grid-template-columns: 1fr;
  }
}
</style>
