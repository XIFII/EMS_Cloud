export const topNavItems = [
  { key: 'iot', label: '物联后台', active: true },
  { key: 'global', label: '全局设置', active: false },
  { key: 'ops', label: '运营设置', active: false }
]

export const sideMenuItems = [
  { key: 'product', label: '产品管理', icon: '▦', active: true },
  {
    key: 'edge-device',
    label: '边缘设备',
    icon: '◫',
    active: false,
    children: [
      { key: 'edge-license', label: '边缘授权', active: false },
      { key: 'edge-monitor', label: '边缘监控', active: false },
      { key: 'algorithm-center', label: '算法管理', active: false }
    ]
  }
]

export const categoryTree = [
  {
    id: 'collector',
    label: '汇流箱',
    expanded: true,
    children: [
      {
        id: 'lamps',
        label: '照明',
        expanded: true,
        children: [
          { id: 'pole', label: '灯杆' },
          { id: 'fixture', label: '灯具' }
        ]
      }
    ]
  },
  { id: 'meter', label: '气表' },
  {
    id: 'cabinet',
    label: '测控装置',
    expanded: true,
    children: [
      { id: 'switch', label: '开关柜智能操控装置' },
      {
        id: 'converter',
        label: '变流器',
        expanded: true,
        children: [
          { id: 'wind', label: '风电变流器' },
          { id: 'storage-converter', label: '储能变流器' }
        ]
      },
      {
        id: 'bms',
        label: '储能BMS',
        expanded: true,
        children: [
          { id: 'bms-cluster', label: 'BMS电池簇' },
          { id: 'bms-pack', label: 'BMS电池堆' }
        ]
      },
      {
        id: 'camera',
        label: '摄像头',
        expanded: true,
        children: [{ id: 'video', label: '视频监控' }]
      },
      { id: 'weather', label: '自动气象站' },
      { id: 'fire', label: '防孤岛装置' },
      { id: 'sensor', label: '温湿度传感器' },
      {
        id: 'inverter',
        label: '逆变器',
        expanded: true,
        children: [
          { id: 'energy-storage', label: '储能逆变器' },
          { id: 'pv', label: '光伏逆变器' }
        ]
      },
      { id: 'meter-three', label: '多功能电力仪表' },
      { id: 'harmonic', label: '谐波表' },
      {
        id: 'gateway',
        label: '数据采集',
        expanded: true,
        children: [
          { id: 'charger', label: '充电桩' },
          { id: 'air-gateway', label: '空调网关' },
          { id: 'ems', label: 'EMS' },
          { id: 'video-gateway', label: '视频网关' },
          { id: 'edge-gateway', label: '边缘网关' },
          { id: 'collector-node', label: '采集器' },
          { id: 'hub', label: '集中器' },
          { id: 'dtu', label: '透传DTU' }
        ]
      },
      {
        id: 'air-conditioner',
        label: '空调',
        expanded: true,
        children: [
          { id: 'storage-air', label: '储能空调' },
          { id: 'water-air', label: '水冷空调' },
          { id: 'vrv', label: '多联机空调' }
        ]
      },
      {
        id: 'charge-pile',
        label: '充电桩',
        expanded: true,
        children: [
          { id: 'dc', label: '直流充电桩' },
          { id: 'ac', label: '交流充电桩' },
          { id: 'hybrid', label: '交直流一体充电桩' },
          { id: 'station', label: '充电插座' },
          { id: 'super-dc', label: '直流充电桩' }
        ]
      }
    ]
  }
]

export const productList = [
  {
    id: 1,
    productId: 'WUXI-LIGHT-POLE',
    name: '无锡虚拟电厂灯杆',
    brand: '中曜达',
    protocol: '厂家自定义协议',
    deviceCount: 3022,
    createdAt: '2025-04-15 14:50:40'
  },
  {
    id: 2,
    productId: 'PV-COMB-BOX',
    name: '汇流箱',
    brand: '中曜达',
    protocol: 'Modbus RTU',
    deviceCount: 13,
    createdAt: '2025-12-25 16:28:00'
  },
  {
    id: 3,
    productId: 'EMS-GATEWAY',
    name: 'EMS 数据网关',
    brand: '中曜达',
    protocol: 'MQTT',
    deviceCount: 89,
    createdAt: '2026-01-06 09:12:18'
  }
]

export const projectOptions = [
  { id: 'project-sz-a', name: '苏州工业园区储能站 A 区', customer: '苏州工业园区能源管理中心', owner: '苏州交付一组' },
  { id: 'project-sz-b', name: '苏州工业园区储能站 B 区', customer: '苏州工业园区能源管理中心', owner: '苏州交付二组' },
  { id: 'project-wx-a', name: '无锡零碳园区示范站', customer: '无锡产投零碳能源公司', owner: '无锡交付组' },
  { id: 'project-nj-a', name: '南京智慧园区示范站', customer: '南京智慧园区运营有限公司', owner: '南京交付组' }
]

export const edgeLicenseSummary = {
  pendingShipment: 41,
  shipped: 109,
  archived: 6
}

export const edgeLicenseDevices = [
  {
    id: 'edge-ems-a01',
    code: 'EDGE-EMS-A01',
    name: '1# 储能边缘 EMS',
    model: 'ZE-EMS-3000',
    sn: 'SN-ZE3000-A01-20260118',
    projectId: 'project-sz-a',
    siteName: '苏州工业园区储能站 A 区',
    customer: '苏州工业园区能源管理中心',
    systemVersion: 'SYS 2.8.1',
    deviceStatus: '已出库',
    warehouseLocation: '华东总仓 A-01',
    storedAt: '2026-01-22 09:16:20',
    shippedAt: '2026-01-30 15:42:09',
    shippedBy: '李工',
    owner: '华东交付组',
    projectOwner: '苏州交付一组',
    lastOnlineAt: '2026-04-23 20:18:12',
    hardwareVersion: 'HW 2.3',
    manufactureDate: '2026-01-18',
    deliveryProject: '苏州园区微电网一期',
    deliveryStatus: '已交付',
    moduleOptions: ['实时监控', '云边协同', '负荷预测', '现货策略', '储能优化', '远程访问', '算法管理'],
    handoverLogs: [
      '2026-01-22 09:16 入库华东总仓 A-01',
      '2026-04-20 09:15 更新交付负责人为苏州交付一组',
      '2026-03-01 13:20 完成现场算法清单核对',
      '2026-02-08 10:30 设备首次上线'
    ],
    archivedAt: '--',
    archiveReason: '--',
    archive: {
      remark: '一期主站边缘控制器，负责 A 区储能与负荷协调。',
      network: '4G 专线',
      installLocation: 'A 区储能集装箱控制柜'
    }
  },
  {
    id: 'edge-ems-a02',
    code: 'EDGE-EMS-A02',
    name: '2# 储能边缘 EMS',
    model: 'ZE-EMS-3000',
    sn: 'SN-ZE3000-A02-20251226',
    projectId: 'project-sz-b',
    siteName: '苏州工业园区储能站 B 区',
    customer: '苏州工业园区能源管理中心',
    systemVersion: 'SYS 2.8.0',
    deviceStatus: '已出库',
    warehouseLocation: '华东总仓 A-02',
    storedAt: '2026-01-05 13:32:00',
    shippedAt: '2026-01-12 18:08:11',
    shippedBy: '张工',
    owner: '华东交付组',
    projectOwner: '苏州交付二组',
    lastOnlineAt: '2026-04-23 20:17:48',
    hardwareVersion: 'HW 2.2',
    manufactureDate: '2025-12-26',
    deliveryProject: '苏州园区微电网一期',
    deliveryStatus: '已交付',
    moduleOptions: ['实时监控', '云边协同', '负荷预测', '需量控制', '策略编排', '储能优化', '算法管理'],
    handoverLogs: [
      '2026-01-05 13:32 入库华东总仓 A-02',
      '2026-04-18 11:08 现场反馈链路质量偏弱，已登记整改项',
      '2026-02-14 08:45 新增需量控制策略配置',
      '2026-01-19 09:20 设备首次上线'
    ],
    archivedAt: '--',
    archiveReason: '--',
    archive: {
      remark: 'B 区边缘站，重点接入需量控制和储能调度。',
      network: '4G 公网',
      installLocation: 'B 区配电室'
    }
  },
  {
    id: 'edge-ems-b01',
    code: 'EDGE-EMS-B01',
    name: '园区综合能源网关',
    model: 'ZE-EDGE-2200',
    sn: 'SN-ZE2200-B01-20260302',
    projectId: '',
    siteName: '--',
    customer: '--',
    systemVersion: 'SYS 1.9.1',
    deviceStatus: '待出库',
    warehouseLocation: '华东总仓 B-03',
    storedAt: '2026-04-12 16:10:00',
    shippedAt: '--',
    shippedBy: '待安排',
    owner: '华东交付组',
    projectOwner: '--',
    lastOnlineAt: '--',
    hardwareVersion: 'HW 1.8',
    manufactureDate: '2026-03-02',
    deliveryProject: '--',
    deliveryStatus: '待出库',
    moduleOptions: ['实时监控', '云边协同', '远程访问', '基础告警'],
    handoverLogs: [
      '2026-04-12 16:40 完成交付参数预配置',
      '2026-04-12 16:10 设备完成入库'
    ],
    archivedAt: '--',
    archiveReason: '--',
    archive: {
      remark: '待出库库存设备，计划交付二期示范站。',
      network: '待现场确认',
      installLocation: '待现场确认'
    }
  },
  {
    id: 'edge-ems-d01',
    code: 'EDGE-EMS-D01',
    name: '储能协调控制器',
    model: 'ZE-EDGE-2600',
    sn: 'SN-ZE2600-D01-20260416',
    projectId: '',
    siteName: '--',
    customer: '--',
    systemVersion: 'SYS 2.1.0',
    deviceStatus: '待出库',
    warehouseLocation: '华东总仓 C-07',
    storedAt: '2026-04-18 11:24:09',
    shippedAt: '--',
    shippedBy: '--',
    owner: '仓储管理员',
    projectOwner: '--',
    lastOnlineAt: '--',
    hardwareVersion: 'HW 2.0',
    manufactureDate: '2026-04-16',
    deliveryProject: '--',
    deliveryStatus: '待出库',
    moduleOptions: ['实时监控', '云边协同', '远程访问'],
    handoverLogs: [
      '2026-04-18 11:24 新设备完成入库登记',
      '2026-04-18 14:10 完成基础参数校验'
    ],
    archivedAt: '--',
    archiveReason: '--',
    archive: {
      remark: '待出库设备，待项目交付。',
      network: '未接入',
      installLocation: '华东总仓 C-07'
    }
  },
  {
    id: 'edge-ems-c01',
    code: 'EDGE-EMS-C01',
    name: '配电室边缘控制器',
    model: 'ZE-EDGE-1800',
    sn: 'SN-ZE1800-C01-20260212',
    projectId: 'project-nj-a',
    siteName: '南京智慧园区示范站',
    customer: '南京智慧园区运营有限公司',
    systemVersion: 'SYS 1.9.0',
    deviceStatus: '已归档',
    warehouseLocation: '华东总仓 D-02',
    storedAt: '2026-02-18 09:15:02',
    shippedAt: '2026-02-27 10:16:49',
    shippedBy: '王工',
    owner: '华东交付组',
    projectOwner: '南京交付组',
    lastOnlineAt: '2026-04-23 18:42:16',
    hardwareVersion: 'HW 1.9',
    manufactureDate: '2026-02-12',
    deliveryProject: '南京智慧园区示范站',
    deliveryStatus: '已交付',
    moduleOptions: ['实时监控', '云边协同', '远程访问', '算法管理', '日志追踪'],
    handoverLogs: [
      '2026-05-10 18:20 项目结束，设备档案转归档',
      '2026-04-15 18:22 完成系统补丁包校验',
      '2026-03-28 10:12 完成远程访问入口联调',
      '2026-03-07 14:08 设备首次上线'
    ],
    archivedAt: '2026-05-10 18:20:00',
    archiveReason: '项目结束',
    archive: {
      remark: '配电室边缘控制器，偏重远程运维与告警汇聚。',
      network: '园区有线网络',
      installLocation: '1# 配电室弱电柜'
    }
  }
]

const createAlgorithmProfile = (overrides = {}) => ({
  managementStatus: overrides.managementStatus ?? '已同步',
  baselineVersion: overrides.baselineVersion ?? 'ALG-BASE 2026.04',
  customItemCount: overrides.customItemCount ?? 3,
  syncStatus: overrides.syncStatus ?? '云边一致',
  lastSyncedAt: overrides.lastSyncedAt ?? '2026-04-23 20:12:00',
  owner: overrides.owner ?? '算法平台组',
  note:
    overrides.note ??
    '当前项目采用云端统一基线 + 现场参数定制的管理模式，不在云端展开具体算法明细。',
  capabilities: overrides.capabilities ?? [
    {
      id: 'strategy',
      title: '策略控制',
      description: '统一管理现场策略、控制约束和执行窗口。',
      status: '已纳管',
      updatedAt: '2026-04-20 16:30'
    },
    {
      id: 'prediction',
      title: '预测能力',
      description: '管理预测能力启停、样本同步和项目适配策略。',
      status: '项目定制',
      updatedAt: '2026-04-18 09:20'
    },
    {
      id: 'linkage',
      title: '联动规则',
      description: '维护联动策略、阈值和现场规则映射关系。',
      status: '已纳管',
      updatedAt: '2026-04-17 14:12'
    },
    {
      id: 'version',
      title: '版本基线',
      description: '记录当前基线、目标基线和版本发布窗口。',
      status: '待复核',
      updatedAt: '2026-04-20 18:00'
    }
  ]
})

const createChildDevices = (items) => items

const createPoints = (items) => items

export const algorithmCatalog = [
  {
    id: 'demand-management',
    name: '需量管理',
    category: '策略控制类',
    scenario: '园区需量控制 / 变压器容量约束',
    description: '按项目容量、需量阈值和负荷预测管理需量削减策略。',
    owner: '算法平台组',
    status: '已发布',
    latestPublicVersion: 'DEMAND-MGMT 2.4.1',
    versionCount: 8,
    lastUpdatedAt: '2026-04-22 15:30'
  },
  {
    id: 'anti-backflow',
    name: '防逆流',
    category: '保护联锁类',
    scenario: '并网点防逆流 / 功率保护',
    description: '按并网点功率、逆流阈值和设备响应时间维护防逆流策略。',
    owner: '控制安全组',
    status: '已发布',
    latestPublicVersion: 'ANTI-BACKFLOW 2.2.0',
    versionCount: 7,
    lastUpdatedAt: '2026-04-20 18:22'
  },
  {
    id: 'economic-dispatch',
    name: '智能经济调度',
    category: '优化调度类',
    scenario: '储能收益优化 / 现货电价响应',
    description: '基于电价、负荷、光伏和约束条件生成充放电计划。',
    owner: '优化算法组',
    status: '已发布',
    latestPublicVersion: 'ECO-DISPATCH 3.1.0',
    versionCount: 11,
    lastUpdatedAt: '2026-04-23 11:06'
  },
  {
    id: 'green-consumption',
    name: '绿电消纳最优',
    category: '优化调度类',
    scenario: '光伏消纳 / 储能协同',
    description: '面向光伏自发自用和储能协同，提高绿电消纳比例。',
    owner: '优化算法组',
    status: '已发布',
    latestPublicVersion: 'GREEN-OPT 1.5.0',
    versionCount: 4,
    lastUpdatedAt: '2026-04-22 13:20'
  },
  {
    id: 'load-forecast',
    name: '用户负荷预测',
    category: '预测类',
    scenario: '园区负荷 / 配电用能预测',
    description: '基于历史负荷、天气和日历特征生成短期负荷预测曲线。',
    owner: '预测服务组',
    status: '训练中',
    latestPublicVersion: 'LOAD-FCST 1.8.0',
    versionCount: 6,
    lastUpdatedAt: '2026-04-21 09:18'
  },
  {
    id: 'pv-forecast',
    name: '光伏发电预测',
    category: '预测类',
    scenario: '分布式光伏 / 微电网调度',
    description: '结合辐照度、云量和组件历史表现预测光伏出力。',
    owner: '预测服务组',
    status: '已发布',
    latestPublicVersion: 'PV-FCST 1.6.2',
    versionCount: 5,
    lastUpdatedAt: '2026-04-19 16:45'
  }
]

export const publicAlgorithmVersions = [
  {
    id: 'str-241',
    algorithmId: 'demand-management',
    version: 'DEMAND-MGMT 2.4.1',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Node-RED / Python 3.11',
    compatibleSystemVersions: ['SYS 2.8.x', 'SYS 2.9.x'],
    checksum: 'sha256:7a9c...3f21',
    releaseNote: '增强需量阈值预测和削减策略稳定性。',
    publishedAt: '2026-04-22 15:30',
    publisher: '算法平台组'
  },
  {
    id: 'str-233',
    algorithmId: 'demand-management',
    version: 'DEMAND-MGMT 2.3.3',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Node-RED / Python 3.10',
    compatibleSystemVersions: ['SYS 2.7.x', 'SYS 2.8.x'],
    checksum: 'sha256:12de...91b0',
    releaseNote: '上一稳定版本，适合存量项目保守升级。',
    publishedAt: '2026-03-18 10:05',
    publisher: '算法平台组'
  },
  {
    id: 'load-180',
    algorithmId: 'load-forecast',
    version: 'LOAD-FCST 1.8.0',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Python 3.11 / ONNX',
    compatibleSystemVersions: ['SYS 2.8.x', 'SYS 2.9.x'],
    checksum: 'sha256:bd45...71aa',
    releaseNote: '优化节假日负荷波动识别，降低短时预测偏差。',
    publishedAt: '2026-04-21 09:18',
    publisher: '预测服务组'
  },
  {
    id: 'pv-162',
    algorithmId: 'pv-forecast',
    version: 'PV-FCST 1.6.2',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Python 3.11 / ONNX',
    compatibleSystemVersions: ['SYS 2.8.x', 'SYS 2.9.x'],
    checksum: 'sha256:90af...e712',
    releaseNote: '修正多云天气下的光伏出力偏差。',
    publishedAt: '2026-04-19 16:45',
    publisher: '预测服务组'
  },
  {
    id: 'eco-310',
    algorithmId: 'economic-dispatch',
    version: 'ECO-DISPATCH 3.1.0',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Python 3.11 / OR-Tools',
    compatibleSystemVersions: ['SYS 2.8.x', 'SYS 2.9.x'],
    checksum: 'sha256:f921...45c8',
    releaseNote: '支持现货价格与固定分时电价混合调度。',
    publishedAt: '2026-04-23 11:06',
    publisher: '优化算法组'
  },
  {
    id: 'green-150',
    algorithmId: 'green-consumption',
    version: 'GREEN-OPT 1.5.0',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Python 3.11 / OR-Tools',
    compatibleSystemVersions: ['SYS 2.8.x', 'SYS 2.9.x'],
    checksum: 'sha256:44ab...1088',
    releaseNote: '提升光伏自发自用与储能充放电协同效果。',
    publishedAt: '2026-04-22 13:20',
    publisher: '优化算法组'
  },
  {
    id: 'safe-220',
    algorithmId: 'anti-backflow',
    version: 'ANTI-BACKFLOW 2.2.0',
    versionType: 'public',
    versionTypeLabel: '通用版',
    releaseStatus: '已发布',
    runtime: 'Node-RED / Python 3.10',
    compatibleSystemVersions: ['SYS 2.7.x', 'SYS 2.8.x', 'SYS 2.9.x'],
    checksum: 'sha256:aabc...67e2',
    releaseNote: '优化防逆流保护触发后的恢复判断。',
    publishedAt: '2026-04-20 18:22',
    publisher: '控制安全组'
  }
]

export const algorithmTrainingTasks = [
  {
    id: 'train-load-0424',
    algorithmId: 'load-forecast',
    taskName: '华东园区负荷预测增强训练',
    datasetName: '华东园区 2025-2026 负荷样本',
    trainingMode: '增量训练',
    status: '训练中',
    progress: 68,
    startedAt: '2026-04-24 09:30',
    finishedAt: '--',
    owner: '预测服务组',
    metrics: { mae: '5.8%', gain: '+3.2%', latency: '42ms' }
  },
  {
    id: 'train-eco-0422',
    algorithmId: 'economic-dispatch',
    taskName: '现货价格响应调度训练',
    datasetName: '江苏现货试点价格与储能运行样本',
    trainingMode: '全量训练',
    status: '训练成功',
    progress: 100,
    startedAt: '2026-04-22 20:00',
    finishedAt: '2026-04-23 02:18',
    owner: '优化算法组',
    metrics: { mae: '2.1%', gain: '+6.8%', latency: '118ms' }
  },
  {
    id: 'train-pv-0419',
    algorithmId: 'pv-forecast',
    taskName: '多云天气光伏预测校正',
    datasetName: '苏州/无锡光伏与气象样本',
    trainingMode: '专项训练',
    status: '训练成功',
    progress: 100,
    startedAt: '2026-04-19 08:00',
    finishedAt: '2026-04-19 14:40',
    owner: '预测服务组',
    metrics: { mae: '4.9%', gain: '+4.4%', latency: '36ms' }
  }
]

export const algorithmValidationReports = [
  {
    id: 'val-eco-310',
    taskId: 'train-eco-0422',
    algorithmId: 'economic-dispatch',
    candidateVersion: 'ECO-DISPATCH 3.1.0',
    baselineVersion: 'ECO-DISPATCH 3.0.2',
    metrics: { accuracy: '96.8%', errorRate: '2.1%', revenueLift: '+6.8%', violationCount: 0, latency: '118ms' },
    riskLevel: '低',
    conclusion: '通过验证，可作为公共版本发布并灰度下发。',
    createdAt: '2026-04-23 09:15'
  },
  {
    id: 'val-pv-162',
    taskId: 'train-pv-0419',
    algorithmId: 'pv-forecast',
    candidateVersion: 'PV-FCST 1.6.2',
    baselineVersion: 'PV-FCST 1.5.8',
    metrics: { accuracy: '95.1%', errorRate: '4.9%', revenueLift: '+4.4%', violationCount: 0, latency: '36ms' },
    riskLevel: '低',
    conclusion: '多云天气预测偏差下降，建议发布。',
    createdAt: '2026-04-19 16:12'
  }
]

export const algorithmDeploymentAudits = [
  { id: 'deploy-001', algorithmId: 'economic-dispatch', version: 'ECO-DISPATCH 3.0.2-CUSTOM-A', deviceName: '1# 储能边缘 EMS', siteName: '苏州工业园区储能站 A 区', status: '当前运行', operator: '算法工程师', time: '2026-04-23 11:20' },
  { id: 'deploy-002', algorithmId: 'pv-forecast', version: 'PV-FCST 1.6.2', deviceName: '2# 储能边缘 EMS', siteName: '苏州工业园区储能站 B 区', status: '已下发', operator: '预测服务组', time: '2026-04-20 08:30' },
  { id: 'deploy-003', algorithmId: 'anti-backflow', version: 'ANTI-BACKFLOW 2.2.0', deviceName: '园区综合能源网关', siteName: '无锡零碳园区示范站', status: '回滚完成', operator: '控制安全组', time: '2026-04-18 22:10' }
]

export const emsRunningStrategies = [
  {
    id: 'strategy-a01-demand',
    deviceId: 'monitor-a01',
    deviceName: '1# 储能边缘 EMS',
    siteName: '苏州工业园区储能站 A 区',
    algorithmId: 'demand-management',
    algorithmName: '需量管理',
    currentVersion: 'DEMAND-MGMT 2.4.1',
    versionSource: '通用版',
    strategyName: 'A区需量削减策略',
    strategySummary: '按 1800kVA 容量边界和尖峰时段负荷预测执行削减。',
    disclosureStatus: '已披露',
    lastSyncedAt: '2026-04-23 20:12',
    lastDeployedAt: '2026-04-22 23:10',
    operator: '算法平台组',
    riskLevel: '低'
  },
  {
    id: 'strategy-a01-dispatch',
    deviceId: 'monitor-a01',
    deviceName: '1# 储能边缘 EMS',
    siteName: '苏州工业园区储能站 A 区',
    algorithmId: 'economic-dispatch',
    algorithmName: '智能经济调度',
    currentVersion: 'ECO-DISPATCH 3.0.2-CUSTOM-A',
    versionSource: '定制版',
    strategyName: '现货价格响应调度',
    strategySummary: '结合项目电价、SOC区间和负荷预测生成运行计划。',
    disclosureStatus: '项目私有',
    lastSyncedAt: '2026-04-23 20:12',
    lastDeployedAt: '2026-04-12 01:10',
    operator: '优化算法组',
    riskLevel: '中'
  },
  {
    id: 'strategy-a02-pv',
    deviceId: 'monitor-a02',
    deviceName: '2# 储能边缘 EMS',
    siteName: '苏州工业园区储能站 B 区',
    algorithmId: 'pv-forecast',
    algorithmName: '光伏发电预测',
    currentVersion: 'PV-FCST 1.6.2-CUSTOM-B',
    versionSource: '定制版',
    strategyName: 'B区光伏预测修正',
    strategySummary: '按 B 区气象点位和装机容量修正光伏发电预测。',
    disclosureStatus: '待复核',
    lastSyncedAt: '2026-04-23 19:46',
    lastDeployedAt: '2026-04-20 08:30',
    operator: '预测服务组',
    riskLevel: '中'
  },
  {
    id: 'strategy-b01-backflow',
    deviceId: 'monitor-b01',
    deviceName: '园区综合能源网关',
    siteName: '无锡零碳园区示范站',
    algorithmId: 'anti-backflow',
    algorithmName: '防逆流',
    currentVersion: 'ANTI-BACKFLOW 2.2.0',
    versionSource: '通用版',
    strategyName: '并网点防逆流保护',
    strategySummary: '设备离线前使用并网点功率保护策略，等待现场网络恢复后回读。',
    disclosureStatus: '未披露',
    lastSyncedAt: '2026-04-12 08:30',
    lastDeployedAt: '2026-03-28 11:00',
    operator: '控制安全组',
    riskLevel: '高'
  }
]

const createAlgorithmSummary = (overrides = {}) => ({
  managementStatus: overrides.managementStatus ?? '已纳管',
  publicVersionCount: overrides.publicVersionCount ?? 4,
  customVersionCount: overrides.customVersionCount ?? 1,
  lastSyncedAt: overrides.lastSyncedAt ?? '2026-04-23 20:12:00',
  owner: overrides.owner ?? '算法平台组',
  note: overrides.note ?? '当前设备按项目差异化维护算法实例，通用版与定制版可并行管理。'
})

const algorithmResourceProfiles = [
  { cpuUsage: 18, memoryUsage: 34, memoryUsed: '420 MB', memoryLimit: '1.2 GB' },
  { cpuUsage: 12, memoryUsage: 26, memoryUsed: '310 MB', memoryLimit: '1.2 GB' },
  { cpuUsage: 31, memoryUsage: 48, memoryUsed: '760 MB', memoryLimit: '1.5 GB' },
  { cpuUsage: 9, memoryUsage: 18, memoryUsed: '180 MB', memoryLimit: '1 GB' },
  { cpuUsage: 24, memoryUsage: 41, memoryUsed: '640 MB', memoryLimit: '1.5 GB' },
  { cpuUsage: 16, memoryUsage: 29, memoryUsed: '360 MB', memoryLimit: '1.2 GB' }
]

const createAlgorithmInstances = (overrides = []) => [
  {
    id: 'alg-demand',
    algorithmId: 'demand-management',
    name: '需量管理',
    category: '策略控制类',
    currentVersion: 'DEMAND-MGMT 2.4.1',
    versionSource: '通用版',
    customPackageName: '--',
    packageChecksum: 'sha256:7a9c...3f21',
    runtimeStatus: '运行中',
    strategyStatus: '已披露',
    projectAdaptationStatus: '已适配',
    lastDeployedAt: '2026-04-22 23:10',
    lastValidatedAt: '2026-04-22 21:45',
    owner: '算法平台组',
    description: '按容量边界和尖峰时段负荷预测执行需量削减。',
    resourceUsage: algorithmResourceProfiles[0]
  },
  {
    id: 'alg-load',
    algorithmId: 'load-forecast',
    name: '用户负荷预测',
    category: '预测类',
    currentVersion: 'LOAD-FCST 1.8.0',
    versionSource: '通用版',
    customPackageName: '--',
    packageChecksum: 'sha256:bd45...71aa',
    runtimeStatus: '运行中',
    strategyStatus: '已披露',
    projectAdaptationStatus: '样本持续更新',
    lastDeployedAt: '2026-04-21 20:30',
    lastValidatedAt: '2026-04-21 18:40',
    owner: '预测服务组',
    description: '生成短期负荷预测曲线，供调度优化使用。',
    resourceUsage: algorithmResourceProfiles[1]
  },
  {
    id: 'alg-dispatch',
    algorithmId: 'economic-dispatch',
    name: '智能经济调度',
    category: '优化调度类',
    currentVersion: 'ECO-DISPATCH 3.0.2-CUSTOM-A',
    versionSource: '定制版',
    customPackageName: 'suzhou-a-dispatch-3.0.2.zip',
    packageChecksum: 'sha256:91cc...a130',
    runtimeStatus: '运行中',
    strategyStatus: '项目私有',
    projectAdaptationStatus: '项目定制',
    lastDeployedAt: '2026-04-12 01:10',
    lastValidatedAt: '2026-04-18 10:10',
    owner: '优化算法组',
    description: '结合项目电价、SOC约束和收益目标生成调度计划。',
    resourceUsage: algorithmResourceProfiles[2]
  },
  {
    id: 'alg-backflow',
    algorithmId: 'anti-backflow',
    name: '防逆流',
    category: '保护联锁类',
    currentVersion: 'ANTI-BACKFLOW 2.2.0',
    versionSource: '通用版',
    customPackageName: '--',
    packageChecksum: 'sha256:aabc...67e2',
    runtimeStatus: '运行中',
    strategyStatus: '已披露',
    projectAdaptationStatus: '已适配',
    lastDeployedAt: '2026-04-20 22:00',
    lastValidatedAt: '2026-04-20 19:10',
    owner: '控制安全组',
    description: '维护防逆流、需量控制和动环联锁动作。',
    resourceUsage: algorithmResourceProfiles[3]
  },
  {
    id: 'alg-green',
    algorithmId: 'green-consumption',
    name: '绿电消纳最优',
    category: '优化调度类',
    currentVersion: 'GREEN-OPT 1.5.0',
    versionSource: '通用版',
    customPackageName: '--',
    packageChecksum: 'sha256:44ab...1088',
    runtimeStatus: '运行中',
    strategyStatus: '待复核',
    projectAdaptationStatus: '已适配',
    lastDeployedAt: '2026-04-22 13:20',
    lastValidatedAt: '2026-04-22 11:35',
    owner: '优化算法组',
    description: '提高光伏自发自用比例，协调储能充放电窗口。',
    resourceUsage: algorithmResourceProfiles[4]
  },
  {
    id: 'alg-pv',
    algorithmId: 'pv-forecast',
    name: '光伏发电预测',
    category: '预测类',
    currentVersion: 'PV-FCST 1.6.2',
    versionSource: '通用版',
    customPackageName: '--',
    packageChecksum: 'sha256:90af...e712',
    runtimeStatus: '运行中',
    strategyStatus: '已披露',
    projectAdaptationStatus: '已适配',
    lastDeployedAt: '2026-04-19 16:45',
    lastValidatedAt: '2026-04-19 15:30',
    owner: '预测服务组',
    description: '结合辐照度、云量和组件历史表现预测光伏发电。',
    resourceUsage: algorithmResourceProfiles[5]
  },
  ...overrides
].map((item, index) => ({
  ...item,
  resourceUsage: item.resourceUsage ?? algorithmResourceProfiles[index % algorithmResourceProfiles.length]
}))

export const edgeMonitorSummary = {
  onlineCount: 18,
  offlineCount: 3,
  projectCount: 12,
  avgSyncDelay: '9s',
  algorithmManagedCount: 21
}

export const edgeMonitorDevices = [
  {
    id: 'monitor-a01',
    code: 'EDGE-EMS-A01',
    name: '1# 储能边缘 EMS',
    model: 'ZE-EMS-3000',
    sn: 'SN-ZE3000-A01-20260118',
    siteName: '苏州工业园区储能站 A 区',
    status: 'online',
    systemVersion: 'SYS 2.8.1',
    targetSystemVersion: 'SYS 2.9.0',
    signalStrength: '4G -67dBm',
    pointTotal: 1268,
    onlinePointCount: 1249,
    resourceUsage: {
      cpuUsage: 42,
      memoryUsage: 58,
      memoryUsed: '5.8 GB',
      memoryTotal: '10 GB',
      updatedAt: '2026-04-23 20:18:10'
    },
    lastReportedAt: '2026-04-23 20:18:12',
    lastSyncedAt: '9 秒前',
    linkStatus: '云边链路正常，数据同步稳定',
    remoteAccess: {
      path: 'https://cloud.demo/edge/a01/console',
      tokenStatus: '有效',
      lastVisitedAt: '2026-04-23 19:55:01',
      lastVisitedBy: '管理员'
    },
    algorithmSummary: createAlgorithmSummary(),
    algorithms: createAlgorithmInstances(),
    childDevices: createChildDevices([
      {
        id: 'a01-pcs-01',
        name: '1# PCS',
        code: 'PCS-A01-01',
        type: '储能变流器',
        status: 'online',
        dataUpdatedAt: '2026-04-23 20:18:08',
        pointStatus: '正常',
        pointUpdatedAt: '2026-04-23 20:18:10',
        pointCount: 186,
        protocol: 'Modbus TCP',
        alert: '无',
        points: createPoints([
          { id: 'pcs-p-01', name: '有功功率', code: 'P', value: '512.4 kW', status: '正常', updatedAt: '2026-04-23 20:18:08' },
          { id: 'pcs-q-01', name: '无功功率', code: 'Q', value: '24.1 kvar', status: '正常', updatedAt: '2026-04-23 20:18:08' },
          { id: 'pcs-soc-01', name: 'SOC', code: 'SOC', value: '68.2 %', status: '正常', updatedAt: '2026-04-23 20:18:07' },
          { id: 'pcs-mode-01', name: '运行模式', code: 'MODE', value: '并网充放电', status: '正常', updatedAt: '2026-04-23 20:18:06' }
        ])
      },
      {
        id: 'a01-bms-01',
        name: '1# BMS',
        code: 'BMS-A01-01',
        type: '储能 BMS',
        status: 'online',
        dataUpdatedAt: '2026-04-23 20:18:06',
        pointStatus: '正常',
        pointUpdatedAt: '2026-04-23 20:18:09',
        pointCount: 428,
        protocol: 'CAN / TCP',
        alert: '无',
        points: createPoints([
          { id: 'bms-v-01', name: '总电压', code: 'V_TOTAL', value: '742.5 V', status: '正常', updatedAt: '2026-04-23 20:18:06' },
          { id: 'bms-i-01', name: '总电流', code: 'I_TOTAL', value: '-108.3 A', status: '正常', updatedAt: '2026-04-23 20:18:06' },
          { id: 'bms-temp-01', name: '最高温度', code: 'TEMP_MAX', value: '31.4 C', status: '正常', updatedAt: '2026-04-23 20:18:05' },
          { id: 'bms-alarm-01', name: '故障状态', code: 'ALARM', value: '无告警', status: '正常', updatedAt: '2026-04-23 20:18:05' }
        ])
      },
      {
        id: 'a01-meter-01',
        name: '并网点电表',
        code: 'MTR-A01-01',
        type: '多功能电表',
        status: 'offline',
        dataUpdatedAt: '2026-04-23 19:56:12',
        pointStatus: '异常',
        pointUpdatedAt: '2026-04-23 19:56:12',
        pointCount: 64,
        protocol: 'Modbus RTU',
        alert: '通信中断',
        points: createPoints([
          { id: 'meter-u-01', name: 'A相电压', code: 'UA', value: '--', status: '异常', updatedAt: '2026-04-23 19:56:12' },
          { id: 'meter-i-01', name: 'A相电流', code: 'IA', value: '--', status: '异常', updatedAt: '2026-04-23 19:56:12' },
          { id: 'meter-p-01', name: '总有功功率', code: 'P_TOTAL', value: '--', status: '异常', updatedAt: '2026-04-23 19:56:12' }
        ])
      }
    ]),
    eventLogs: [
      { time: '2026-04-23 20:18:12', type: 'sync', title: '云边同步正常', detail: '同步延迟维持在 9 秒内。' },
      { time: '2026-04-22 23:10:00', type: 'system', title: '系统版本包已缓存', detail: '已缓存 SYS 2.9.0，待项目窗口确认。' },
      { time: '2026-04-20 16:35:00', type: 'algorithm', title: '算法基线发现新版本', detail: '云端基线可升级至 2026.05。' },
      { time: '2026-04-18 09:30:00', type: 'strategy', title: '防逆功率保护参数复核', detail: '并网点限制参数与现场一致。' }
    ],
    versionHistory: [
      { time: '2026-04-20 16:30', type: '算法基线', version: 'ALG-BASE 2026.04', note: '同步策略控制、预测能力和联动规则基线。' },
      { time: '2026-04-18 02:15', type: '系统版本', version: 'SYS 2.8.1', note: '升级完成并通过健康检查。' }
    ]
  },
  {
    id: 'monitor-a02',
    code: 'EDGE-EMS-A02',
    name: '2# 储能边缘 EMS',
    model: 'ZE-EMS-3000',
    sn: 'SN-ZE3000-A02-20251226',
    siteName: '苏州工业园区储能站 B 区',
    status: 'online',
    systemVersion: 'SYS 2.8.0',
    targetSystemVersion: 'SYS 2.8.0',
    signalStrength: '4G -83dBm',
    pointTotal: 1132,
    onlinePointCount: 1084,
    resourceUsage: {
      cpuUsage: 67,
      memoryUsage: 72,
      memoryUsed: '7.2 GB',
      memoryTotal: '10 GB',
      updatedAt: '2026-04-23 20:17:45'
    },
    lastReportedAt: '2026-04-23 20:17:48',
    lastSyncedAt: '31 秒前',
    linkStatus: '在线但同步延迟偏高，建议检查蜂窝信号',
    remoteAccess: {
      path: 'https://cloud.demo/edge/a02/console',
      tokenStatus: '即将到期',
      lastVisitedAt: '2026-04-23 18:12:43',
      lastVisitedBy: '运维值班'
    },
    algorithmSummary: createAlgorithmSummary({
      managementStatus: '有定制',
      publicVersionCount: 3,
      customVersionCount: 2,
      lastSyncedAt: '2026-04-23 19:46:00',
      note: 'B 区站点存在多项项目定制，通用版下发前需要确认现场参数和算法包兼容性。'
    }),
    algorithms: createAlgorithmInstances([
      {
        id: 'alg-pv-custom',
        algorithmId: 'pv-forecast',
        name: '光伏发电预测',
        category: '预测类',
        currentVersion: 'PV-FCST 1.6.2-CUSTOM-B',
        versionSource: '定制版',
        customPackageName: 'suzhou-b-pv-forecast-1.6.2.zip',
        packageChecksum: 'sha256:50bc...8721',
        runtimeStatus: '运行中',
        strategyStatus: '待复核',
        projectAdaptationStatus: '项目定制',
        lastDeployedAt: '2026-04-20 08:30',
        lastValidatedAt: '2026-04-19 22:10',
        owner: '预测服务组',
        description: '针对 B 区光伏装机和天气站点位做定制修正。'
      }
    ]),
    childDevices: createChildDevices([
      {
        id: 'a02-pcs-01',
        name: '2# PCS',
        code: 'PCS-A02-01',
        type: '储能变流器',
        status: 'online',
        dataUpdatedAt: '2026-04-23 20:17:40',
        pointStatus: '正常',
        pointUpdatedAt: '2026-04-23 20:17:44',
        pointCount: 182,
        protocol: 'Modbus TCP',
        alert: '无',
        points: createPoints([
          { id: 'a02-pcs-p', name: '有功功率', code: 'P', value: '468.1 kW', status: '正常', updatedAt: '2026-04-23 20:17:40' },
          { id: 'a02-pcs-q', name: '无功功率', code: 'Q', value: '18.6 kvar', status: '正常', updatedAt: '2026-04-23 20:17:39' },
          { id: 'a02-pcs-soc', name: 'SOC', code: 'SOC', value: '61.9 %', status: '正常', updatedAt: '2026-04-23 20:17:38' }
        ])
      },
      {
        id: 'a02-bms-01',
        name: '2# BMS',
        code: 'BMS-A02-01',
        type: '储能 BMS',
        status: 'online',
        dataUpdatedAt: '2026-04-23 20:17:41',
        pointStatus: '正常',
        pointUpdatedAt: '2026-04-23 20:17:45',
        pointCount: 416,
        protocol: 'CAN / TCP',
        alert: '无',
        points: createPoints([
          { id: 'a02-bms-v', name: '总电压', code: 'V_TOTAL', value: '738.4 V', status: '正常', updatedAt: '2026-04-23 20:17:41' },
          { id: 'a02-bms-i', name: '总电流', code: 'I_TOTAL', value: '-96.2 A', status: '正常', updatedAt: '2026-04-23 20:17:40' },
          { id: 'a02-bms-temp', name: '最高温度', code: 'TEMP_MAX', value: '33.1 C', status: '告警', updatedAt: '2026-04-23 20:17:40' }
        ])
      },
      {
        id: 'a02-meter-01',
        name: 'B 区并网表',
        code: 'MTR-A02-01',
        type: '多功能电表',
        status: 'online',
        dataUpdatedAt: '2026-04-23 20:16:58',
        pointStatus: '告警',
        pointUpdatedAt: '2026-04-23 20:16:58',
        pointCount: 64,
        protocol: 'Modbus RTU',
        alert: '测点更新时间滞后',
        points: createPoints([
          { id: 'a02-meter-u', name: 'A相电压', code: 'UA', value: '398.2 V', status: '正常', updatedAt: '2026-04-23 20:16:58' },
          { id: 'a02-meter-p', name: '总有功功率', code: 'P_TOTAL', value: '912.8 kW', status: '告警', updatedAt: '2026-04-23 20:16:58' },
          { id: 'a02-meter-f', name: '频率', code: 'F', value: '49.98 Hz', status: '正常', updatedAt: '2026-04-23 20:16:57' }
        ])
      },
      {
        id: 'a02-weather-01',
        name: '气象站',
        code: 'WTH-A02-01',
        type: '自动气象站',
        status: 'offline',
        dataUpdatedAt: '2026-04-23 18:32:10',
        pointStatus: '异常',
        pointUpdatedAt: '2026-04-23 18:32:10',
        pointCount: 42,
        protocol: 'RS485',
        alert: '设备离线',
        points: createPoints([
          { id: 'a02-weather-rad', name: '辐照度', code: 'RAD', value: '--', status: '异常', updatedAt: '2026-04-23 18:32:10' },
          { id: 'a02-weather-temp', name: '环境温度', code: 'TEMP', value: '--', status: '异常', updatedAt: '2026-04-23 18:32:10' }
        ])
      }
    ]),
    eventLogs: [
      { time: '2026-04-23 20:17:48', type: 'alarm', title: '同步延迟升高', detail: '最近 10 分钟平均同步延迟超过 30 秒。' },
      { time: '2026-04-20 16:35:00', type: 'algorithm', title: '算法管理项待复核', detail: '当前项目存在参数调整待确认。' },
      { time: '2026-04-18 11:08:00', type: 'remote', title: '远程巡检完成', detail: '运维值班完成蜂窝信号检查。' }
    ],
    versionHistory: [
      { time: '2026-04-20 16:30', type: '算法基线', version: 'ALG-BASE 2026.04', note: '待下发，需确认 B 区项目定制参数。' },
      { time: '2026-03-12 01:10', type: '系统版本', version: 'SYS 2.8.0', note: '夜间窗口升级完成。' }
    ]
  },
  {
    id: 'monitor-b01',
    code: 'EDGE-EMS-B01',
    name: '园区综合能源网关',
    model: 'ZE-EDGE-2200',
    sn: 'SN-ZE2200-B01-20260302',
    siteName: '无锡零碳园区示范站',
    status: 'offline',
    systemVersion: 'SYS 1.9.1',
    targetSystemVersion: 'SYS 1.9.1',
    signalStrength: '离线',
    pointTotal: 864,
    onlinePointCount: 0,
    resourceUsage: {
      cpuUsage: 0,
      memoryUsage: 0,
      memoryUsed: '--',
      memoryTotal: '8 GB',
      updatedAt: '设备离线'
    },
    lastReportedAt: '2026-04-23 15:11:09',
    lastSyncedAt: '5 小时前',
    linkStatus: '设备离线，等待现场网络恢复',
    remoteAccess: {
      path: 'https://cloud.demo/edge/b01/console',
      tokenStatus: '不可用',
      lastVisitedAt: '2026-04-22 13:21:55',
      lastVisitedBy: '管理员'
    },
    algorithmSummary: createAlgorithmSummary({
      managementStatus: '未接管',
      publicVersionCount: 2,
      customVersionCount: 0,
      lastSyncedAt: '--',
      note: '设备离线，仅保留预配置算法实例，现场联网后再同步版本和项目参数。'
    }),
    algorithms: createAlgorithmInstances([
      {
        id: 'alg-b01-preload',
        algorithmId: 'demand-management',
        name: '需量管理',
        category: '策略控制类',
        currentVersion: 'DEMAND-MGMT 2.3.3',
        versionSource: '通用版',
        customPackageName: '--',
        packageChecksum: 'sha256:12de...91b0',
        runtimeStatus: '停用',
        strategyStatus: '未披露',
        projectAdaptationStatus: '待接管',
        lastDeployedAt: '2026-03-28 11:00',
        lastValidatedAt: '--',
        owner: '算法平台组',
        description: '库存预置策略算法，等待项目接入后同步。'
      }
    ]),
    childDevices: createChildDevices([
      {
        id: 'b01-gateway-01',
        name: '边缘采集网关',
        code: 'GW-B01-01',
        type: '数据采集网关',
        status: 'offline',
        dataUpdatedAt: '2026-04-23 15:11:09',
        pointStatus: '异常',
        pointUpdatedAt: '2026-04-23 15:11:09',
        pointCount: 132,
        protocol: 'MQTT',
        alert: '离线未恢复',
        points: createPoints([
          { id: 'b01-gw-heart', name: '心跳状态', code: 'HEARTBEAT', value: '离线', status: '异常', updatedAt: '2026-04-23 15:11:09' },
          { id: 'b01-gw-topic', name: '主题订阅数', code: 'TOPIC_COUNT', value: '12', status: '异常', updatedAt: '2026-04-23 15:11:09' }
        ])
      },
      {
        id: 'b01-meter-01',
        name: '总表电表',
        code: 'MTR-B01-01',
        type: '多功能电表',
        status: 'offline',
        dataUpdatedAt: '2026-04-23 14:58:23',
        pointStatus: '异常',
        pointUpdatedAt: '2026-04-23 14:58:23',
        pointCount: 68,
        protocol: 'Modbus RTU',
        alert: '测点数据中断',
        points: createPoints([
          { id: 'b01-meter-u', name: 'A相电压', code: 'UA', value: '--', status: '异常', updatedAt: '2026-04-23 14:58:23' },
          { id: 'b01-meter-p', name: '总有功功率', code: 'P_TOTAL', value: '--', status: '异常', updatedAt: '2026-04-23 14:58:23' }
        ])
      }
    ]),
    eventLogs: [
      { time: '2026-04-23 15:11:09', type: 'offline', title: '设备离线', detail: '最后一次心跳上报后未再收到数据。' },
      { time: '2026-04-22 13:21:55', type: 'remote', title: '远程访问结束', detail: '管理员完成交付前检查。' },
      { time: '2026-04-12 08:30:00', type: 'inventory', title: '库存设备预配置完成', detail: '等待现场出库。' }
    ],
    versionHistory: [
      { time: '2026-03-28 11:00', type: '系统版本', version: 'SYS 1.9.1', note: '库存设备预置版本。' },
      { time: '2026-03-28 11:00', type: '算法基线', version: 'ALG-BASE 2026.03', note: '库存预配置基线，尚未接管现场策略。' }
    ]
  }
]

export const businessTopNavItems = [
  { key: 'distribution-ops', label: '配电运维', active: true },
  { key: 'integrated-energy', label: '综合能源', active: false },
  { key: 'microgrid', label: '微电网', active: false },
  { key: 'digital-pv', label: '数字光伏', active: false },
  { key: 'report-center', label: '报表中心', active: false },
  { key: 'operation-center', label: '运维中心', active: false },
  { key: 'digital-storage', label: '数字储能', active: false },
  { key: 'charger', label: '充电桩', active: false },
  { key: 'air-control', label: '空调智控', active: false },
  { key: 'carbon', label: '双碳管理', active: false },
  { key: 'tenant-electricity', label: '租户用电', active: false },
  { key: 'iot-center', label: '物联中心', active: false },
  { key: 'system-admin', label: '系统管理', active: false },
  { key: 'big-screen', label: '智慧大屏', active: false }
]

export const businessSideMenuItems = [
  { key: 'dashboard', label: '数据看板', icon: '▣' },
  { key: 'realtime-monitor', label: '实时监测', icon: '◔' },
  { key: 'energy-analysis', label: '用电量分析', icon: '◕' },
  { key: 'energy-data', label: '用电数据', icon: '◫' },
  { key: 'production-energy', label: '生产用电', icon: '⇄' },
  { key: 'energy-map', label: '能源图', icon: '⌘' },
  { key: 'loss-analysis', label: '损耗分析', icon: '≈' },
  { key: 'wiring', label: '电力接线图', icon: '⎇' },
  { key: 'business-config', label: '业务配置', icon: '⚙' }
]

export const businessMicrogridMenuItems = [
  { key: 'microgrid-overview', label: '微电网总览', icon: '▣' },
  { key: 'microgrid-sites', label: '站点管理', icon: '◫' },
  { key: 'microgrid-sync', label: '云边同步', icon: '⇄' },
  { key: 'microgrid-strategy', label: '策略中心', icon: '◌' },
  { key: 'microgrid-tariff', label: '电价中心', icon: '¤' },
  { key: 'microgrid-optimize', label: '调度优化', icon: '⌁' },
  { key: 'microgrid-alerts', label: '告警事件', icon: '⚑' },
  { key: 'microgrid-report', label: '运行报表', icon: '◍' }
]

export const businessDashboardSummary = [
  { key: 'room', title: '配电房', value: '2', unit: '个', tone: 'blue', icon: '⬢' },
  { key: 'transformer', title: '变压器', value: '1', unit: '个', tone: 'blue', icon: '⬡' },
  { key: 'capacity', title: '运行容量', value: '1800', unit: 'kVA', tone: 'blue', icon: '◈' }
]

export const businessCollectionStatus = {
  total: 51,
  breakdown: [
    { key: 'gateway', label: '采集网关', count: 11, online: 8, offline: 3, rate: 72.73, tone: 'blue' },
    { key: 'monitor', label: '变压器温控器', count: 0, online: 0, offline: 0, rate: 0, tone: 'green' },
    { key: 'meter', label: '电表', count: 29, online: 20, offline: 9, rate: 68.97, tone: 'amber' }
  ]
}

export const businessPowerFactor = {
  monthlyFactor: '0.86',
  level: '低效',
  activeEnergy: '41.76',
  reactiveEnergy: '25128.00'
}

export const businessGridLoadTrend = {
  gaugeValue: '148.80',
  gaugeMax: '1800',
  updatedAt: '2026-04-24 16:47:01',
  dateLabel: '2026-04-24',
  currentLabel: '当日市电功率',
  previousLabel: '昨日市电功率',
  points: [
    { time: '00:00', current: 48, previous: 43.2 },
    { time: '02:00', current: 46, previous: 44.4 },
    { time: '04:00', current: 47, previous: 42.8 },
    { time: '06:00', current: 50, previous: 54.1 },
    { time: '08:00', current: 210, previous: 188.6 },
    { time: '10:00', current: 85, previous: 260.3 },
    { time: '12:00', current: -451.2, previous: -33.6 },
    { time: '14:00', current: -70.6, previous: 242.8 },
    { time: '16:00', current: 176.2, previous: 182.4 },
    { time: '18:00', current: 315.6, previous: 324.2 },
    { time: '20:00', current: 208.8, previous: 379.2 },
    { time: '22:00', current: 62.3, previous: 58.7 }
  ]
}

export const businessConsumptionStructure = {
  dateLabel: '2026-04',
  legend: ['光伏自纳', '市电用电'],
  bars: [
    { label: '01日', pv: 5.8, grid: 7.1 },
    { label: '02日', pv: 6.1, grid: 6.6 },
    { label: '03日', pv: 4.2, grid: 4.5 },
    { label: '04日', pv: 6.4, grid: 7.3 },
    { label: '08日', pv: 4.0, grid: 5.8 },
    { label: '09日', pv: 5.7, grid: 7.5 },
    { label: '10日', pv: 5.6, grid: 7.1 },
    { label: '12日', pv: 2.4, grid: 5.1 },
    { label: '14日', pv: 1.8, grid: 4.1 },
    { label: '18日', pv: 4.8, grid: 7.4 },
    { label: '19日', pv: 8.1, grid: 9.2 },
    { label: '20日', pv: 7.2, grid: 8.3 },
    { label: '24日', pv: 2.2, grid: 5.8 }
  ]
}

export const businessLossAnalysis = {
  dateLabel: '2026年',
  months: [
    { label: '01月', output: 58.0, input: 126.5, rate: 52.1 },
    { label: '03月', output: 102.4, input: 195.1, rate: 48.3 },
    { label: '04月', output: 71.6, input: 128.7, rate: 49.1 }
  ]
}

export const businessAlarmSummary = {
  recent7Days: 18,
  currentMonth: 49,
  lastMonth: 37,
  topLevel: '中',
  ringValue: 63
}

export const businessRealtimeAlarms = [
  {
    id: 'alarm-001',
    level: '中',
    target: '1# 配电房 / 电表',
    event: '电表通信延迟超过 120 秒',
    occurredAt: '2026-04-24 16:33:18',
    action: '查看详情'
  },
  {
    id: 'alarm-002',
    level: '低',
    target: '采集网关 GW-01',
    event: '在线率低于昨日同期',
    occurredAt: '2026-04-24 14:12:55',
    action: '查看详情'
  },
  {
    id: 'alarm-003',
    level: '高',
    target: '功率因数监测',
    event: '本月功率因数持续低于控制阈值',
    occurredAt: '2026-04-24 10:05:12',
    action: '查看详情'
  }
]

export const microgridOverviewSummary = [
  { key: 'sites', title: '站点总数', value: '12', hint: '已接入 12 个微电网站点', tone: 'blue' },
  { key: 'online', title: '在线 EMS 数', value: '10', hint: '2 个站点需人工确认链路', tone: 'green' },
  { key: 'sync-risk', title: '同步异常站点', value: '3', hint: '存在版本漂移或同步失败', tone: 'amber' },
  { key: 'cloud-assist', title: '云端辅助模式站点', value: '6', hint: '启用预测或优化辅助', tone: 'blue' },
  { key: 'dispatch', title: '今日调度任务数', value: '27', hint: '含策略下发与优化任务', tone: 'green' },
  { key: 'alarm-sites', title: '告警站点数', value: '4', hint: '同步、保护与运行告警', tone: 'red' }
]

export const microgridSyncItems = [
  {
    id: 'sync-mode',
    objectName: '运行模式配置',
    scope: '全部站点 / 华东园区组',
    cloudVersion: 'MODE-2026.04.26',
    edgeVersion: 'MODE-2026.04.21',
    syncStatus: '待下发',
    direction: '云端待下发',
    lastSyncedAt: '2026-04-27 08:15:20',
    operator: '管理员',
    diffSummary: '2 个站点仍处于本地自治，未同步云端辅助建议模式。',
    riskHint: '切换控制模式前应确认站点具备云端辅助运行条件。'
  },
  {
    id: 'sync-l1',
    objectName: 'L1 硬性约束',
    scope: '苏州园区微电网一期',
    cloudVersion: 'SAFE-2026.04.25',
    edgeVersion: 'SAFE-2026.04.25',
    syncStatus: '已同步',
    direction: '边缘已确认',
    lastSyncedAt: '2026-04-27 07:42:10',
    operator: '苏州交付一组',
    diffSummary: '防逆流和需量控制基线与边缘一致。',
    riskHint: '当前无同步风险。'
  },
  {
    id: 'sync-env',
    objectName: '动环点位命名',
    scope: '南京智慧园区示范站',
    cloudVersion: 'ENV-NAMING-2026.04.18',
    edgeVersion: 'ENV-NAMING-2026.04.20',
    syncStatus: '边缘已变更',
    direction: '边缘回传待审核',
    lastSyncedAt: '2026-04-27 09:12:44',
    operator: '南京交付组',
    diffSummary: '边缘新增 4 个 DI 点位业务命名，云端基线尚未吸收。',
    riskHint: '若直接下发云端版本，可能覆盖现场命名调整。'
  },
  {
    id: 'sync-strategy',
    objectName: '动环策略',
    scope: '无锡零碳园区示范站',
    cloudVersion: 'ENV-RULE-2026.04.23',
    edgeVersion: 'ENV-RULE-2026.04.19',
    syncStatus: '同步失败',
    direction: '云端下发失败',
    lastSyncedAt: '2026-04-27 06:51:33',
    operator: '管理员',
    diffSummary: '1 条消防联锁策略下发失败，边缘未确认执行。',
    riskHint: '需检查边缘联锁配置空间和规则合法性。'
  },
  {
    id: 'sync-l3',
    objectName: 'L3 调度模板',
    scope: '全部站点 / 储能站点',
    cloudVersion: 'L3-TPL-2026.04.27',
    edgeVersion: 'L3-TPL-2026.04.22',
    syncStatus: '冲突待处理',
    direction: '双向版本冲突',
    lastSyncedAt: '2026-04-27 09:30:08',
    operator: '算法工程师',
    diffSummary: '云端模板库与现场月度覆盖均发生修改，当前存在冲突。',
    riskHint: '应先对比日期分配差异，再决定保留云端或边缘版本。'
  },
  {
    id: 'sync-fixed-tariff',
    objectName: '固定分时电价',
    scope: '苏州工业园区储能站 A/B 区',
    cloudVersion: 'TOU-2026-SUMMER',
    edgeVersion: 'TOU-2026-SUMMER',
    syncStatus: '已同步',
    direction: '云端已发布',
    lastSyncedAt: '2026-04-27 00:10:00',
    operator: '管理员',
    diffSummary: '夏季固定分时电价已同步到目标站点。',
    riskHint: '当前无同步风险。'
  },
  {
    id: 'sync-dynamic-tariff',
    objectName: '动态市场化电价',
    scope: '华东区域 / 现货试点站点',
    cloudVersion: 'SPOT-2026-04-27',
    edgeVersion: 'SPOT-2026-04-26',
    syncStatus: '待下发',
    direction: '云端待下发',
    lastSyncedAt: '2026-04-27 10:05:18',
    operator: '市场运营',
    diffSummary: '今日 96 点日前价格已生成，但 3 个站点尚未获取最新曲线。',
    riskHint: '未同步站点将继续沿用昨日价格参考。'
  },
  {
    id: 'sync-prediction',
    objectName: '预测结果',
    scope: '全部启用云端辅助模式站点',
    cloudVersion: 'PRED-2026.04.27-AM',
    edgeVersion: 'PRED-2026.04.27-AM',
    syncStatus: '已同步',
    direction: '云端已融合',
    lastSyncedAt: '2026-04-27 09:45:00',
    operator: '预测服务',
    diffSummary: '负载、光伏、辐照度与电价预测结果均已推送成功。',
    riskHint: '当前无同步风险。'
  }
]

export const microgridAuditLogs = [
  { id: 'audit-001', time: '2026-04-27 10:05:18', type: 'publish', title: '动态电价发布', detail: '市场运营发布 2026-04-27 96 点动态市场化电价。' },
  { id: 'audit-002', time: '2026-04-27 09:45:00', type: 'prediction', title: '云端预测同步完成', detail: '负载、光伏、辐照度与电价预测结果已同步到 6 个站点。' },
  { id: 'audit-003', time: '2026-04-27 09:30:08', type: 'conflict', title: 'L3 模板冲突待处理', detail: '云端模板与边缘日期覆盖同时修改，进入冲突待处理状态。' },
  { id: 'audit-004', time: '2026-04-27 06:51:33', type: 'error', title: '动环策略下发失败', detail: '无锡零碳园区示范站未成功应用最新消防联锁规则。' }
]

export const microgridSites = [
  {
    id: 'mg-site-sz-a',
    siteName: '苏州工业园区储能站 A 区',
    emsName: '1# 储能边缘 EMS',
    edgeDeviceCode: 'EDGE-EMS-A01',
    projectName: '苏州园区微电网一期',
    controlMode: '云端辅助',
    onlineStatus: '在线',
    systemVersion: 'SYS 2.8.1',
    strategyVersion: 'L3-TPL-2026.04.27',
    tariffVersion: 'SPOT-2026-04-27',
    syncStatus: '待下发',
    lastSyncedAt: '2026-04-27 10:05:18',
    todayRevenue: '12,860',
    todayAlarmCount: 2,
    helperModeEnabled: true,
    runtime: {
      currentPower: '486 kW',
      soc: '63%',
      chargeDischargeEnergy: '6.8 MWh',
      pvPower: '412 kW',
      loadPower: '905 kW',
      alarmCount: 2
    },
    edgeEndpoint: '10.10.2.18 / EMS-A01',
    lastCommunicationAt: '2026-04-27 10:18:42',
    mirrors: {
      mode: {
        title: '运行模式 L2',
        summary: '当前为云端辅助模式，允许边缘在本地自治基础上融合云端预测结果。',
        cloudVersion: 'MODE-2026.04.26',
        edgeVersion: 'MODE-2026.04.21',
        syncStatus: '待下发',
        lastSyncedAt: '2026-04-27 08:15:20',
        operator: '管理员'
      },
      constraints: {
        title: '硬性约束 L1',
        summary: '防逆流保护启用，需量控制运行中，阈值与云端基线一致。',
        cloudVersion: 'SAFE-2026.04.25',
        edgeVersion: 'SAFE-2026.04.25',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-27 07:42:10',
        operator: '苏州交付一组'
      },
      envStrategy: {
        title: '动环联锁',
        summary: '已启用 8 条联锁策略，最近 24h 触发 1 次一般告警。',
        cloudVersion: 'ENV-RULE-2026.04.23',
        edgeVersion: 'ENV-RULE-2026.04.23',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-26 22:18:09',
        operator: '运维工程师'
      },
      dispatch: {
        title: '智能调度 L3',
        summary: '当前启用常规削峰填谷模板，云端辅助优化已生成今日建议。',
        cloudVersion: 'L3-TPL-2026.04.27',
        edgeVersion: 'L3-TPL-2026.04.22',
        syncStatus: '待下发',
        lastSyncedAt: '2026-04-27 09:30:08',
        operator: '算法工程师'
      },
      tariff: {
        title: '电价与版本',
        summary: '当前采用动态市场化电价，今日 96 点价格曲线已生成待同步。',
        cloudVersion: 'SPOT-2026-04-27',
        edgeVersion: 'SPOT-2026-04-26',
        syncStatus: '待下发',
        lastSyncedAt: '2026-04-27 10:05:18',
        operator: '市场运营',
        mode: '动态市场化分时电价',
        updatedAt: '2026-04-27 10:05:18'
      },
      prediction: {
        title: '调度与预测',
        summary: '负载预测、光伏预测、辐照度预测均已就绪，预计今日可提升收益 6.2%。',
        cloudVersion: 'PRED-2026.04.27-AM',
        edgeVersion: 'PRED-2026.04.27-AM',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-27 09:45:00',
        operator: '预测服务',
        source: '云端预测服务',
        task: '今日削峰填谷建议任务',
        expectedRevenue: '+6.2%'
      }
    },
    auditTrail: [
      { time: '2026-04-27 10:05:18', type: 'publish', title: '动态电价发布', detail: '今日 96 点动态市场化电价已生成，待边缘确认同步。' },
      { time: '2026-04-27 09:30:08', type: 'sync', title: 'L3 模板待下发', detail: '云端已生成新的月度策略分配建议。' },
      { time: '2026-04-27 08:15:20', type: 'mode', title: '建议切换为云端辅助', detail: '保持边缘执行优先，同时融合云端预测。' }
    ]
  },
  {
    id: 'mg-site-sz-b',
    siteName: '苏州工业园区储能站 B 区',
    emsName: '2# 储能边缘 EMS',
    edgeDeviceCode: 'EDGE-EMS-A02',
    projectName: '苏州园区微电网一期',
    controlMode: '本地自治',
    onlineStatus: '在线',
    systemVersion: 'SYS 2.8.0',
    strategyVersion: 'L3-TPL-2026.04.22',
    tariffVersion: 'TOU-2026-SUMMER',
    syncStatus: '冲突待处理',
    lastSyncedAt: '2026-04-27 09:30:08',
    todayRevenue: '9,420',
    todayAlarmCount: 1,
    helperModeEnabled: false,
    runtime: {
      currentPower: '352 kW',
      soc: '58%',
      chargeDischargeEnergy: '5.2 MWh',
      pvPower: '366 kW',
      loadPower: '812 kW',
      alarmCount: 1
    },
    edgeEndpoint: '10.10.2.19 / EMS-A02',
    lastCommunicationAt: '2026-04-27 10:18:18',
    mirrors: {
      mode: {
        title: '运行模式 L2',
        summary: '当前保持本地自治，拒绝未确认的云端模式切换建议。',
        cloudVersion: 'MODE-2026.04.26',
        edgeVersion: 'MODE-2026.04.18',
        syncStatus: '边缘已变更',
        lastSyncedAt: '2026-04-27 08:28:44',
        operator: '苏州交付二组'
      },
      constraints: {
        title: '硬性约束 L1',
        summary: '需量控制已启用，现场调整了目标值但尚未回传云端。',
        cloudVersion: 'SAFE-2026.04.25',
        edgeVersion: 'SAFE-2026.04.26',
        syncStatus: '边缘已变更',
        lastSyncedAt: '2026-04-27 08:52:11',
        operator: '苏州交付二组'
      },
      envStrategy: {
        title: '动环联锁',
        summary: '已启用 6 条联锁策略，最近 24h 无触发。',
        cloudVersion: 'ENV-RULE-2026.04.23',
        edgeVersion: 'ENV-RULE-2026.04.23',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-26 20:12:22',
        operator: '运维工程师'
      },
      dispatch: {
        title: '智能调度 L3',
        summary: '边缘侧修改了 4 月 29 日日期覆盖模板，云端尚未吸收该变更。',
        cloudVersion: 'L3-TPL-2026.04.27',
        edgeVersion: 'L3-TPL-2026.04.27-LOCAL',
        syncStatus: '冲突待处理',
        lastSyncedAt: '2026-04-27 09:30:08',
        operator: '算法工程师'
      },
      tariff: {
        title: '电价与版本',
        summary: '当前采用固定分时电价，夏季模板已同步。',
        cloudVersion: 'TOU-2026-SUMMER',
        edgeVersion: 'TOU-2026-SUMMER',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-27 00:10:00',
        operator: '管理员',
        mode: '固定分时电价',
        updatedAt: '2026-04-27 00:10:00'
      },
      prediction: {
        title: '调度与预测',
        summary: '当前未启用云端辅助优化，仅保留本地调度能力。',
        cloudVersion: 'PRED-2026.04.26',
        edgeVersion: 'PRED-2026.04.20',
        syncStatus: '待下发',
        lastSyncedAt: '2026-04-27 09:18:00',
        operator: '预测服务',
        source: '本地策略执行',
        task: '未启用云端辅助',
        expectedRevenue: '--'
      }
    },
    auditTrail: [
      { time: '2026-04-27 09:30:08', type: 'conflict', title: 'L3 模板冲突', detail: '云端与边缘均修改了日期覆盖模板。' },
      { time: '2026-04-27 08:52:11', type: 'sync', title: '需量控制参数回读待审核', detail: '边缘已调整目标值，云端未标记为新基线。' },
      { time: '2026-04-26 20:12:22', type: 'publish', title: '动环联锁同步完成', detail: '消防联锁策略与云端基线一致。' }
    ]
  },
  {
    id: 'mg-site-wx',
    siteName: '无锡零碳园区示范站',
    emsName: '园区综合能源网关',
    edgeDeviceCode: 'EDGE-EMS-B01',
    projectName: '无锡零碳园区示范站',
    controlMode: '云端辅助',
    onlineStatus: '离线',
    systemVersion: 'SYS 1.9.1',
    strategyVersion: 'L3-TPL-2026.04.19',
    tariffVersion: 'SPOT-2026-04-26',
    syncStatus: '同步失败',
    lastSyncedAt: '2026-04-27 06:51:33',
    todayRevenue: '0',
    todayAlarmCount: 4,
    helperModeEnabled: true,
    runtime: {
      currentPower: '--',
      soc: '--',
      chargeDischargeEnergy: '--',
      pvPower: '--',
      loadPower: '--',
      alarmCount: 4
    },
    edgeEndpoint: '10.10.8.11 / EMS-B01',
    lastCommunicationAt: '2026-04-27 05:58:10',
    mirrors: {
      mode: {
        title: '运行模式 L2',
        summary: '站点设为云端辅助，但当前边缘离线，建议模式无法校验。',
        cloudVersion: 'MODE-2026.04.26',
        edgeVersion: 'MODE-2026.04.26',
        syncStatus: '同步失败',
        lastSyncedAt: '2026-04-27 06:51:33',
        operator: '管理员'
      },
      constraints: {
        title: '硬性约束 L1',
        summary: '现场保护参数沿用库存预配置，需待联网后复核。',
        cloudVersion: 'SAFE-2026.04.20',
        edgeVersion: 'SAFE-2026.04.20',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-22 16:18:04',
        operator: '无锡交付组'
      },
      envStrategy: {
        title: '动环联锁',
        summary: '消防联锁策略下发失败，边缘未确认保存。',
        cloudVersion: 'ENV-RULE-2026.04.23',
        edgeVersion: 'ENV-RULE-2026.04.19',
        syncStatus: '同步失败',
        lastSyncedAt: '2026-04-27 06:51:33',
        operator: '管理员'
      },
      dispatch: {
        title: '智能调度 L3',
        summary: '仅保留边缘库存预配置模板，未进入稳定运行阶段。',
        cloudVersion: 'L3-TPL-2026.04.19',
        edgeVersion: 'L3-TPL-2026.04.19',
        syncStatus: '已同步',
        lastSyncedAt: '2026-04-22 13:21:55',
        operator: '无锡交付组'
      },
      tariff: {
        title: '电价与版本',
        summary: '仍沿用昨日动态电价，今日价格曲线未下发成功。',
        cloudVersion: 'SPOT-2026-04-27',
        edgeVersion: 'SPOT-2026-04-26',
        syncStatus: '同步失败',
        lastSyncedAt: '2026-04-27 06:51:33',
        operator: '市场运营',
        mode: '动态市场化分时电价',
        updatedAt: '2026-04-27 06:51:33'
      },
      prediction: {
        title: '调度与预测',
        summary: '预测服务已生成，但边缘离线导致结果未能融合。',
        cloudVersion: 'PRED-2026.04.27-AM',
        edgeVersion: 'PRED-2026.04.26-PM',
        syncStatus: '同步失败',
        lastSyncedAt: '2026-04-27 06:51:33',
        operator: '预测服务',
        source: '云端预测服务',
        task: '今日优化建议生成',
        expectedRevenue: '+4.7%'
      }
    },
    auditTrail: [
      { time: '2026-04-27 06:51:33', type: 'error', title: '多项同步失败', detail: '动态电价、动环策略与模式建议均未成功下发。' },
      { time: '2026-04-27 05:58:10', type: 'offline', title: '站点离线', detail: '最后一次心跳后未再收到通信。' },
      { time: '2026-04-26 22:00:00', type: 'prediction', title: '云端预测生成', detail: '已生成次日负载与光伏预测结果。' }
    ]
  }
]
