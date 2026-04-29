<template>
  <div class="app-shell">
    <TopHeader
      :items="resolvedTopNavItems"
      :platform-switch-label="platformSwitchLabel"
      :current-platform="currentPlatform"
      remote-proxy-href="http://127.0.0.1:5173/"
      @toggle-platform="togglePlatform"
      @select-nav="handleTopNavSelect"
    />

    <div class="app-shell__body">
      <aside class="app-shell__sidebar">
        <div class="sidebar-menu">
          <div
            v-for="item in resolvedSideMenuItems"
            :key="item.key"
            class="sidebar-menu__group"
          >
            <button
              class="sidebar-menu__item"
              :class="{
                'is-active': isPrimaryActive(item),
                'is-expanded': hasChildren(item) && expandedGroups.has(item.key)
              }"
              type="button"
              @click="handlePrimaryClick(item)"
            >
              <span class="sidebar-menu__icon">{{ item.icon }}</span>
              <span class="sidebar-menu__label">{{ item.label }}</span>
              <span
                v-if="hasChildren(item)"
                class="sidebar-menu__caret"
                :class="{ 'is-expanded': expandedGroups.has(item.key) }"
              >
                ▾
              </span>
            </button>

            <div
              v-if="hasChildren(item) && expandedGroups.has(item.key)"
              class="sidebar-submenu"
            >
              <button
                v-for="child in item.children"
                :key="child.key"
                class="sidebar-submenu__item"
                :class="{ 'is-active': selectedSecondaryKey === child.key }"
                type="button"
                @click="handleSecondaryClick(item, child)"
              >
                <span>{{ child.label }}</span>
              </button>
            </div>
          </div>
        </div>

        <button class="sidebar-menu__collapse" type="button" aria-label="收起菜单">
          ☰
        </button>
      </aside>

      <main class="app-shell__main">
        <div class="page-breadcrumb">
          <template v-for="(crumb, index) in breadcrumbs" :key="crumb">
            <span v-if="index > 0" class="page-breadcrumb__divider">/</span>
            <strong v-if="index === breadcrumbs.length - 1">{{ crumb }}</strong>
            <span v-else>{{ crumb }}</span>
          </template>
        </div>

        <BusinessDashboardPage
          v-if="currentPlatform === 'business' && selectedBusinessTopNavKey !== 'microgrid'"
          :summary="businessDashboardSummary"
          :collection-status="businessCollectionStatus"
          :power-factor="businessPowerFactor"
          :grid-load-trend="businessGridLoadTrend"
          :consumption-structure="businessConsumptionStructure"
          :loss-analysis="businessLossAnalysis"
          :alarm-summary="businessAlarmSummary"
          :realtime-alarms="businessRealtimeAlarms"
        />

        <MicrogridOverviewPage
          v-else-if="currentPlatform === 'business' && currentMicrogridPage === 'overview'"
          :summary="microgridOverviewSummary"
          :sites="microgridSites"
          :sync-items="microgridSyncItems"
          :audit-logs="microgridAuditLogs"
          @open-site="openMicrogridSite"
          @open-sync="currentMicrogridPage = 'sync'"
        />

        <MicrogridSiteListPage
          v-else-if="currentPlatform === 'business' && currentMicrogridPage === 'sites'"
          :sites="microgridSites"
          @open-site="openMicrogridSite"
          @open-modal="openMicrogridModal"
        />

        <MicrogridSiteDetailPage
          v-else-if="currentPlatform === 'business' && currentMicrogridPage === 'site-detail' && selectedMicrogridSite"
          :site="selectedMicrogridSite"
          @back="currentMicrogridPage = 'sites'"
          @open-modal="openMicrogridModal"
        />

        <MicrogridSyncPage
          v-else-if="currentPlatform === 'business' && currentMicrogridPage === 'sync'"
          :items="microgridSyncItems"
          @open-modal="openMicrogridModal"
        />

        <section v-else-if="currentPlatform === 'business'" class="microgrid-placeholder">
          <div class="microgrid-placeholder__card">
            <h3>{{ currentBusinessMenuLabel }}</h3>
            <p>首版微电网模块先实现总览、站点管理、站点详情和云边同步。当前入口保留为业务占位。</p>
          </div>
        </section>

        <section v-else-if="currentPage === 'product'" class="page-content">
          <CategoryTreePanel :nodes="categoryTree" />
          <ProductTablePanel :rows="productList" />
        </section>

        <EdgeLicensePage
          v-else-if="currentPage === 'edge-license'"
          :summary="edgeLicenseSummary"
          :devices="edgeLicenseDevices"
          :project-options="projectOptions"
        />

        <EdgeMonitorPage
          v-else-if="currentPage === 'edge-monitor-list' || currentPage === 'edge-monitor-detail'"
          :summary="edgeMonitorSummary"
          :devices="edgeMonitorDevices"
          :public-algorithm-versions="localPublicAlgorithmVersions"
          :page-mode="currentPage === 'edge-monitor-detail' ? 'detail' : 'list'"
          :selected-device-id="selectedMonitorDeviceId"
          @open-detail="openMonitorDetail"
          @back-to-list="currentPage = 'edge-monitor-list'"
          @select-device="selectedMonitorDeviceId = $event"
        />

        <AlgorithmCenterPage
          v-else-if="currentPage === 'algorithm-center'"
          :catalog="algorithmCatalog"
          :public-versions="localPublicAlgorithmVersions"
          :deployments="algorithmDeploymentAudits"
          :devices="edgeMonitorDevices"
          @update-public-versions="localPublicAlgorithmVersions = $event"
        />
      </main>
    </div>

    <MicrogridActionModal
      :open="Boolean(activeMicrogridModal)"
      :mode="activeMicrogridModal"
      :context="activeMicrogridContext"
      :sites="microgridSites"
      :sync-items="microgridSyncItems"
      :audit-logs="microgridAuditLogs"
      @close="closeMicrogridModal"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import TopHeader from './TopHeader.vue'
import CategoryTreePanel from './CategoryTreePanel.vue'
import ProductTablePanel from './ProductTablePanel.vue'
import EdgeLicensePage from './EdgeLicensePage.vue'
import EdgeMonitorPage from './EdgeMonitorPage.vue'
import AlgorithmCenterPage from './AlgorithmCenterPage.vue'
import BusinessDashboardPage from './BusinessDashboardPage.vue'
import MicrogridOverviewPage from './MicrogridOverviewPage.vue'
import MicrogridSiteListPage from './MicrogridSiteListPage.vue'
import MicrogridSiteDetailPage from './MicrogridSiteDetailPage.vue'
import MicrogridSyncPage from './MicrogridSyncPage.vue'
import MicrogridActionModal from './MicrogridActionModal.vue'
import {
  algorithmCatalog,
  algorithmDeploymentAudits,
  businessAlarmSummary,
  businessCollectionStatus,
  businessConsumptionStructure,
  businessDashboardSummary,
  businessGridLoadTrend,
  businessMicrogridMenuItems,
  businessLossAnalysis,
  businessPowerFactor,
  businessRealtimeAlarms,
  businessSideMenuItems,
  businessTopNavItems,
  categoryTree,
  edgeLicenseDevices,
  edgeLicenseSummary,
  edgeMonitorDevices,
  edgeMonitorSummary,
  microgridAuditLogs,
  microgridOverviewSummary,
  microgridSites,
  microgridSyncItems,
  projectOptions,
  productList,
  publicAlgorithmVersions,
  sideMenuItems,
  topNavItems
} from '../data/mock'

const currentPlatform = ref('management')
const selectedPrimaryKey = ref('product')
const selectedSecondaryKey = ref(null)
const expandedGroups = ref(new Set())
const currentPage = ref('product')
const selectedMonitorDeviceId = ref(edgeMonitorDevices[0]?.id ?? '')
const selectedBusinessMenuKey = ref('dashboard')
const selectedBusinessTopNavKey = ref('distribution-ops')
const currentMicrogridPage = ref('overview')
const selectedMicrogridSiteId = ref(microgridSites[0]?.id ?? '')
const activeMicrogridModal = ref('')
const activeMicrogridContext = ref({})
const localPublicAlgorithmVersions = ref(JSON.parse(JSON.stringify(publicAlgorithmVersions)))

const hasChildren = (item) => item.children?.length > 0

const isPrimaryActive = (item) =>
  currentPlatform.value === 'business'
    ? selectedBusinessMenuKey.value === item.key
    : selectedPrimaryKey.value === item.key ||
      (hasChildren(item) &&
        item.children.some((child) => child.key === selectedSecondaryKey.value))

const resolvedTopNavItems = computed(() => {
  const source = currentPlatform.value === 'business' ? businessTopNavItems : topNavItems
  const activeKey =
    currentPlatform.value === 'business' ? selectedBusinessTopNavKey.value : topNavItems.find((item) => item.active)?.key

  return source.map((item) => ({
    ...item,
    active: item.key === activeKey
  }))
})

const resolvedSideMenuItems = computed(() =>
  currentPlatform.value === 'business'
    ? selectedBusinessTopNavKey.value === 'microgrid'
      ? businessMicrogridMenuItems
      : businessSideMenuItems
    : sideMenuItems
)

const platformSwitchLabel = computed(() =>
  currentPlatform.value === 'business' ? '管理平台' : '业务平台'
)

const selectedMicrogridSite = computed(() =>
  microgridSites.find((item) => item.id === selectedMicrogridSiteId.value)
)

const currentBusinessMenuLabel = computed(() =>
  businessMicrogridMenuItems.find((item) => item.key === selectedBusinessMenuKey.value)?.label ??
  businessSideMenuItems.find((item) => item.key === selectedBusinessMenuKey.value)?.label ??
  '业务入口'
)

const handlePrimaryClick = (item) => {
  if (currentPlatform.value === 'business') {
    selectedBusinessMenuKey.value = item.key
    if (selectedBusinessTopNavKey.value === 'microgrid') {
      if (item.key === 'microgrid-overview') currentMicrogridPage.value = 'overview'
      else if (item.key === 'microgrid-sites') currentMicrogridPage.value = 'sites'
      else if (item.key === 'microgrid-sync') currentMicrogridPage.value = 'sync'
      else currentMicrogridPage.value = 'placeholder'
    }
    return
  }

  if (!hasChildren(item)) {
    selectedPrimaryKey.value = item.key
    selectedSecondaryKey.value = null
    currentPage.value = item.key
    return
  }

  const nextExpanded = new Set(expandedGroups.value)

  if (nextExpanded.has(item.key)) {
    nextExpanded.delete(item.key)
  } else {
    nextExpanded.add(item.key)
    selectedPrimaryKey.value = item.key
    if (!selectedSecondaryKey.value || !item.children.some((child) => child.key === selectedSecondaryKey.value)) {
      selectedSecondaryKey.value = item.children[0]?.key ?? null
    }
    currentPage.value =
      (selectedSecondaryKey.value ?? item.children[0]?.key) === 'edge-monitor'
        ? 'edge-monitor-list'
        : selectedSecondaryKey.value ?? item.children[0]?.key ?? currentPage.value
  }

  expandedGroups.value = nextExpanded
}

const handleSecondaryClick = (item, child) => {
  selectedPrimaryKey.value = item.key
  selectedSecondaryKey.value = child.key
  currentPage.value = child.key === 'edge-monitor' ? 'edge-monitor-list' : child.key

  const nextExpanded = new Set(expandedGroups.value)
  nextExpanded.add(item.key)
  expandedGroups.value = nextExpanded
}

const openMonitorDetail = (deviceId) => {
  selectedMonitorDeviceId.value = deviceId
  currentPage.value = 'edge-monitor-detail'
}

const togglePlatform = () => {
  currentPlatform.value = currentPlatform.value === 'business' ? 'management' : 'business'
}

const handleTopNavSelect = (key) => {
  if (currentPlatform.value === 'business') {
    selectedBusinessTopNavKey.value = key
    selectedBusinessMenuKey.value = key === 'microgrid' ? 'microgrid-overview' : 'dashboard'
    currentMicrogridPage.value = 'overview'
  }
}

const openMicrogridSite = (siteId) => {
  selectedMicrogridSiteId.value = siteId
  selectedBusinessTopNavKey.value = 'microgrid'
  selectedBusinessMenuKey.value = 'microgrid-sites'
  currentMicrogridPage.value = 'site-detail'
}

const openMicrogridModal = (mode, context = {}) => {
  activeMicrogridModal.value = mode
  activeMicrogridContext.value = context
}

const closeMicrogridModal = () => {
  activeMicrogridModal.value = ''
  activeMicrogridContext.value = {}
}

const breadcrumbs = computed(() => {
  if (currentPlatform.value === 'business') {
    if (selectedBusinessTopNavKey.value === 'microgrid') {
      if (currentMicrogridPage.value === 'site-detail') {
        return ['微电网', '站点管理', selectedMicrogridSite.value?.siteName ?? '站点详情']
      }
      if (currentMicrogridPage.value === 'sites') {
        return ['微电网', '站点管理']
      }
      if (currentMicrogridPage.value === 'sync') {
        return ['微电网', '云边同步']
      }
      return ['微电网', '微电网总览']
    }

    const currentMenu = businessSideMenuItems.find((item) => item.key === selectedBusinessMenuKey.value)?.label ?? '数据看板'
    const currentNav = businessTopNavItems.find((item) => item.key === selectedBusinessTopNavKey.value)?.label ?? '配电运维'
    return [currentNav, currentMenu]
  }

  if (currentPage.value === 'product') {
    return ['物联后台', '产品管理']
  }

  const edgeDevice = sideMenuItems.find((item) => item.key === 'edge-device')
  const secondaryKey = currentPage.value.startsWith('edge-monitor') ? 'edge-monitor' : currentPage.value
  const secondary = edgeDevice?.children?.find((child) => child.key === secondaryKey)

  if (secondary) {
    if (currentPage.value === 'edge-monitor-detail') {
      const deviceName = edgeMonitorDevices.find((device) => device.id === selectedMonitorDeviceId.value)?.name
      return ['物联后台', edgeDevice.label, secondary.label, deviceName ?? '设备详情']
    }

    return ['物联后台', edgeDevice.label, secondary.label]
  }

  return ['物联后台']
})
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background:
    linear-gradient(180deg, rgba(20, 84, 223, 0.04) 0%, rgba(20, 84, 223, 0) 18%),
    var(--color-app-bg);
}

.app-shell__body {
  display: grid;
  grid-template-columns: 176px minmax(0, 1fr);
  min-height: calc(100vh - 52px);
}

.app-shell__sidebar {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #fff;
  border-right: 1px solid var(--color-line);
}

.sidebar-menu {
  padding-top: 10px;
}

.sidebar-menu__group + .sidebar-menu__group {
  margin-top: 4px;
}

.sidebar-menu__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 14px 16px;
  border: 0;
  border-left: 3px solid transparent;
  background: transparent;
  color: var(--color-text-secondary);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}

.sidebar-menu__item.is-active {
  background: linear-gradient(90deg, rgba(42, 106, 236, 0.12), rgba(42, 106, 236, 0.02));
  border-left-color: var(--color-primary);
  color: var(--color-primary);
  font-weight: 600;
}

.sidebar-menu__icon {
  display: inline-flex;
  width: 14px;
  justify-content: center;
  font-size: 12px;
}

.sidebar-menu__label {
  flex: 1;
}

.sidebar-menu__caret {
  color: #98a7c3;
  font-size: 12px;
  transform: rotate(-90deg);
  transition: transform 0.18s ease;
}

.sidebar-menu__caret.is-expanded {
  transform: rotate(0deg);
}

.sidebar-submenu {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 0 0 30px;
}

.sidebar-submenu__item {
  min-height: 34px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px 0 0 8px;
  background: transparent;
  color: #72809a;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}

.sidebar-submenu__item.is-active {
  background: rgba(42, 106, 236, 0.08);
  color: var(--color-primary);
  font-weight: 600;
}

.sidebar-menu__collapse {
  align-self: flex-start;
  margin: 0 0 12px 12px;
  width: 28px;
  height: 28px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: #fff;
  color: #8ea0c4;
  cursor: pointer;
}

.app-shell__main {
  min-width: 0;
  background: linear-gradient(180deg, #fafbfd 0, #f6f8fc 140px, var(--color-app-bg) 140px);
}

.page-breadcrumb {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 38px;
  padding: 0 18px;
  background: rgba(255, 255, 255, 0.8);
  border-bottom: 1px solid #eef2fb;
  color: #8b95a7;
  font-size: 13px;
}

.page-breadcrumb strong {
  color: var(--color-text-primary);
  font-weight: 600;
}

.page-breadcrumb__divider {
  color: #c1c8d6;
}

.page-content {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr);
  gap: 12px;
  padding: 14px;
}

.microgrid-placeholder {
  padding: 14px;
}

.microgrid-placeholder__card {
  padding: 28px;
  border: 1px solid #e7edf8;
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow-card);
}

.microgrid-placeholder__card h3 {
  margin: 0;
  color: #24314a;
  font-size: 22px;
}

.microgrid-placeholder__card p {
  margin: 10px 0 0;
  color: #8390a6;
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 1180px) {
  .page-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 920px) {
  .app-shell__body {
    grid-template-columns: 72px minmax(0, 1fr);
  }

  .sidebar-menu__item {
    justify-content: center;
    padding-inline: 8px;
  }

  .sidebar-menu__label,
  .sidebar-menu__caret {
    display: none;
  }

  .sidebar-submenu {
    display: none;
  }

  .page-breadcrumb {
    overflow-x: auto;
    white-space: nowrap;
  }
}
</style>
