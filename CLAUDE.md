# CLAUDE.md — Claude Code 操作手册

> **本仓库定位：所有深度研究工作的统一入口（Deep Research Hub）。**
> 每一项深度研究都归档在 `research/` 下；现有的"全球 HR 趋势内容生成器"是首个旗舰项目（见后半部分）。

## 一、开展一项深度研究（通用流程）

当我说"开始一个深度研究：<题目>"时，按此执行：

1. **定题** — 若题目欠具体（受众/范围/地域/时间窗不清），先问 2–3 个澄清问题再开工。
2. **检索** — fan-out 多源 WebSearch / WebFetch，优先一手 / A 级来源。
3. **核实** — 关键结论至少 2 个独立来源交叉验证；区分"调研自报"与"实测"；无法核实者显式标注 `illustrative` / `confidence: low`。
4. **成稿** — 在 `research/YYYY-MM-DD-<slug>/` 下，按 `research/TEMPLATE.md` 产出 `report.md`（结论先行 + 带编号引用）与 `sources.md`。
5. **归档** — 更新 `research/README.md` 索引表与 `CHANGELOG.md`。

硬性约定（对所有研究生效）：**可溯源、交叉核实、诚实标注、结论先行、中文为主（术语保留英文）**。

---

## 二、旗舰项目 — 内容生成器维护指南（HR 趋势）

> 本节是一个**基于高质量信息源的全球人力资源（HR）趋势分析内容生成器**。
> "生成器"不是一段脚本，而是 **Claude Code + 本仓库的结构化数据与剧本**。
> 你（Claude Code）按周期执行本节描述的流程，让内容**不断迭代升级**。

## 仓库结构

```
site/        交付物：自包含静态 HTML 站点（~15 页，无构建步骤，可离线/可打印）
  index.html              总览仪表盘（hub）
  trends-2026-overview.html + trend-*.html   趋势洞察（5 页）
  data-*.html             数据分析（2 页）
  benchmark-*.html        标杆研究 / 跨国企业实践（4 页）
  recommendations-*.html  行动建议（2 页）
  methodology.html        方法论与信息源
  changelog.html          更新日志（人读）
  assets/css/style.css    设计系统
  assets/js/main.js       图表渲染（CSS 条形图）+ 交互
data/        结构化数据层（每期更新这里）
  sources.yaml     高质量信息源注册表
  indicators.yaml  定量指标时间序列（持续追踪的底座）
  trends.yaml      趋势库（含优先级打分）
  benchmarks.yaml  标杆案例库
playbook/    方法论与流程剧本（如何分析、如何写、如何核实）
CHANGELOG.md 机器/人可读的迭代记录
```

**分层原则：** 数据（`data/`）与方法（`playbook/`）与展示（`site/`）解耦。改数据 → 按模板再渲染 HTML。

## 每期迭代流程（核心循环）

1. **检索** — 读取 `data/sources.yaml`，用 WebSearch / WebFetch 抓取各来源最新报告与数据（优先 A 级一手来源）。
2. **核实** — 关键数字至少 2 个独立来源交叉验证；记录年份与口径；区分"调研自报"与"实测"。无法核实者标 `illustrative: true` 且 `confidence: low`。
3. **更新数据层**：
   - `data/indicators.yaml`：对已有指标**追加**新一期 `series` 点（不要覆盖历史），核实后下调 `illustrative` / 提升 `confidence`。
   - `data/trends.yaml`：复盘 `priority` 打分；调整 `status`；必要时新增趋势。
   - `data/benchmarks.yaml`：补充一手来源、新增标杆（鼓励加入新兴市场/中国企业）。
4. **再生成 HTML** — 把更新后的数据反映到对应页面：
   - 图表数据在各 HTML 的 `<div class="chart" data-chart='[...]'>` 内联 JSON 中，与 `data/indicators.yaml` 保持一致。
   - 趋势矩阵在 `trends-2026-overview.html`，排序须与 `data/trends.yaml` 的 `priority` 一致。
   - 来源脚注与 `confidence` 徽章须反映真实置信度。
   - 新增主题页时，复制最接近的现有页做模板，保持页眉/导航/页脚一致。
5. **记录** — 更新 `CHANGELOG.md` 与 `site/changelog.html`：版本号、日期、改了哪些页/数据、来源、置信度变化。

## 硬性约定（务必遵守）

- **可溯源**：每个数字都要能指向 `data/*.yaml` 中的来源；HTML 脚注列出来源与置信度。
- **诚实标注**：未核实的数字必须显式标"示意 / illustrative"，不得伪装成精确事实。
- **离线自包含**：`site/` 不得引入外部 CDN/JS/字体依赖；图表用 `main.js` 的 CSS 条形图方案。
- **一致性**：所有页面共用 `assets/css/style.css` 与 `assets/js/main.js`；导航链接、页脚保持统一。
- **不删历史**：指标时间序列只追加；标杆/趋势可标记 `status` 而非删除。
- **中文为主**，关键术语/机构/指标保留英文。

## 验收标准（每期产出）

- `site/` 维持约 15 页高质量 HTML，覆盖四类内容：趋势洞察、数据分析、标杆研究、行动建议。
- 至少有一个指标的时间序列在本期被追加了新数据点。
- `CHANGELOG.md` 有本期条目，注明来源与置信度变化。

## 本地预览

```bash
cd site && python3 -m http.server 8080   # 浏览 http://localhost:8080
```

## 触发周期的建议方式

- Claude Code on the web 的**计划会话（scheduled session）**，或 `/loop` 定时运行本流程；
- 也可手动：对我说"执行本期 HR 趋势更新"，我将按上面 5 步执行。
