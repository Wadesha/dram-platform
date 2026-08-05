/* ===== 研发管理模块 ===== */
window.RnD = {
  render(){
    const d = window.DRAM_DATA;
    const stMap = { dev:['st-dev','研发中'], done:['st-done','已结项'] };
    const barCls = p => p>=90?'green':(p>=60?'':(p>=40?'amber':'purple'));

    const projRows = d.rndProjects.map(p=>{
      const [sc,st] = stMap[p.status];
      return `<tr>
        <td class="mono cell-strong">${p.id}</td>
        <td class="cell-strong">${p.name}</td>
        <td><span class="mono" style="color:#00d9ff">${p.node}</span></td>
        <td>${p.owner}</td>
        <td>
          <div class="bar-cell">
            <div class="bar ${barCls(p.progress)}" style="flex:1;max-width:120px"><i style="width:${p.progress}%"></i></div>
            <span class="bar-pct">${p.progress}%</span>
          </div>
        </td>
        <td><span class="tag-st ${sc}">${st}</span></td>
        <td class="muted">${p.ms}</td>
        <td class="mono">${p.eta}</td>
      </tr>`;
    }).join('');

    // 甘特图(DDR5-6400)
    const ganttRows = d.milestones.map(m=>`
      <div class="gantt-row">
        <div class="gantt-lbl">${m.lbl}</div>
        <div class="gantt-track">
          <div class="gantt-fill" style="left:${m.start}%;width:${m.end-m.start}%;background:${m.color}">${m.end-m.start>=12?'':''}</div>
        </div>
      </div>`).join('');

    // 设计版本
    const verRows = d.designVersions.map(v=>`
      <tr>
        <td class="mono cell-strong">${v.ver}</td>
        <td class="mono">${v.date}</td>
        <td>${v.author}</td>
        <td>${v.desc}</td>
        <td>${v.status==='当前'?'<span class="tag-st st-run">当前</span>':'<span class="muted">归档</span>'}</td>
      </tr>`).join('');

    // 节点统计小卡
    const nodeCount = d.rndProjects.length;
    const devCount = d.rndProjects.filter(p=>p.status==='dev').length;

    return `
    <div class="page">
      <div class="page-head">
        <div>
          <div class="page-title">研发管理 <span class="tag">研发中 ${devCount}</span></div>
          <div class="page-sub">DRAM 颗粒研发项目 / 技术节点 / 版本管理</div>
        </div>
        <div class="page-actions">
          <button class="btn">版本对比</button>
          <button class="btn primary">+ 新建研发项目</button>
        </div>
      </div>

      <div class="kpi-grid" style="grid-template-columns:repeat(4,1fr)">
        <div class="kpi ico-purple">
          <div class="kpi-label">在研项目</div>
          <div class="kpi-val mono">${devCount}<span class="kpi-unit">个</span></div>
          <div class="kpi-foot"><span class="trend up">▲ 2</span><span class="kpi-sub">较上月</span></div>
        </div>
        <div class="kpi ico-cyan">
          <div class="kpi-label">先进制程占比</div>
          <div class="kpi-val mono">71<span class="kpi-unit">%</span></div>
          <div class="kpi-foot"><span class="trend up">▲ 8pp</span><span class="kpi-sub">1β及以下</span></div>
        </div>
        <div class="kpi ico-green">
          <div class="kpi-label">本季流片</div>
          <div class="kpi-val mono">3<span class="kpi-unit">次</span></div>
          <div class="kpi-foot"><span class="trend up">▲ 1</span><span class="kpi-sub">成功 2 次</span></div>
        </div>
        <div class="kpi ico-amber">
          <div class="kpi-label">平均周期</div>
          <div class="kpi-val mono">14.2<span class="kpi-unit">月</span></div>
          <div class="kpi-foot"><span class="trend up">▼ 0.8</span><span class="kpi-sub">立项→量产</span></div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="card-head">
          <div class="card-title">研发项目列表</div>
          <div class="card-tool"><span class="on">全部</span><span>研发中</span><span>已结项</span></div>
        </div>
        <div class="tbl-wrap">
          <table class="tbl">
            <thead><tr>
              <th>项目编号</th><th>项目名称</th><th>制程节点</th><th>负责人</th>
              <th>进度</th><th>状态</th><th>当前阶段</th><th>预计量产</th>
            </tr></thead>
            <tbody>${projRows}</tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-head"><div class="card-title">技术节点项目分布</div></div>
          <div id="chart-node" class="chart" style="height:280px"></div>
        </div>
        <div class="card">
          <div class="card-head">
            <div class="card-title">项目里程碑 · DDR5-6400</div>
            <span class="muted" style="font-size:11px">进度 78%</span>
          </div>
          <div class="gantt" style="margin-top:6px">${ganttRows}</div>
          <div style="margin-top:14px;border-top:1px solid var(--line-soft);padding-top:12px;display:flex;justify-content:space-between;font-size:11px;color:var(--txt-3)">
            <span>立项 2025-01</span><span>当前节点：工程验证</span><span>量产 2026-11</span>
          </div>
        </div>
      </div>

      <div class="card section-gap">
        <div class="card-head">
          <div class="card-title">设计版本管理</div>
          <div class="card-tool"><span class="on">DDR5-6400</span><span>全部版本</span></div>
        </div>
        <div class="tbl-wrap">
          <table class="tbl">
            <thead><tr><th>版本号</th><th>日期</th><th>提交人</th><th>变更说明</th><th>状态</th></tr></thead>
            <tbody>${verRows}</tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  mount(){
    const d = window.DRAM_DATA, C = window._charts;
    const c = echarts.init(document.getElementById('chart-node'));
    c.setOption({
      tooltip:{trigger:'item',backgroundColor:'#111a2e',borderColor:'#1e2b48',textStyle:{color:'#e8edf7'},formatter:'{b}<br/>项目数：{c} ({d}%)'},
      legend:{bottom:0,textStyle:{color:'#8a96b0',fontSize:11},itemWidth:10,itemHeight:8},
      series:[{
        type:'pie',radius:['40%','70%'],center:['50%','45%'],avoidLabelOverlap:true,
        itemStyle:{borderColor:'#111a2e',borderWidth:3},
        label:{color:'#e8edf7',formatter:'{b}\n{c}个',fontSize:11,lineHeight:16},
        labelLine:{length:10,length2:10,lineStyle:{color:'#243154'}},
        data:d.nodeDist.map(x=>({name:x.name,value:x.value,itemStyle:{color:x.color}}))
      }]
    }); C.push(c);
  }
};
