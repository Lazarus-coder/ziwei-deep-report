<div align="center">

# ziwei-deep-report · 紫微斗数深度报告生成器

> 排版只是载体——思路与内容深度才是交付物本身。

![type](https://img.shields.io/badge/type-Agent_Skill-4B5563?style=flat-square)
![engine](https://img.shields.io/badge/%E6%8E%92%E7%9B%98-iztro_2.5.0-A98746?style=flat-square)
![output](https://img.shields.io/badge/output-A4_PDF-6A2E33?style=flat-square)
![node](https://img.shields.io/badge/node-%E2%89%A518-339933?style=flat-square)

<p align="center">
  <a href="#这是什么">这是什么</a> ·
  <a href="#四个硬设计">硬设计</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#内容框架">内容框架</a> ·
  <a href="#目录结构">目录结构</a> ·
  <a href="#伦理">伦理</a>
</p>

<p align="center">出生信息 → 真太阳时校正 → 双引擎自校验排盘 → 十三章节深度文案 → 暖纸色 HTML → A4 PDF<br/>
An Agent Skill that turns birth data into a multi-school, cross-checked, anti-repetition ZWDS research report.</p>

</div>

---

## 这是什么

一条完整管线：**出生信息 → 排盘（真太阳时校正 + 自校验）→ 结构化数据 → 十三章节深度文案 → HTML → A4 PDF**。

不是"排盘然后贴几句吉凶"，而是把三合、飞星、河洛、钦天四化各派技法合参，写出一份**可核验、不跨章重复、带免责与精度声明**的研报式报告；暖纸底 / 酒红强调 / 金点缀的排版只是载体。

## 四个硬设计

- **真太阳时校正 + 子时跨日处理** —— 东经每偏离 120° 约 4 分钟；西部时辰常跨界，管线自动回退/前进公历日期（晚子时口径与 iztro / lunar-javascript 流派 1 对齐），封面自动附「跨日校正说明」。
- **双引擎自校验** —— iztro ⨯ lunar-javascript 交叉核对四柱与农历，`selfCheck` 必须全过；报告中每个星曜 / 宫位 / 四化 / 岁数只能来自 `report-data.json`，禁止口算补星。
- **反跨章重复（量化）** —— 每章结论只深讲一次、总结章只收束不重播；以 `node scripts/check-repetition.mjs content.json` 退出码 0 为准（0 对篇章 5-gram 重合 > 10%、0 组重复长句）。
- **深度技法** —— 星曜组合读法 / 四化链条（生年→大限→流年）/ 宫位结构 / 时间系统交叉（大限 ∩ 小限 ∩ 流年共振）/ 回测锚点 / 流派合参 / 每章收束句。

## 快速开始

前置：Node.js ≥ 18 · `npm install`（iztro 2.5.0 + lunar-javascript）· Google Chrome / Chromium / Edge（`CHROME_PATH` 可指定）· 城市经度自动查找为可选（依赖同级技能 `zwds-openclaw` 的经度表，`ZWDS_LONGITUDES` 可覆盖）。

```bash
# 1. 输入（以下为示意数据）
echo '{"solar_date":"1990-06-01","birth_time":"08:30","gender":"女","longitude":116.41,"city":"北京"}' > input.json

# 2. 排盘与派生数据（唯一事实源）
node scripts/build-report-data.mjs input.json > report-data.json

# 3. 撰写 content.json（Agent 的核心工作；完整 schema 见 SKILL.md）

# 4. 渲染 HTML → PDF
node render/render-report.mjs content.json report-data.json report.html
./scripts/render-pdf.sh report.html report.pdf
```

## 内容框架（十三章节）

命格总纲 → 飞星四化全盘 → 健康 / 学业 / 事业 / 财运 / 人际 / 婚姻 / 感情（七大领域统一三段式：先天定性 / 时间窗 / 可执行建议）→ 运程时间轴（八大限 + 八十流年）→ 关键人生窗口（回测核验 + 未来高置信窗）→ 综合总结 → 使用说明与免责声明。

## 关于示例

作者本地保留两套端到端示例（含真实命盘数据），**不随仓库发布**——涉及隐私，敬请理解。请以你自己经命主同意的排盘结果作为参照；`SKILL.md` 内含完整 schema 与写作规范。

## 目录结构

```
SKILL.md                        主流程：前置 / 采集 / 排盘 / 撰写 / 渲染 / QA / 伦理
scripts/build-report-data.mjs   输入 → 结构化数据（排盘 / 真太阳时 / 自校验）
scripts/check-repetition.mjs    跨章重复检查（5-gram 重合 + 重复长句）
scripts/render-pdf.sh           HTML → PDF（自动探测 Chrome）
render/render-report.mjs        content + data → 完整 HTML
render/report.css               设计系统（纸色 #FAF7F1 / 酒红 #6A2E33 / 金 #A98746）
```

## 伦理

吉凶并陈、不迎合；不断生死、不断具体日期；**只处理经命主同意的命盘**；不替代医疗 / 法律 / 财务建议；报告仅供传统文化研究与自我观察参考。