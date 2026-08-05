/* ===== 质量管理模块 ===== */
window.Quality = {
  render(){
    const d = window.DRAM_DATA;
    const stMap = { run:['st-run','处理中'], wait:['st-wait','待处理'], done:['st-done','已闭环'] };
    const lvColor = { '严重':'var(--red)', '一般':'var(--amber)', '观察':'var(--blue)' };

    const trackRows = d.defectTrack.map(t=>{
      const [sc,st] = stMap[t.status];
      return `<tr>
        <td class="mono cell-strong">${t.id}</td>
        <td class="mono">${t.batch}</td>
        <td>${t.type}</td>
        <td><span style="color:${lvColor[t.level]};font-weight:600">${t.level}</span></td>
        <td class="mono">${t.cnt}</td>
        <td>${t.owner}</td>
        <td class="mono muted">${t.time}</td>
        <td><span class="tag-st ${sc}">${st}</span></td>
      </tr>`;
    }).join('');

    const totalDef = d.defects.reduce((s,x)=>s+x.count,0);

    return `
    <div class="page">
      <div class="page-head">
        <div>
          <div class="page-title">质量管理 <span class="tag">SPC</span></div>
          <div class="page-sub">良率分析 / 缺陷帕累托 / 统计过程控制 / 缺陷追溯</div>
        </div>
        <div class="page-actions">
          <button class="btn">导出良率报告</button>
          <button class="btn primary">+ 缺陷上报</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi ico-green">
          <div class="kpi-label">综合良率</div>
          <div class="kpi-val mono">96.84<span class="kpi-unit">%</span></div>
          <div class="kpi-foot"><span class="trend up">▲ 0.31pp</span><span class="kpi-sub">环比上月</span></div>
        </div>
        <div class="kpi ico-amber">
          <div class="kpi-label">本月缺陷总数</div>
          <div class="kpi-val mono">${totalDef.toLocaleString()}</div>
          <div class="kpi-foot"><span class="trend down">▼ 8.4%</span><span class="kpi-sub">持续下降</span></div>
        </div>
        <div class="kpi ico-cyan">
          <div class="kpi-label">SPC 过程能力</div>
          <div class="kpi-val mono">1.33<span class="kpi-unit">Cpk</span></div>
          <div class="kpi-foot"><span class="trend up">▲ 0.05</span><span class="kpi-sub">过程受控</span></div>
        </div>
        <div class="kpi ico-purple">
          <div class="kpi-label">处理中缺陷</div>
          <div class="kpi-val mono">${d.defectTrack.filter(x=>x.status==='run').length}<span class="kpi-unit">单</span></div>
          <div class="kpi-foot"><span class="trend up">▲ 1</span><span class="kpi-sub">2 单待处理</span></div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-head">
            <div class="card-title">SPC 控制图 · 关键尺寸 CD</div>
            <span class="muted" style="font-size:11px">目标 42.15nm</span>
          </div>
          <div id="chart-spc" class="chart" style="height:285px"></div>
        </div>
        <div class="card">
          <div class="card-head">
            <div class="card-title">缺陷分类帕累托</div>
            <span class="muted" style="font-size:11px">本月</span>
          </div>
          <div id="chart-pareto" class="chart" style="height:285px"></div>
        </div>
      </div>

      <div class="grid-2 section-gap">
        <div class="card">
          <div class="card-head"><div class="card-title">各产线良率对比</div><span class="muted" style="font-size:11px">目标 95%</span></div>
          <div id="chart-lineyield" class="chart" style="height:248px"></div>
        </div>
        <div class="card">
          <div class="card-head">
            <div class="card-title">缺陷追踪列表</div>
            <div class="card-tool"><span class="on">全部</span><span>处理中</span></div>
          </div>
          <div class="tbl-wrap">
            <table class="tbl">
              <thead><tr><th>缺陷号</th><th>批次</th><th>类型</th><th>级别</th><th>数量</th><th>负责人</th><th>状态</th></tr></thead>
              <tbody>${trackRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
  },

  mount(){
    const d = window.DRAM_DATA, C = window._charts;
    const axis = { axisLine:{lineStyle:{color:'#243154'}}, axisLabel:{color:'#8a96b0',fontSize:11}, splitLine:{lineStyle:{color:'#16213a'}} };

    // SPC 控制图
    const spc = d.spc;
    const c1 = echarts.init(document.getElementById('chart-spc'));
    c1.setOption({
      grid:{left:45,right:20,top:30,bottom:30},
      tooltip:{trigger:'axis',backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'},valueFormatter:v=>v+'nm'},
      xAxis:{type:'category',data:spc.x,...axis,axisTick:{show:false}},
      yAxis:{type:'value',min:41.4,max:42.9,...axis,axisLine:{show:false},axisLabel:{color:'#8a96b0',fontSize:11,formatter:'{value}'}},
      series:[{
        type:'line',data:spc.data,symbol:'circle',symbolSize:6,
        lineStyle:{color:'#00d9ff',width:2},itemStyle:{color:'#00d9ff'},
        markLine:{symbol:'none',silent:true,data:[
          {yAxis:spc.ucl,lineStyle:{color:'#ef4444',type:'dashed'},label:{formatter:'UCL '+spc.ucl,color:'#ef4444',fontSize:10,position:'insideEndTop'}},
          {yAxis:spc.cl,lineStyle:{color:'#10b981',type:'dashed'},label:{formatter:'CL '+spc.cl,color:'#10b981',fontSize:10,position:'insideEndTop'}},
          {yAxis:spc.lcl,lineStyle:{color:'#ef4444',type:'dashed'},label:{formatter:'LCL '+spc.lcl,color:'#ef4444',fontSize:10,position:'insideEndTop'}}
        ]}
      }]
    }); C.push(c1);

    // 帕累托
    const defs = d.defects;
    const total = defs.reduce((s,x)=>s+x.count,0);
    let cum = 0;
    const cumPct = defs.map(x=>{ cum += x.count; return +(cum/total*100).toFixed(1); });
    const c2 = echarts.init(document.getElementById('chart-pareto'));
    c2.setOption({
      grid:{left:50,right:50,top:30,bottom:30},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'}},
      xAxis:{type:'category',data:defs.map(x=>x.name),...axis,axisTick:{show:false},axisLabel:{color:'#8a96b0',fontSize:10,rotate:18}},
      yAxis:[
        {type:'value',name:'缺陷数',nameTextStyle:{color:'#566381',fontSize:10},...axis,axisLine:{show:false}},
        {type:'value',name:'累计%',min:0,max:100,nameTextStyle:{color:'#566381',fontSize:10},axisLabel:{color:'#8a96b0',fontSize:11,formatter:'{value}%'},splitLine:{show:false},axisLine:{show:false}}
      ],
      series:[
        {type:'bar',data:defs.map((x,i)=>({value:x.count,itemStyle:{color:new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'#0a7a96'},{offset:1,color:'#0d3a4a'}]),borderRadius:[4,4,0,0]}})),barWidth:'46%'},
        {type:'line',yAxisIndex:1,data:cumPct,symbol:'circle',symbolSize:6,
          lineStyle:{color:'#f59e0b',width:2.5},itemStyle:{color:'#f59e0b'},
          label:{show:true,position:'top',color:'#f59e0b',fontSize:10,formatter:'{c}%'}}
      ]
    }); C.push(c2);

    // 产线良率
    const c3 = echarts.init(document.getElementById('chart-lineyield'));
    c3.setOption({
      grid:{left:60,right:30,top:20,bottom:25},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'},valueFormatter:v=>v+'%'},
      xAxis:{type:'value',min:85,max:100,axisLabel:{color:'#8a96b0',fontSize:11,formatter:'{value}%'},splitLine:{lineStyle:{color:'#16213a'}},axisLine:{show:false}},
      yAxis:{type:'category',data:d.lineYield.map(x=>x.name),axisLine:{lineStyle:{color:'#243154'}},axisLabel:{color:'#8a96b0',fontSize:11},axisTick:{show:false}},
      series:[{
        type:'bar',data:d.lineYield.map(x=>({value:x.yield,itemStyle:{color: x.yield>=95? new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#0a7a96'},{offset:1,color:'#00d9ff'}]) : new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#92400e'},{offset:1,color:'#f59e0b'}]),borderRadius:[0,4,4,0]}})),barWidth:14,
        markLine:{symbol:'none',silent:true,data:[{xAxis:95,lineStyle:{color:'#ef4444',type:'dashed'},label:{formatter:'目标',color:'#ef4444',fontSize:10,position:'insideEndTop'}}]}
      }]
    }); C.push(c3);
  }
};
