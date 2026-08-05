/* ===== 生产管理模块 ===== */
window.Production = {
  render(){
    const d = window.DRAM_DATA;
    const stMap = { run:['st-run','生产中'], wait:['st-wait','待料中'], stop:['st-stop','已停机'], done:['st-done','已完成'] };
    const barCls = p => p>=85?'green':(p>=50?'':(p>=20?'amber':'purple'));

    // 工艺流程
    const flowHtml = d.flowSteps.map(s=>{
      const meta = Object.entries(s.meta).map(([k,v])=>`<div>${k}：<b>${v}</b></div>`).join('');
      return `<div class="flow-node">
        <div class="flow-step">${s.step}</div>
        <div class="flow-name">${s.name}</div>
        <div class="flow-meta">${meta}</div>
      </div>`;
    }).join('');

    // 工单
    const woRows = d.workOrders.map(w=>{
      const [sc,st] = stMap[w.status];
      return `<tr>
        <td class="mono cell-strong">${w.id}</td>
        <td>${w.model}</td>
        <td class="mono muted">${w.line}</td>
        <td class="mono">${w.batch}</td>
        <td class="mono">${w.qty.toLocaleString()}</td>
        <td>
          <div class="bar-cell">
            <div class="bar ${barCls(w.progress)}" style="flex:1;max-width:110px"><i style="width:${w.progress}%"></i></div>
            <span class="bar-pct">${w.progress}%</span>
          </div>
        </td>
        <td><span class="tag-st ${sc}">${st}</span></td>
      </tr>`;
    }).join('');

    // 产线状态卡
    const stText = { run:'运行中', wait:'待料', stop:'停机' };
    const stColor = { run:'var(--green)', wait:'var(--amber)', stop:'var(--red)' };
    const lineCards = d.lines.map(l=>`
      <div class="line-card ${l.state}">
        <div class="lc-head">
          <span class="lc-name">${l.name}</span>
          <span class="lc-stat" style="color:${stColor[l.state]}">${stText[l.state]}</span>
        </div>
        <div class="lc-row"><span>产品</span><b>${l.product}</b></div>
        <div class="lc-row"><span>稼动率</span><b style="color:${l.oee>=80?'var(--green)':(l.oee>=40?'var(--amber)':'var(--red)')}">${l.oee}%</b></div>
        <div class="lc-row"><span>在制品</span><b>${l.wip.toLocaleString()} 颗</b></div>
        <div class="lc-row"><span>良率</span><b style="color:${l.yield>=95?'var(--green)':(l.yield>=90?'var(--amber)':'var(--red)')}">${l.yield>0?l.yield+'%':'--'}</b></div>
      </div>`).join('');

    return `
    <div class="page">
      <div class="page-head">
        <div>
          <div class="page-title">生产管理 <span class="tag">MES</span></div>
          <div class="page-sub">工单执行 / 产线监控 / 工艺追溯</div>
        </div>
        <div class="page-actions">
          <button class="btn">排产计划</button>
          <button class="btn primary">+ 下发工单</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="card-head"><div class="card-title">DRAM 制造工艺流程</div><span class="muted" style="font-size:11px">端到端周期 ~6.3 天</span></div>
        <div class="flow">${flowHtml}</div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="card-head">
          <div class="card-title">生产工单列表</div>
          <div class="card-tool"><span class="on">今日</span><span>本周</span><span>全部</span></div>
        </div>
        <div class="tbl-wrap">
          <table class="tbl">
            <thead><tr>
              <th>工单号</th><th>产品型号</th><th>产线</th><th>批次号</th>
              <th>投产量</th><th>完成进度</th><th>状态</th>
            </tr></thead>
            <tbody>${woRows}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div class="card-title">产线实时状态</div>
          <div class="legend">
            <span><i style="background:#10b981"></i>运行</span>
            <span><i style="background:#f59e0b"></i>待料</span>
            <span><i style="background:#ef4444"></i>停机</span>
          </div>
        </div>
        <div class="line-grid">${lineCards}</div>
      </div>
    </div>`;
  },
  mount(){ /* 纯静态渲染，无图表 */ }
};
