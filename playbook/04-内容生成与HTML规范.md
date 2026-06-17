# 04 · 内容生成与 HTML 规范

## 自包含原则

- 仅依赖 `assets/css/style.css` 与 `assets/js/main.js`；**禁止**外部 CDN、字体、JS。
- 页面可离线打开、可打印（已内置打印样式）。

## 页面骨架（复制现有页做模板）

每页包含：`<head>`（title/description + CSS）、`.site-header` 导航、`.page-hero` 页眉、`main > .wrap` 正文、`.site-footer`、末尾 `<script src="assets/js/main.js">`。导航与页脚在所有页面保持一致。

## 组件速查

- **KPI**：`<div class="stat"><div class="num"><span data-to="61">0</span><span class="unit">%</span></div><div class="lbl">…</div><div class="src">…</div></div>` — 数字会滚动动画。
- **条形图**：
  ```html
  <div class="chart" data-max="100" data-note="说明"
       data-chart='[{"label":"AI","value":61,"unit":"%","amber":false}]'></div>
  ```
  由 `main.js` 渲染为 CSS 条形图，进入视口时填充动画。`amber:true` 用强调色。
- **标签**：`<span class="tag insight|data|bench|action">…</span>`。
- **卡片**：`.card`，可加 `.lcol`（左色条）；可点击卡片用 `<a class="card">`。
- **提示框**：`.callout`（信息）/`.callout.warn`（警示）。
- **时间线**：`.timeline > .ti`（路线图 / 更新日志）。
- **置信度徽章**：`<span class="confidence high|med|low">高|中|低</span>`，放在来源脚注标题。

## 来源脚注（每页必备）

```html
<div class="sources">
  <h3>信息源与置信度 <span class="confidence med">中</span></h3>
  <ol><li>来源…</li><li>示意数值说明 + 指向 data/*.yaml</li></ol>
</div>
```

## 新增页面时

1. 复制最接近的现有页；
2. 改 `title`/`description`/`.page-hero`/面包屑；
3. 在 `index.html` 的对应栏目加入口；
4. 若属新趋势/标杆，先在 `data/*.yaml` 登记；
5. 更新 `CHANGELOG.md`。

## 一致性检查清单

- [ ] 导航 7 个链接齐全且高亮正确
- [ ] 图表 JSON 合法，且与 `data/indicators.yaml` 一致
- [ ] 每个数字有来源；示意值已标注
- [ ] 置信度徽章与实际相符
- [ ] 页脚 `data-year` 存在；无外部依赖
