# 更新日志 (CHANGELOG)

本文件记录内容生成器每期的迭代。格式：版本 / 日期 / 改动 / 来源 / 置信度变化。
人读版同款见 `site/changelog.html`。

## [v2026.3] - 2026-06-18 · 确立为深度研究统一入口

### 新增
- 将本仓库确立为**所有深度研究工作的统一入口（Deep Research Hub）**。
- 新增 `research/` 归档区：`README.md`（索引 + 目录约定 + 质量约定）、`TEMPLATE.md`（报告模板）。
- `CLAUDE.md` 顶部新增"开展一项深度研究（通用流程）"章节；原 HR 生成器手册保留为"旗舰项目"章节。
- `README.md` 重构为 Deep Research Hub 入口说明；原 HR 趋势项目作为首个旗舰项目挂在入口下。

### 说明
- 现有 HR 趋势站点（`site/`）、数据层（`data/`）、剧本（`playbook/`）均原样保留，不删历史。

## [v2026.2] - 2026-06 · 首次构建

### 新增
- 站点骨架：`site/` 共 16 个 HTML 页面（首页 + 趋势洞察×5 + 数据分析×2 + 标杆研究×4 + 行动建议×2 + 方法论 + 更新日志）。
- 设计系统 `site/assets/css/style.css` 与图表/交互 `site/assets/js/main.js`（自包含、无外部依赖、可离线、可打印）。
- 结构化数据层 `data/`：`sources.yaml`、`indicators.yaml`、`trends.yaml`、`benchmarks.yaml`。
- 方法论剧本 `playbook/` 与生成器操作手册 `CLAUDE.md`。

### 内容
- 趋势洞察：AI 重塑 HR、技能型组织、员工健康与心理福祉、混合办公、2026 十大趋势总览。
- 数据分析：全球劳动力市场、人才管理基准指标（含离职率/内部流动率逐期趋势线）。
- 标杆研究：Microsoft、Unilever、IBM、DBS 星展。
- 行动建议：面向 CHRO 的分层清单、12 个月转型路线图。

### 数据与置信度
- 多数定量数值标注为 `illustrative: true`（示意），置信度 low/med。
- 已落地的较高置信度项：`skills_change_by_2030`（39%，WEF 2025，high）。

### 待办（下一期）
- 用一手来源（WEF / Deloitte / Gartner / Mercer / SHRM）核实并替换示意数值，提升置信度。
- 为 `data/indicators.yaml` 追加最新一期指标点。
- 扩充 1–2 个新标杆（建议含新兴市场 / 中国企业）。
