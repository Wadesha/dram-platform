/* ===== 数据看板模块 ===== */
window.Dashboard = {
  render(){
    const d = window.DRAM_DATA;
    const kpi = (cls,icon,label,val,unit,trendCls,trendVal,sub)=>`
      <div class="kpi ${cls}">
        <div class="kpi-label">${label}</div>
        <div class="kpi-val mono">${val}<span class="kpi-unit">${unit}</span></div>
        <div class="kpi-foot">
          <span class="trend ${trendCls}">${trendVal}</span>
          <span class="kpi-sub">${sub}</span>
        </div>
      </div>`;
    const k = d.kpi;
    const tArrow = v=> v.up ? '▲' : '▼';

    const alertHtml = d.alerts.map(a=>`
      <div class="alert ${a.level}">
        <span class="alert-ico">${a.ico}</span>
        <span class="alert-txt">${a.txt}</span>
        <span class="alert-time">${a.time}</span>
      </div>`).join('');

    return `
    <div class="page">
      <div class="page-head">
        <div>
          <div class="page-title">数据看板 <span class="tag">实时</span></div>
          <div class="page-sub">全厂 DRAM 产研数据概览 · 数据更新于 ${new Date().toLocaleTimeString('zh-CN')}</div>
        </div>
        <div class="page-actions">
          <button class="btn">导出报表</button>
          <button class="btn primary">+ 新建工单</button>
        </div>
      </div>

      <div class="kpi-grid">
        ${kpi('ico-cyan','◈','本月总产出',k.output.val,k.output.unit,k.output.up?'up':'down',tArrow(k.output)+' '+k.output.trend,k.output.sub)}
        ${kpi('ico-green','◎','综合良率',k.yield.val,k.yield.unit,k.yield.up?'up':'down',tArrow(k.yield)+' '+k.yield.trend,k.yield.sub)}
        ${kpi('ico-purple','◆','在研项目',k.rnd.val,k.rnd.unit,k.rnd.up?'up':'down',tArrow(k.rnd)+' '+k.rnd.trend,k.rnd.sub)}
        ${kpi('ico-amber','▤','产线稼动率',k.oee.val,k.oee.unit,k.oee.up?'up':'down',tArrow(k.oee)+' '+k.oee.trend,k.oee.sub)}
      </div>

      <div class="grid-2-1">
        <div class="col">
          <div class="card">
            <div class="card-head">
              <div class="card-title">DRAM 月度产量趋势</div>
              <div class="card-tool"><span class="on">万颗</span><span>等效Gb</span></div>
            </div>
            <div id="chart-output" class="chart" style="height:248px"></div>
          </div>
          <div class="card">
            <div class="card-head">
              <div class="card-title">良率走势分析</div>
              <div class="legend">
                <span><i style="background:#00d9ff"></i>晶圆良率</span>
                <span><i style="background:#a855f7"></i>封装良率</span>
                <span><i style="background:#10b981"></i>测试良率</span>
              </div>
            </div>
            <div id="chart-yield" class="chart" style="height:248px"></div>
          </div>
        </div>
        <div class="col">
          <div class="card">
            <div class="card-head"><div class="card-title">产线状态分布</div></div>
            <div id="chart-line" class="chart" style="height:200px"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">实时告警 / 待办</div><span class="muted" style="font-size:11px">5条</span></div>
            <div class="alert-list">${alertHtml}</div>
          </div>
        </div>
      </div>

      <div class="card section-gap">
        <div class="card-head">
          <div class="card-title">各制程节点良率对比</div>
          <div class="card-tool"><span class="on">良率</span><span>目标线</span></div>
        </div>
        <div id="chart-proc" class="chart" style="height:260px"></div>
      </div>
    </div>`;
  },

  mount(){
    const d = window.DRAM_DATA, C = window._charts;
    const baseAxis = { axisLine:{lineStyle:{color:'#243154'}}, axisLabel:{color:'#8a96b0',fontSize:11},
      splitLine:{lineStyle:{color:'#16213a'}} };

    // 产量趋势
    const c1 = echarts.init(document.getElementById('chart-output'));
    c1.setOption({
      grid:{left:50,right:20,top:30,bottom:30},
      tooltip:{trigger:'axis',backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'}},
      legend:{data:['计划产量','实际产量'],right:0,top:0,textStyle:{color:'#8a96b0',fontSize:11},itemWidth:12,itemHeight:8},
      xAxis:{type:'category',data:d.monthTrend.x,...baseAxis,axisTick:{show:false}},
      yAxis:{type:'value',name:'万颗',nameTextStyle:{color:'#566381',fontSize:10},...baseAxis},
      series:[
        {name:'计划产量',type:'line',smooth:true,symbol:'circle',symbolSize:6,
          lineStyle:{color:'#566381',type:'dashed',width:2},itemStyle:{color:'#566381'},
          data:d.monthTrend.plan},
        {name:'实际产量',type:'line',smooth:true,symbol:'circle',symbolSize:7,
          lineStyle:{color:'#00d9ff',width:3},itemStyle:{color:'#00d9ff',borderColor:'#00d9ff'},
          areaStyle:{color:new echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:'rgba(0,217,255,.28)'},{offset:1,color:'rgba(0,217,255,0)'}])},
          data:d.monthTrend.actual}
      ]
    }); C.push(c1);

    // 良率趋势
    const c2 = echarts.init(document.getElementById('chart-yield'));
    c2.setOption({
      grid:{left:45,right:20,top:30,bottom:30},
      tooltip:{trigger:'axis',backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'},valueFormatter:v=>v+'%'},
      xAxis:{type:'category',data:d.yieldTrend.x,...baseAxis,axisTick:{show:false}},
      yAxis:{type:'value',min:92,max:99,axisLabel:{color:'#8a96b0',fontSize:11,formatter:'{value}%'},splitLine:{lineStyle:{color:'#16213a'}},axisLine:{show:false}},
      series:[
        {name:'晶圆良率',type:'line',smooth:true,symbol:'circle',symbolSize:5,lineStyle:{color:'#00d9ff',width:2.5},itemStyle:{color:'#00d9ff'},data:d.yieldTrend.wafer},
        {name:'封装良率',type:'line',smooth:true,symbol:'circle',symbolSize:5,lineStyle:{color:'#a855f7',width:2.5},itemStyle:{color:'#a855f7'},data:d.yieldTrend.pkg},
        {name:'测试良率',type:'line',smooth:true,symbol:'circle',symbolSize:5,lineStyle:{color:'#10b981',width:2.5},itemStyle:{color:'#10b981'},data:d.yieldTrend.test}
      ]
    }); C.push(c2);

    // 产线状态饼图
    const c3 = echarts.init(document.getElementById('chart-line'));
    c3.setOption({
      tooltip:{trigger:'item',backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'}},
      legend:{bottom:0,textStyle:{color:'#8a96b0',fontSize:11},itemWidth:10,itemHeight:8},
      series:[{
        type:'pie',radius:['46%','72%'],center:['50%','42%'],avoidLabelOverlap:false,
        itemStyle:{borderColor:'#111a2e',borderWidth:3},
        label:{show:true,color:'#e8edf7',formatter:'{c}条',fontSize:12,fontWeight:600},
        labelLine:{length:8,length2:8,lineStyle:{color:'#243154'}},
        data:d.lineDist.map(x=>({name:x.name,value:x.value,itemStyle:{color:x.color}}))
      }]
    }); C.push(c3);

    // 制程良率对比
    const c4 = echarts.init(document.getElementById('chart-proc'));
    c4.setOption({
      grid:{left:120,right:30,top:20,bottom:25},
      tooltip:{trigger:'axis',axisPointer:{type:'shadow'},backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'},valueFormatter:v=>v+'%'},
      xAxis:{type:'value',min:85,max:100,axisLabel:{color:'#8a96b0',fontSize:11,formatter:'{value}%'},splitLine:{lineStyle:{color:'#16213a'}},axisLine:{show:false}},
      yAxis:{type:'category',data:d.procYield.map(p=>p.proc).reverse(),axisLine:{lineStyle:{color:'#243154'}},axisLabel:{color:'#8a96b0',fontSize:11},axisTick:{show:false}},
      series:[{
        type:'bar',data:d.procYield.slice().reverse().map(p=>{
          const ok = p.yield>=p.target;
          return {value:p.yield,itemStyle:{color: ok? new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#0a7a96'},{offset:1,color:'#00d9ff'}]) : new echarts.graphic.LinearGradient(0,0,1,0,[{offset:0,color:'#92400e'},{offset:1,color:'#f59e0b'}]),borderRadius:[0,4,4,0]}};
        }),
        barWidth:14,
        markLine:{symbol:'none',silent:true,
          data:d.procYield.slice().reverse().map((p,i)=>({yAxis:p.target,x:i})),
          lineStyle:{color:'#ef4444',type:'dashed',width:1},label:{show:false}}
      },{
        type:'custom',renderItem:(p,api)=>{ // 目标小三角
          const idx=api.value(0),pt=api.coord([api.value(1),idx]);
          return {type:'group',children:[
            {type:'polygon',shape:{points:[[pt[0]-4,pt[1]-4],[pt[0]+4,pt[1]-4],[pt[0],pt[1]+2]]},style:{fill:'#ef4444',opacity:.9}}
          ]};
        },
        data:d.procYield.slice().reverse().map((p,i)=>[i,p.target]),z:10
      }]
    }); C.push(c4);
  }
};
