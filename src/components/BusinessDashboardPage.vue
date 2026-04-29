<template>
  <section class="business-dashboard">
    <div class="dashboard-top-row">
      <section class="business-card archive-card">
        <div class="business-card__header">
          <div>
            <h3>配电档案</h3>
          </div>
        </div>
        <div class="archive-grid">
          <article
            v-for="item in summary"
            :key="item.key"
            class="archive-item"
          >
            <div class="archive-item__icon">{{ item.icon }}</div>
            <strong>{{ item.title }}</strong>
            <div class="archive-item__value">
              {{ item.value }}
              <span>{{ item.unit }}</span>
            </div>
          </article>
        </div>
      </section>

      <section class="business-card collection-card">
        <div class="business-card__header">
          <div>
            <h3>采集情况</h3>
          </div>
        </div>
        <div class="collection-layout">
          <div class="collection-donut">
            <div class="collection-donut__ring">
              <div class="collection-donut__core">
                <span>接入总数</span>
                <strong>{{ collectionStatus.total }}</strong>
              </div>
            </div>
            <ul class="collection-donut__legend">
              <li v-for="item in collectionStatus.breakdown" :key="item.key">
                <span :class="['legend-dot', `is-${item.tone}`]"></span>
                {{ item.label }}
                <strong>{{ item.count }}</strong>
              </li>
            </ul>
          </div>

          <div class="collection-bars">
            <article
              v-for="item in collectionStatus.breakdown"
              :key="item.key"
              class="collection-bars__item"
            >
              <div class="collection-bars__head">
                <strong>{{ item.label }}</strong>
                <span>在线率 {{ formatRate(item.rate) }}</span>
              </div>
              <div class="progress-track">
                <span class="progress-fill" :style="{ width: `${Math.max(item.rate, 2)}%` }"></span>
              </div>
              <div class="collection-bars__meta">
                <span>在线 {{ item.online }}</span>
                <span>离线 {{ item.offline }}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="business-card factor-card">
        <div class="business-card__header">
          <div>
            <h3>功率因数监测</h3>
          </div>
          <div class="card-kpi">
            <span>上月功率因数</span>
            <strong>0.85</strong>
          </div>
        </div>
        <div class="factor-ring">
          <div class="factor-ring__circle">
            <strong>{{ powerFactor.monthlyFactor }}</strong>
            <span>本月功率因数</span>
            <em>{{ powerFactor.level }}</em>
          </div>
        </div>
        <div class="factor-metrics">
          <div>
            <span>正向有功电能(MWh)</span>
            <strong>{{ powerFactor.activeEnergy }}</strong>
          </div>
          <div>
            <span>总无功电能(Kvarh)</span>
            <strong>{{ powerFactor.reactiveEnergy }}</strong>
          </div>
        </div>
      </section>
    </div>

    <section class="business-card power-card">
      <div class="business-card__header">
        <div>
          <h3>市电用电监测</h3>
        </div>
        <div class="chart-toolbar">
          <div class="segmented">
            <button class="is-active" type="button">日</button>
            <button type="button">月</button>
            <button type="button">年</button>
          </div>
          <div class="toolbar-date">{{ gridLoadTrend.dateLabel }}</div>
        </div>
      </div>

      <div class="power-layout">
        <div class="gauge-panel">
          <div class="gauge-panel__dial">
            <div class="gauge-panel__needle"></div>
          </div>
          <div class="gauge-panel__value">
            <span>总有功功率(kW)</span>
            <strong>{{ gridLoadTrend.gaugeValue }}</strong>
          </div>
          <p>更新时间 {{ gridLoadTrend.updatedAt }}</p>
        </div>

        <div class="line-panel">
          <div class="line-panel__legend">
            <span><i class="legend-dot is-green"></i>{{ gridLoadTrend.currentLabel }}</span>
            <span><i class="legend-dot is-blue"></i>{{ gridLoadTrend.previousLabel }}</span>
          </div>
          <div class="line-chart">
            <div class="line-chart__grid"></div>
            <div class="line-chart__svg">
              <svg viewBox="0 0 880 260" preserveAspectRatio="none">
                <polyline
                  class="line-chart__line is-green"
                  :points="buildLinePoints(gridLoadTrend.points, 'current')"
                />
                <polyline
                  class="line-chart__line is-blue"
                  :points="buildLinePoints(gridLoadTrend.points, 'previous')"
                />
              </svg>
            </div>
            <div class="line-chart__labels">
              <span v-for="point in gridLoadTrend.points" :key="point.time">{{ point.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="dashboard-bottom-row">
      <section class="business-card structure-card">
        <div class="business-card__header">
          <div>
            <h3>用电量结构</h3>
          </div>
          <div class="chart-toolbar">
            <div class="segmented">
              <button class="is-active" type="button">日</button>
              <button type="button">月</button>
            </div>
            <div class="toolbar-date">{{ consumptionStructure.dateLabel }}</div>
          </div>
        </div>
        <div class="bar-chart">
          <div class="bar-chart__bars">
            <div v-for="bar in consumptionStructure.bars" :key="bar.label" class="bar-chart__column">
              <div class="stack-bar">
                <span class="stack-bar__segment is-green" :style="{ height: `${bar.pv * 10}px` }"></span>
                <span class="stack-bar__segment is-blue" :style="{ height: `${bar.grid * 10}px` }"></span>
              </div>
              <label>{{ bar.label }}</label>
            </div>
          </div>
          <div class="bar-chart__legend">
            <span><i class="legend-dot is-green"></i>{{ consumptionStructure.legend[0] }}</span>
            <span><i class="legend-dot is-blue"></i>{{ consumptionStructure.legend[1] }}</span>
          </div>
        </div>
      </section>

      <section class="business-card loss-card">
        <div class="business-card__header">
          <div>
            <h3>损耗分析</h3>
          </div>
          <div class="chart-toolbar">
            <div class="segmented">
              <button class="is-active" type="button">月</button>
              <button type="button">年</button>
            </div>
            <div class="toolbar-date">{{ lossAnalysis.dateLabel }}</div>
          </div>
        </div>
        <div class="loss-chart">
          <div class="loss-chart__plot">
            <div v-for="item in lossAnalysis.months" :key="item.label" class="loss-chart__month">
              <div class="loss-chart__bars">
                <span class="loss-bar is-green" :style="{ height: `${item.output}px` }"></span>
                <span class="loss-bar is-blue" :style="{ height: `${item.input}px` }"></span>
              </div>
              <div class="loss-chart__rate">{{ item.rate }}%</div>
              <label>{{ item.label }}</label>
            </div>
          </div>
          <div class="bar-chart__legend">
            <span><i class="legend-dot is-green"></i>输出电量</span>
            <span><i class="legend-dot is-blue"></i>输入电量</span>
            <span><i class="legend-dot is-amber"></i>损耗率</span>
          </div>
        </div>
      </section>
    </div>

    <div class="dashboard-footer-row">
      <section class="business-card alarm-card">
        <div class="business-card__header">
          <div>
            <h3>告警分析</h3>
          </div>
          <div class="segmented">
            <button class="is-active" type="button">近7日</button>
            <button type="button">本月</button>
            <button type="button">上月</button>
          </div>
        </div>
        <div class="alarm-card__body">
          <div class="alarm-ring">
            <div class="alarm-ring__core">
              <strong>{{ alarmSummary.ringValue }}%</strong>
              <span>处置完成率</span>
            </div>
          </div>
          <div class="alarm-stats">
            <div>
              <span>近7日告警</span>
              <strong>{{ alarmSummary.recent7Days }}</strong>
            </div>
            <div>
              <span>本月告警</span>
              <strong>{{ alarmSummary.currentMonth }}</strong>
            </div>
            <div>
              <span>上月告警</span>
              <strong>{{ alarmSummary.lastMonth }}</strong>
            </div>
            <div>
              <span>告警等级趋势</span>
              <strong>{{ alarmSummary.topLevel }}</strong>
            </div>
          </div>
        </div>
      </section>

      <section class="business-card realtime-card">
        <div class="business-card__header">
          <div>
            <h3>实时告警</h3>
          </div>
          <div class="toolbar-date">告警等级</div>
        </div>
        <div class="realtime-table-wrap">
          <table class="realtime-table">
            <thead>
              <tr>
                <th>告警等级</th>
                <th>告警对象</th>
                <th>告警事件</th>
                <th>告警时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="alarm in realtimeAlarms" :key="alarm.id">
                <td><span class="alarm-tag" :class="`is-${alarmTone(alarm.level)}`">{{ alarm.level }}</span></td>
                <td>{{ alarm.target }}</td>
                <td>{{ alarm.event }}</td>
                <td>{{ alarm.occurredAt }}</td>
                <td><button type="button">{{ alarm.action }}</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  summary: {
    type: Array,
    required: true
  },
  collectionStatus: {
    type: Object,
    required: true
  },
  powerFactor: {
    type: Object,
    required: true
  },
  gridLoadTrend: {
    type: Object,
    required: true
  },
  consumptionStructure: {
    type: Object,
    required: true
  },
  lossAnalysis: {
    type: Object,
    required: true
  },
  alarmSummary: {
    type: Object,
    required: true
  },
  realtimeAlarms: {
    type: Array,
    required: true
  }
})

const formatRate = (rate) => {
  if (!rate) {
    return '--%'
  }

  return `${rate.toFixed(2)}%`
}

const buildLinePoints = (points, key) => {
  const width = 880
  const height = 260
  const max = 420
  const min = -600

  return points
    .map((point, index) => {
      const x = (index / Math.max(points.length - 1, 1)) * width
      const normalized = (point[key] - min) / (max - min)
      const y = height - normalized * height
      return `${x},${Math.max(8, Math.min(height - 8, y))}`
    })
    .join(' ')
}

const alarmTone = (level) => {
  if (level === '高') return 'red'
  if (level === '中') return 'amber'
  return 'blue'
}
</script>

<style scoped>
.business-dashboard {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px;
}

.dashboard-top-row,
.dashboard-bottom-row,
.dashboard-footer-row {
  display: grid;
  gap: 14px;
}

.dashboard-top-row {
  grid-template-columns: 1.08fr 1.9fr 1.02fr;
}

.dashboard-bottom-row {
  grid-template-columns: 1.45fr 1fr;
}

.dashboard-footer-row {
  grid-template-columns: 1fr 2fr;
}

.business-card {
  border: 1px solid #e7edf8;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.business-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid #edf1f8;
}

.business-card__header h3 {
  position: relative;
  margin: 0;
  padding-left: 10px;
  color: #26324a;
  font-size: 19px;
}

.business-card__header h3::before {
  content: '';
  position: absolute;
  left: 0;
  top: 4px;
  width: 4px;
  height: 18px;
  border-radius: 99px;
  background: var(--color-primary);
}

.archive-card,
.collection-card,
.factor-card {
  min-height: 314px;
}

.archive-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 16px;
}

.archive-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 214px;
  border-radius: 16px;
  background: linear-gradient(180deg, #f5f8ff 0%, #fbfcff 100%);
}

.archive-item__icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: radial-gradient(circle at 30% 30%, rgba(42, 106, 236, 0.16), rgba(42, 106, 236, 0.04));
  color: var(--color-primary);
  font-size: 34px;
}

.archive-item strong {
  color: var(--color-primary);
  font-size: 22px;
}

.archive-item__value {
  color: #1c2640;
  font-size: 44px;
  font-weight: 700;
  line-height: 1;
}

.archive-item__value span {
  margin-left: 6px;
  color: #8d97aa;
  font-size: 17px;
  font-weight: 500;
}

.collection-layout {
  display: grid;
  grid-template-columns: 0.95fr 1.25fr;
  gap: 18px;
  align-items: center;
  padding: 18px;
}

.collection-donut {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.collection-donut__ring,
.factor-ring__circle,
.alarm-ring {
  position: relative;
  border-radius: 50%;
}

.collection-donut__ring {
  display: grid;
  place-items: center;
  width: 182px;
  height: 182px;
  background: conic-gradient(#2a6aec 0 78deg, #22b573 78deg 112deg, #ff9f0a 112deg 360deg);
}

.collection-donut__ring::before,
.factor-ring__circle::before,
.alarm-ring::before {
  content: '';
  position: absolute;
  inset: 20px;
  border-radius: 50%;
  background: #fff;
}

.collection-donut__core,
.factor-ring__circle strong,
.alarm-ring__core {
  position: relative;
  z-index: 1;
}

.collection-donut__core {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.collection-donut__core span,
.factor-ring__circle span,
.alarm-ring__core span,
.card-kpi span {
  color: #8b96aa;
  font-size: 13px;
}

.collection-donut__core strong,
.card-kpi strong {
  color: #24324d;
  font-size: 32px;
}

.collection-donut__legend {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: #617089;
  font-size: 14px;
}

.collection-donut__legend li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.collection-donut__legend strong {
  margin-left: auto;
  color: #2f5bd4;
}

.legend-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.legend-dot.is-green {
  background: #23b874;
}

.legend-dot.is-blue {
  background: var(--color-primary);
}

.legend-dot.is-amber {
  background: #ff9f0a;
}

.collection-bars {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.collection-bars__item {
  padding: 14px 16px;
  border: 1px solid #eef2fb;
  border-radius: 14px;
}

.collection-bars__head,
.collection-bars__meta,
.line-panel__legend,
.bar-chart__legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.collection-bars__head strong {
  color: #26324a;
  font-size: 15px;
}

.collection-bars__head span,
.collection-bars__meta,
.bar-chart__legend,
.line-panel__legend {
  color: #8290a6;
  font-size: 13px;
}

.progress-track {
  margin-top: 12px;
  overflow: hidden;
  height: 8px;
  border-radius: 999px;
  background: #edf2fa;
}

.progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #21b56f, #38c172);
}

.factor-card {
  padding-bottom: 18px;
}

.card-kpi {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.factor-ring {
  display: grid;
  place-items: center;
  padding: 18px 24px 10px;
}

.factor-ring__circle {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 176px;
  height: 176px;
  background: conic-gradient(#ffa300 0 310deg, #f3f5fa 310deg 360deg);
}

.factor-ring__circle strong,
.factor-ring__circle span,
.factor-ring__circle em,
.alarm-ring__core strong,
.alarm-ring__core span {
  position: relative;
  z-index: 1;
}

.factor-ring__circle strong {
  color: #2b3248;
  font-size: 42px;
  line-height: 1;
}

.factor-ring__circle em {
  position: relative;
  z-index: 1;
  margin-top: 10px;
  padding: 4px 10px;
  border: 1px solid rgba(255, 163, 0, 0.35);
  border-radius: 8px;
  color: #ff9900;
  font-size: 13px;
  font-style: normal;
}

.factor-metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  padding: 8px 24px 0;
}

.factor-metrics div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.factor-metrics span {
  color: #8c96a8;
  font-size: 13px;
}

.factor-metrics strong {
  color: #232f46;
  font-size: 34px;
}

.power-card {
  padding-bottom: 10px;
}

.chart-toolbar,
.segmented {
  display: flex;
  align-items: center;
  gap: 8px;
}

.segmented {
  border: 1px solid #dfe7f6;
  border-radius: 8px;
  overflow: hidden;
}

.segmented button {
  min-width: 34px;
  height: 28px;
  padding: 0 10px;
  border: 0;
  background: #fff;
  color: #75839b;
  cursor: pointer;
}

.segmented button.is-active {
  background: var(--color-primary);
  color: #fff;
}

.toolbar-date {
  min-width: 110px;
  padding: 0 12px;
  height: 30px;
  border: 1px solid #dfe7f6;
  border-radius: 8px;
  color: #7e8ba2;
  font-size: 13px;
  line-height: 28px;
  text-align: center;
}

.power-layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  gap: 20px;
  padding: 18px 18px 8px;
}

.gauge-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 12px;
}

.gauge-panel__dial {
  position: relative;
  width: 170px;
  height: 96px;
  border-top-left-radius: 170px;
  border-top-right-radius: 170px;
  background:
    radial-gradient(circle at 50% 100%, transparent 0 52px, #fff 53px),
    conic-gradient(from 180deg, #e1e6ef 0 300deg, #2a6aec 300deg 316deg, #e1e6ef 316deg 360deg);
}

.gauge-panel__needle {
  position: absolute;
  left: 50%;
  bottom: 8px;
  width: 64px;
  height: 3px;
  border-radius: 999px;
  background: #2a6aec;
  transform-origin: left center;
  transform: rotate(194deg);
}

.gauge-panel__value {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
}

.gauge-panel__value span,
.gauge-panel p {
  color: #8b96a8;
  font-size: 13px;
}

.gauge-panel__value strong {
  color: #26324a;
  font-size: 42px;
}

.line-panel {
  min-width: 0;
}

.line-chart {
  position: relative;
  margin-top: 14px;
  min-height: 300px;
}

.line-chart__grid {
  position: absolute;
  inset: 0 0 28px;
  background:
    linear-gradient(180deg, rgba(230, 236, 246, 0.85) 1px, transparent 1px) 0 0 / 100% 25%,
    linear-gradient(90deg, rgba(246, 248, 252, 0.6) 1px, transparent 1px) 0 0 / 8.333% 100%;
}

.line-chart__svg {
  position: relative;
  height: 260px;
}

.line-chart__svg svg {
  width: 100%;
  height: 100%;
}

.line-chart__line {
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.line-chart__line.is-green {
  stroke: #25b971;
}

.line-chart__line.is-blue {
  stroke: #2a6aec;
}

.line-chart__labels {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  color: #94a0b3;
  font-size: 12px;
  text-align: center;
}

.bar-chart,
.loss-chart {
  padding: 16px 18px 18px;
}

.bar-chart__bars,
.loss-chart__plot {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  min-height: 242px;
}

.bar-chart__column,
.loss-chart__month {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.stack-bar,
.loss-chart__bars {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  min-height: 212px;
}

.stack-bar__segment,
.loss-bar {
  display: block;
  width: 18px;
  border-radius: 6px 6px 0 0;
}

.stack-bar__segment.is-green,
.loss-bar.is-green {
  background: linear-gradient(180deg, #3cc57b, #1fb56d);
}

.stack-bar__segment.is-blue,
.loss-bar.is-blue {
  background: linear-gradient(180deg, #4c86ff, #2a6aec);
}

.bar-chart label,
.loss-chart label {
  color: #94a0b3;
  font-size: 12px;
}

.loss-chart__rate {
  color: #f28e20;
  font-size: 13px;
  font-weight: 600;
}

.alarm-card__body {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 18px;
  align-items: center;
  padding: 18px;
}

.alarm-ring {
  display: grid;
  place-items: center;
  width: 180px;
  height: 180px;
  margin: 0 auto;
  background: conic-gradient(#ff5a36 0 226deg, #f3f5fa 226deg 360deg);
}

.alarm-ring__core {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.alarm-ring__core strong {
  color: #1f2b44;
  font-size: 34px;
}

.alarm-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.alarm-stats div {
  padding: 16px;
  border: 1px solid #eef2fb;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff 0%, #fbfcff 100%);
}

.alarm-stats span {
  color: #8b96a8;
  font-size: 13px;
}

.alarm-stats strong {
  display: block;
  margin-top: 10px;
  color: #27324a;
  font-size: 28px;
}

.realtime-card {
  min-width: 0;
}

.realtime-table-wrap {
  overflow-x: auto;
}

.realtime-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;
}

.realtime-table th,
.realtime-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #edf1f8;
  font-size: 13px;
  text-align: left;
}

.realtime-table th {
  color: #7a879f;
  font-weight: 600;
}

.realtime-table td {
  color: #34405a;
}

.realtime-table button {
  border: 0;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;
}

.alarm-tag {
  display: inline-flex;
  min-width: 34px;
  justify-content: center;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.alarm-tag.is-red {
  background: rgba(239, 68, 68, 0.12);
  color: #dc2626;
}

.alarm-tag.is-amber {
  background: rgba(245, 158, 11, 0.14);
  color: #d97706;
}

.alarm-tag.is-blue {
  background: rgba(42, 106, 236, 0.12);
  color: var(--color-primary);
}

@media (max-width: 1480px) {
  .dashboard-top-row,
  .dashboard-bottom-row,
  .dashboard-footer-row {
    grid-template-columns: 1fr;
  }

  .archive-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1180px) {
  .collection-layout,
  .power-layout,
  .alarm-card__body {
    grid-template-columns: 1fr;
  }

  .archive-grid {
    grid-template-columns: 1fr;
  }

  .bar-chart__bars,
  .loss-chart__plot {
    overflow-x: auto;
    padding-bottom: 8px;
  }
}
</style>
