# 全球人力资源趋势分析 · Global HR Trends Intelligence

> 基于**高质量信息源**的全球人力资源（HR）趋势分析，覆盖**跨国企业实践**与**行动建议**；
> 定性洞察与定量指标**持续积累追踪**，由 **Claude Code 定期迭代升级**——一个会生长的"内容生成器"。

## 这是什么

一个自包含的静态网站 + 结构化数据层 + 方法论剧本，三者解耦：

| 层 | 目录 | 作用 |
|---|---|---|
| 展示层 | `site/` | ~15 页高质量 HTML（趋势洞察 / 数据分析 / 标杆研究 / 行动建议），无构建步骤、可离线、可打印 |
| 数据层 | `data/` | 信息源、定量指标时间序列、趋势库、标杆库（YAML，持续积累） |
| 方法层 | `playbook/` + `CLAUDE.md` | 信息源标准、定性/定量框架、置信度分级、迭代流程 |

四类内容：
- **趋势洞察**：2026 十大趋势总览 + AI 重塑 HR / 技能型组织 / 员工福祉 / 混合办公
- **数据分析**：全球劳动力市场、人才管理基准指标（含逐期累积的趋势线）
- **标杆研究**：Microsoft、Unilever、IBM、DBS 星展 的跨国企业实践
- **行动建议**：面向 CHRO 的分层清单 + 12 个月转型路线图

## 快速开始

```bash
# 本地预览站点（无需依赖）
cd site && python3 -m http.server 8080
# 打开 http://localhost:8080
```

或直接用浏览器打开 `site/index.html`。

## 它如何"持续迭代升级"

"内容生成器" = **Claude Code + 本仓库剧本**。每个周期：

```
检索高质量信息源 → 交叉核实数字 → 更新 data/*.yaml（指标时间序列只追加）
→ 按模板重新渲染受影响的 HTML → 记录到 CHANGELOG
```

详见 [`CLAUDE.md`](CLAUDE.md)（生成器操作手册）与 [`site/methodology.html`](site/methodology.html)（方法论）。

触发方式：Claude Code on the web 的计划会话 / `/loop` 定时任务，或手动说"执行本期 HR 趋势更新"。

## 信息源（节选）

WEF Future of Jobs · Deloitte Human Capital Trends · Gartner · McKinsey · Mercer · SHRM · Gallup · LinkedIn · Josh Bersin · ILO/OECD。完整清单见 [`data/sources.yaml`](data/sources.yaml)。

## 关于数据的诚实声明

当前版本（v2026.2，首次构建）中**多处定量数值标注为"示意（illustrative）"**，用于演示结构与相对关系；后续迭代将由 Claude Code 用一手来源逐步核实替换并提升置信度。每个数字的来源与置信度均可在 `data/` 与页面脚注中追溯。

## 目录

- [`CLAUDE.md`](CLAUDE.md) — 内容生成器维护指南
- [`playbook/`](playbook/) — 方法论与模板
- [`data/`](data/) — 结构化数据层
- [`site/`](site/) — HTML 站点（交付物）
- [`CHANGELOG.md`](CHANGELOG.md) — 迭代记录

## 许可

MIT，见 [`LICENSE`](LICENSE)。内容中引用的第三方研究/数据版权归原机构所有，本仓库仅作分析与引用。
