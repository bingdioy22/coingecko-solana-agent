# CoinGecko 长尾代币研究解释 Agent — 报告模板（2026-12-10 定稿草案）

用途：API 访问邮件确认后，按此模板接 CoinGecko 数据生成英文研究报告。
红线：只解释、不荐币、不预测涨跌、不下单、不交任何费用。密钥不进聊天、不进公开仓库。
时间：项目提交截止已核实为 2026-12-15 23:59 UTC = 2026-12-16 07:59（北京时间），
两个记录是同一时刻（2026-12-10 上午查 Superteam 任务页及 Long Tail Builder Kit）。
安全目标：**2026-12-15 下午（北京时间）前完成提交**，留出余量。

## 输入

- 代币名称或符号（用户输入）
- 可选：想重点了解的问题（如「流动性怎么样」）

## 数据字段（接 API 时逐项核对字段名与权限，以 CoinGecko 文档为准）

| 报告位置 | 需要的数据 | 拿不到时怎么写 |
|---|---|---|
| Overview | 名称、符号、所属分类、简介 | 写 "Not available in CoinGecko data" 并列入待核实 |
| Market snapshot | 市值、市值排名、流通量、总供应量 | 缺哪项标哪项，不估算、不编造 |
| Liquidity & volume | 24h 成交量、成交量/市值比 | 只报事实数字和比值，不下「能买/不能买」结论 |
| Recent movement | 24h / 7d / 30d 价格变化、区间高低点 | 只描述发生了什么，不预测接下来 |
| Risk flags | 见下方规则 | 无触发项时写 "No flags triggered by these checks" |
| What to verify next | 上面所有缺失/异常项自动汇总 | 给出核实清单，不给买卖建议 |

## Risk flags 规则（只做事实提示，阈值是提示线不是结论）

1. 24h 成交量 / 市值 < 1% → "Thin trading relative to market size"
2. 流通量 / 总供应量 < 50% → "Less than half of total supply is circulating"
3. 24h 价格变化绝对值 > 20% → "Sharp short-term price movement"
4. 市值排名靠后或无排名 → "Long-tail asset: limited market coverage"
5. 关键字段缺失（简介/供应量/成交量）→ "Incomplete public data"

每条 flag 后面固定跟一句：`This is a factual observation, not a recommendation.`

## 英文报告骨架

```markdown
# {Token Name} ({SYMBOL}) — Research Brief

## Overview
{what it is, category, one-paragraph plain-English summary}

## Market snapshot
- Market cap: {value} (rank #{rank})
- Circulating supply: {value} of {total} total

## Liquidity & volume
- 24h volume: {value}
- Volume / market cap: {ratio}%

## Recent movement
- 24h: {x}% · 7d: {x}% · 30d: {x}%
- This section describes what happened; it does not predict what happens next.

## Risk flags
- {triggered flags, or "No flags triggered by these checks."}

## What to verify next
- {missing data and open questions}

---
Research and explanation only. No trading, no price predictions,
no buy/sell recommendations. Data: CoinGecko.
```

## 示例（占位数字，非真实代币，仅示意版式）

> # Example Token (EXM) — Research Brief
> Overview: A long-tail token in the {category} category. …
> Market snapshot: Market cap $X (rank #Y); circulating supply A of B total.
> Liquidity & volume: 24h volume $Z; volume/market cap 0.6%.
> Risk flags: Thin trading relative to market size. This is a factual observation, not a recommendation.

接通 API 后用 2–3 个真实长尾代币替换示例，截图作为提交材料。

## 提交前清单（12 月 13–15 日逐项勾）

- [ ] API 邮件已确认、数据接通（用户只回「到了/没到」，密钥不经聊天）
- [ ] 2–3 份真实示例报告生成并截图
- [ ] 英文提交文案按实测结果定稿（骨架见《coingecko-hackathon-项目方案与提交稿.md》）
- [ ] 公开 GitHub 仓库建好（密钥不进仓库）、演示链接可打开
- [ ] 3 分钟内演示视频录好并上传（YouTube/Loom/X，链接公开可看）
- [ ] 项目使用 Solana 的部分在 README 写清（任务页要求）
- [ ] 完整包发用户确认后，12 月 15 日下午（北京时间）前提交（截止 12 月 15 日 23:59 UTC）
- [ ] 收款钱包由用户自己建，助手不碰助记词/私钥
