/* ===== 主应用：路由 / 图表生命周期 / 时钟 ===== */
(function(){
  const views = {
    dashboard: { title:'数据看板', mod: window.Dashboard },
    rnd:        { title:'研发管理', mod: window.RnD },
    production: { title:'生产管理', mod: window.Production },
    quality:    { title:'质量管理', mod: window.Quality }
  };
  window._charts = [];
  let current = null;

  function disposeCharts(){
    window._charts.forEach(c=>{ try{ c.dispose(); }catch(e){} });
    window._charts = [];
  }

  function switchTo(key){
    const v = views[key];
    if(!v || current===key) return;
    current = key;

    disposeCharts();
    const content = document.getElementById('content');
    content.innerHTML = v.mod.render();
    document.getElementById('viewTitle').textContent = v.title;

    // 导航高亮
    document.querySelectorAll('.nav-item').forEach(n=>{
      n.classList.toggle('active', n.dataset.view===key);
    });

    // 滚动归位
    content.scrollTop = 0;

    // 渲染图表(等 DOM 布局完成)
    requestAnimationFrame(()=>{
      if(typeof v.mod.mount==='function') v.mod.mount();
    });
  }

  // 绑定导航
  document.querySelectorAll('.nav-item').forEach(n=>{
    n.addEventListener('click', ()=> switchTo(n.dataset.view));
  });

  // 系统时钟
  function tick(){
    const t = new Date();
    const pad = x=>String(x).padStart(2,'0');
    const el = document.getElementById('sysTime');
    if(el) el.textContent = `${pad(t.getHours())}:${pad(t.getMinutes())}:${pad(t.getSeconds())}`;
  }
  tick(); setInterval(tick, 1000);

  // 今日产出数字微动(增强真实感)
  let base = 128540;
  setInterval(()=>{
    base += Math.floor(Math.random()*40+10);
    const el = document.getElementById('todayOutput');
    if(el) el.textContent = base.toLocaleString();
  }, 3500);

  // 窗口缩放 → 刷新图表
  let rzT;
  window.addEventListener('resize', ()=>{
    clearTimeout(rzT);
    rzT = setTimeout(()=> window._charts.forEach(c=>{ try{c.resize();}catch(e){} }), 150);
  });

  // 启动
  switchTo('dashboard');
})();
