/* ===== DRAM 平台 Mock 数据池 ===== */
window.DRAM_DATA = {
  // ---- 顶部 KPI ----
  kpi:{
    output:{ val:'4,286', unit:'万颗', trend:'+5.2%', up:true, sub:'本月总产出' },
    yield:{ val:'96.84', unit:'%', trend:'+0.31pp', up:true, sub:'综合良率' },
    rnd:{ val:'17', unit:'个', trend:'+2', up:true, sub:'在研项目' },
    oee:{ val:'87.3', unit:'%', trend:'-1.2pp', up:false, sub:'产线稼动率' }
  },

  // ---- 月度产量趋势(万颗) ----
  monthTrend:{
    x:['3月','4月','5月','6月','7月','8月'],
    plan:[3800,3900,4050,4100,4200,4286],
    actual:[3720,3890,3990,4180,4150,4286]
  },

  // ---- 良率趋势(%) ----
  yieldTrend:{
    x:['3月','4月','5月','6月','7月','8月'],
    wafer:[94.2,94.8,95.1,95.6,96.2,96.84],
    pkg:[97.1,97.3,97.5,97.4,97.8,98.1],
    test:[95.8,96.0,96.3,96.5,96.7,97.0]
  },

  // ---- 各制程良率对比 ----
  procYield:[
    { proc:'1α nm DDR5', yield:95.2, target:94 },
    { proc:'1β nm DDR5', yield:96.84, target:95 },
    { proc:'1β nm LPDDR5X', yield:93.5, target:93 },
    { proc:'1γ nm LPDDR5', yield:91.2, target:92 },
    { proc:'12nm DDR4', yield:98.6, target:97 },
    { proc:'10nm GDDR6', yield:89.7, target:90 }
  ],

  // ---- 产线状态分布 ----
  lineDist:[
    { name:'运行中', value:9, color:'#10b981' },
    { name:'待料/调试', value:3, color:'#f59e0b' },
    { name:'停机维护', value:2, color:'#ef4444' }
  ],

  // ---- 实时告警 ----
  alerts:[
    { level:'red', ico:'✦', txt:'Fab-2 产线 <b>L2-03</b> 光刻机腔体温度超阈 (+1.8℃)', time:'11:42' },
    { level:'', ico:'✧', txt:'批次 <b>WB240805-083</b> 良率偏低 (88.4%)，已触发复检', time:'11:20' },
    { level:'', ico:'✧', txt:'研发项目 <b>DDR5-6400</b> 进入工程验证阶段', time:'10:58' },
    { level:'green', ico:'✓', txt:'封测线 <b>FT-Bay4</b> 完成PM维护，恢复投片', time:'10:30' },
    { level:'', ico:'✧', txt:'物料 <b>光刻胶 AR-7</b> 库存低于安全水位 (12%)', time:'09:51' }
  ],

  // ============ 研发管理 ============
  rndProjects:[
    { id:'RND-2024-017', name:'DDR5-6400 高速颗粒', node:'1β nm', owner:'陈志远', progress:78, status:'dev', ms:'工程验证', eta:'2026-11' },
    { id:'RND-2024-021', name:'LPDDR5X-8533 移动端', node:'1β nm', owner:'林婉清', progress:62, status:'dev', ms:'流片验证', eta:'2027-01' },
    { id:'RND-2024-024', name:'HBM3E 高带宽内存', node:'1β nm', owner:'赵明翰', progress:45, status:'dev', ms:'设计定型', eta:'2027-Q2' },
    { id:'RND-2024-019', name:'GDDR7 显存颗粒', node:'1γ nm', owner:'孙启航', progress:33, status:'dev', ms:'版图设计', eta:'2027-Q3' },
    { id:'RND-2024-013', name:'DDR4-3200 量产优化', node:'12nm', owner:'周慧敏', progress:96, status:'done', ms:'量产爬坡', eta:'2026-09' },
    { id:'RND-2024-026', name:'LPDDR5-6400 车规级', node:'1β nm', owner:'吴俊豪', progress:21, status:'dev', ms:'规格定义', eta:'2027-Q4' },
    { id:'RND-2024-015', name:'DDR5-4800 良率提升', node:'1α nm', owner:'郑思琪', progress:88, status:'done', ms:'良率达标', eta:'2026-08' }
  ],

  // 技术节点分布
  nodeDist:[
    { name:'1β nm', value:4, color:'#00d9ff' },
    { name:'1α nm', value:2, color:'#3b82f6' },
    { name:'1γ nm', value:1, color:'#a855f7' },
    { name:'12nm', value:1, color:'#10b981' },
    { name:'10nm', value:1, color:'#f59e0b' }
  ],

  // 里程碑(DDR5-6400 项目)
  milestones:[
    { lbl:'规格定义', start:0, end:15, color:'#10b981' },
    { lbl:'电路设计', start:12, end:42, color:'#3b82f6' },
    { lbl:'版图设计', start:38, end:60, color:'#00d9ff' },
    { lbl:'流片验证', start:55, end:80, color:'#a855f7' },
    { lbl:'工程验证', start:75, end:92, color:'#f59e0b' },
    { lbl:'量产爬坡', start:88, end:100, color:'#ef4444' }
  ],

  designVersions:[
    { ver:'REV-3.2', date:'08-04', author:'陈志远', desc:'优化灵敏放大器版图，修正位线偏压', status:'当前' },
    { ver:'REV-3.1', date:'07-28', author:'陈志远', desc:'调整刷新周期参数，降低漏流 7%', status:'归档' },
    { ver:'REV-3.0', date:'07-12', author:'林婉清', desc:'完成 1β 制程适配，更新 DRC 规则', status:'归档' },
    { ver:'REV-2.5', date:'06-20', author:'赵明翰', desc:'修复字线驱动时序违例', status:'归档' }
  ],

  // ============ 生产管理 ============
  workOrders:[
    { id:'WO-240805-017', model:'DDR5-6400 16Gb', line:'Fab-1 / L1-02', batch:'WB0805-017', qty:48000, progress:68, status:'run' },
    { id:'WO-240805-016', model:'LPDDR5X-8533 12Gb', line:'Fab-2 / L2-01', batch:'WB0805-016', qty:52000, progress:45, status:'run' },
    { id:'WO-240805-015', model:'DDR4-3200 8Gb', line:'Fab-1 / L1-05', batch:'WB0805-015', qty:88000, progress:92, status:'run' },
    { id:'WO-240804-014', model:'HBM3E 24Gb', line:'Fab-3 / L3-01', batch:'WB0804-014', qty:12000, progress:30, status:'wait' },
    { id:'WO-240804-013', model:'GDDR6-16Gb', line:'Fab-2 / L2-04', batch:'WB0804-013', qty:36000, progress:100, status:'done' },
    { id:'WO-240803-012', model:'LPDDR5-6400 8Gb', line:'Fab-1 / L1-03', batch:'WB0803-012', qty:64000, progress:0, status:'stop' }
  ],

  // 产线状态
  lines:[
    { name:'L1-01', product:'DDR4-3200', state:'run', oee:91, wip:1240, yield:98.2 },
    { name:'L1-02', product:'DDR5-6400', state:'run', oee:88, wip:980, yield:95.1 },
    { name:'L1-03', product:'LPDDR5-6400', state:'stop', oee:0, wip:0, yield:0 },
    { name:'L1-05', product:'DDR4-3200', state:'run', oee:93, wip:1560, yield:98.6 },
    { name:'L2-01', product:'LPDDR5X-8533', state:'run', oee:86, wip:870, yield:93.5 },
    { name:'L2-03', product:'GDDR6-16Gb', state:'stop', oee:0, wip:420, yield:0 },
    { name:'L2-04', product:'GDDR6-16Gb', state:'wait', oee:42, wip:610, yield:89.7 },
    { name:'L3-01', product:'HBM3E-24Gb', state:'wait', oee:55, wip:240, yield:91.2 }
  ],

  // 工艺流程
  flowSteps:[
    { step:'STEP 01', name:'晶圆制造', meta:{ '制程':'1β nm', '产能':'2,400片/周', '良率':'96.8%' } },
    { step:'STEP 02', name:'切割分拣', meta:{ '工艺':'激光切割', 'Die/片':'~1,820', '良率':'98.4%' } },
    { step:'STEP 03', name:'封装测试', meta:{ '封装':'FBGA/MCP', '周期':'4.2天', '良率':'97.1%' } },
    { step:'STEP 04', name:'终测出货', meta:{ '测试':'老化+功能', '周期':'2.1天', '良率':'97.0%' } }
  ],

  // ============ 质量管理 ============
  // 缺陷帕累托
  defects:[
    { name:'位线短路', count:342, pct:31.2 },
    { name:'字线开路', count:218, pct:19.9 },
    { name:'电容漏电', count:176, pct:16.1 },
    { name:'接触孔缺失', count:128, pct:11.7 },
    { name:'颗粒污染', count:97, pct:8.9 },
    { name:'参数漂移', count:81, pct:7.4 },
    { name:'其他缺陷', count:53, pct:4.8 }
  ],

  // SPC 控制图数据(关键尺寸 CD)
  spc:{
    x:['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    data:[42.1,42.3,41.9,42.0,42.4,42.2,42.5,42.1,41.8,42.0,42.6,42.3,42.1,42.4,42.2,41.7,42.0,42.3,42.1,42.2],
    cl:42.15, ucl:42.65, lcl:41.65
  },

  // 缺陷追踪
  defectTrack:[
    { id:'DF-0852', batch:'WB0805-016', type:'位线短路', level:'严重', cnt:18, status:'run', owner:'林婉清', time:'08-05 11:20' },
    { id:'DF-0851', batch:'WB0805-015', type:'参数漂移', level:'一般', cnt:6, status:'wait', owner:'周慧敏', time:'08-05 09:48' },
    { id:'DF-0850', batch:'WB0804-014', type:'电容漏电', level:'严重', cnt:24, status:'run', owner:'赵明翰', time:'08-04 16:30' },
    { id:'DF-0849', batch:'WB0804-013', type:'接触孔缺失', level:'一般', cnt:9, status:'done', owner:'孙启航', time:'08-04 14:12' },
    { id:'DF-0848', batch:'WB0803-012', type:'颗粒污染', level:'观察', cnt:4, status:'wait', owner:'吴俊豪', time:'08-03 18:05' },
    { id:'DF-0847', batch:'WB0804-013', type:'字线开路', level:'一般', cnt:11, status:'done', owner:'郑思琪', time:'08-03 10:22' }
  ],

  // 各产线良率
  lineYield:[
    { name:'L1-01', yield:98.2 }, { name:'L1-02', yield:95.1 },
    { name:'L1-05', yield:98.6 }, { name:'L2-01', yield:93.5 },
    { name:'L2-04', yield:89.7 }, { name:'L3-01', yield:91.2 }
  ]
};
