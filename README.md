> 🔗 **在线预览**：https://wadesha.github.io/dram-platform/

# DRAM 研发生产管理平台

面向半导体存储器（DRAM）研发与制造的 **前端 Demo 演示站**，工业科技深色风，覆盖研发、生产、质量、看板四大业务域，内置全量模拟数据，开箱即用。

## 功能模块

| 模块 | 核心内容 |
|------|----------|
| **数据看板** | KPI 概览（产出 / 良率 / 在研项目 / 稼动率）、月度产量趋势、良率走势、产线状态分布、各制程良率对比、实时告警流 |
| **研发管理** | 研发项目列表（1β/1α/1γ/12nm 节点）、技术节点分布、项目里程碑甘特图、设计版本管理 |
| **生产管理** | DRAM 制造工艺流程可视化（晶圆 → 切割 → 封测 → 出货）、工单列表、产线实时状态 |
| **质量管理** | SPC 控制图（关键尺寸 CD，UCL/CL/LCL）、缺陷帕累托图、各产线良率对比、缺陷追踪 |

## 技术栈

- 原生 HTML / CSS / JavaScript，零构建依赖
- [ECharts](https://echarts.apache.org/) 5（CDN 引入）数据可视化
- 响应式深色工业主题，自适应窗口缩放

## 本地运行

```bash
# 方式一：Python
python -m http.server 8000

# 方式二：Node（项目自带 serve.js）
node serve.js
```

浏览器访问 `http://localhost:8000`（Python）或 `http://localhost:9527`（Node）。

## 项目结构

```
dram-platform/
├── index.html          # 主框架（侧边栏 + 顶栏 + 内容区）
├── css/style.css       # 工业科技深色主题
├── js/
│   ├── mock-data.js    # 全量模拟数据池
│   ├── dashboard.js    # 数据看板模块
│   ├── rnd.js          # 研发管理模块
│   ├── production.js   # 生产管理模块
│   ├── quality.js      # 质量管理模块
│   └── app.js          # 路由 / 图表生命周期 / 时钟
└── serve.js            # 本地预览服务器（可选）
```

## 数据说明

所有数据均为 **模拟数据**，基于 DRAM 行业真实口径（制程节点命名、缺陷类型、SPC 参数等），仅用于界面演示。切换模块时自动释放 ECharts 实例，防止内存泄漏。

## 部署

本项目为纯静态站点，已部署至 GitHub Pages，见顶部链接。
