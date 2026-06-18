# 深度研究 · Deep Research Hub

> 本仓库是**所有深度研究工作的统一入口**。
> 每一项深度研究——多源检索、交叉核实、带引用的结论报告——都以此为家，归档在 [`research/`](research/) 下，持续积累、可追溯、可复用。
> 由 **Claude Code** 驱动：fan-out 检索 → 对抗式核实 → 综合成带引用的报告。

## 仓库定位

| 区域 | 目录 | 作用 |
|---|---|---|
| **深度研究归档** | [`research/`](research/) | 每一项深度研究 = 一个带日期的子目录（报告 + 来源 + 数据）。见 [`research/README.md`](research/README.md) 的索引与约定。 |
| **旗舰项目：全球 HR 趋势生成器** | `site/` · `data/` · `playbook/` | 一个会生长的"内容生成器"：自包含静态站点 + 结构化数据层 + 方法论剧本，按周期迭代升级。详见下方。 |
| **方法与约定** | [`CLAUDE.md`](CLAUDE.md) | Claude Code 在本仓库的操作手册：深度研究流程 + HR 生成器维护流程。 |

## 如何开展一项深度研究

1. **定题**：把研究问题收敛到足够具体（受众、范围、地域、时间窗）。
2. **检索**：fan-out 多源 WebSearch / WebFetch，优先一手 / A 级来源。
3. **核实**：关键结论至少 2 个独立来源交叉验证；区分"调研自报"与"实测"；无法核实者显式标注。
4. **成稿**：在 `research/YYYY-MM-DD-<slug>/` 下产出带引用的报告（见 [`research/TEMPLATE.md`](research/TEMPLATE.md)）。
5. **归档**：更新 [`research/README.md`](research/README.md) 索引与 [`CHANGELOG.md`](CHANGELOG.md)。

> 触发方式：对我说"开始一个深度研究：<题目>"，或用 Claude Code 的 deep-research 流程；也可设为计划会话定期跑。

## 旗舰项目 · 全球 HR 趋势分析（Global HR Trends Intelligence）

一个自包含的静态网站 + 结构化数据层 + 方法论剧本，三者解耦，覆盖四类内容：

- **趋势洞察**：2026 十大趋势总览 + AI 重塑 HR / 技能型组织 / 员工福祉 / 混合办公
- **数据分析**：全球劳动力市场、人才管理基准指标（含逐期累积的趋势线）
- **标杆研究**：Microsoft、Unilever、IBM、DBS 星展 的跨国企业实践
- **行动建议**：面向 CHRO 的分层清单 + 12 个月转型路线图

```bash
# 本地预览站点（无需依赖）
cd site && python3 -m http.server 8080   # 打开 http://localhost:8080
```

迭代循环：`检索高质量信息源 → 交叉核实数字 → 更新 data/*.yaml（时间序列只追加）→ 重渲染受影响 HTML → 记录 CHANGELOG`。完整流程见 [`CLAUDE.md`](CLAUDE.md) 与 [`site/methodology.html`](site/methodology.html)。

## 信息源（节选）

WEF Future of Jobs · Deloitte Human Capital Trends · Gartner · McKinsey · Mercer · SHRM · Gallup · LinkedIn · Josh Bersin · ILO/OECD。完整清单见 [`data/sources.yaml`](data/sources.yaml)。

## 关于数据的诚实声明

凡未经一手来源核实的数值，均显式标注为"示意 / illustrative"，不伪装成精确事实；每个数字的来源与置信度都可在 `data/` 与页面脚注中追溯。深度研究报告同样遵循此约定。

## 目录

- [`research/`](research/) — 深度研究归档（统一入口的核心）
- [`CLAUDE.md`](CLAUDE.md) — Claude Code 操作手册（深度研究 + HR 生成器）
- [`playbook/`](playbook/) — 方法论与模板
- [`data/`](data/) — 结构化数据层
- [`site/`](site/) — HR 趋势 HTML 站点（旗舰项目交付物）
- [`CHANGELOG.md`](CHANGELOG.md) — 迭代记录

## 许可

MIT，见 [`LICENSE`](LICENSE)。内容中引用的第三方研究/数据版权归原机构所有，本仓库仅作分析与引用。
