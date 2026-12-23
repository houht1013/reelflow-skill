<p align="center">
  <a href="https://reelflowai.app"><img src="assets/banner.svg" alt="Reelflow Skill — 让 AI 读懂社媒数据并生成图片与视频" width="100%"></a>
</p>

<p align="center">
  <a href="https://reelflowai.app"><img src="https://img.shields.io/badge/官网-reelflowai.app-1E5EFF?style=flat-square" alt="官网"></a>
  <a href="https://reelflowai.app/docs/api"><img src="https://img.shields.io/badge/API_文档-267_端点-0B63F6?style=flat-square" alt="API 文档"></a>
  <img src="https://img.shields.io/badge/Claude_Code_%7C_Codex_%7C_Cursor-兼容-0F172A?style=flat-square" alt="兼容">
  <img src="https://img.shields.io/badge/依赖-零-16a34a?style=flat-square" alt="零依赖">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-64748b?style=flat-square" alt="MIT"></a>
</p>

<p align="center">
  <b>把 <a href="https://reelflowai.app">Reelflow</a> 装成你 AI Agent 的技能</b><br>
  14 平台社媒数据与 AI-ready 解析 · 辅助创作 · <b>11 模型生图（最高 8K）</b> · <b>14 模型生视频</b> · 图床 —— 一把 Key 全打通
</p>

---

## 装它之前，你得这样干

```
打开网页 → 找端点文档 → 复制 curl → 填参数 → 调试鉴权 → 清洗杂乱 JSON → 手动整理
```

## 装完之后

> **你**：解析这条抖音/YouTube 视频并提取口播逐字稿，再按爆款结构改写成小红书图文，配一张 3:4 杂志风封面图
>
> **Agent**：*（自动调用社媒解析、逐字稿、改写与多模型生图 API）* 逐字稿、改写稿与封面直链都整理好了——

一句话的事。不用翻端点，不用查参数，不用碰鉴权。

<p align="center"><img src="assets/flow.svg" alt="工作流：你说一句话 → Agent 读 SKILL.md → 调 Reelflow API → 图片与数据回到对话" width="100%"></p>

## 能做什么

| 你说 | 它干 |
|---|---|
| 「把这条抖音 / 小红书 / YouTube / B站链接解析成 Markdown」 | 调 `POST /social/extract`，8 平台统一输出低噪声 AI Markdown |
| 「拉一下这个博主的近期作品和视频口播逐字稿」 | 调 `/social/creator` 与 `/social/transcript`（官方字幕优先，无则异步 ASR） |
| 「拆解这条爆款结构，帮我改写成小红书干货贴」 | 调 `/create/analyze`、`/create/rewrite`、`/create/topics` |
| 「用 GPT Image 2.6 或 Nano Banana 3 生成 3:4 海报 / 8K 高清图」 | 调 `POST /images/generations`，11 个前沿生图模型任选，支持最多 6 张参考图 |
| 「用 Seedance / Veo / Kling / Wan 生成一段 5 秒 720p 视频」 | 调 `POST /videos/generations` + 轮询 `/videos/tasks/{task_id}`，失败自动退款 |
| 「查小红书『手冲咖啡』热帖或抖音热榜」 | 覆盖 14 平台 250+ 原始社媒数据端点，实时拉取公开数据 |
| 「把这张本地图传到图床换公网直链」 | 调 `POST /images/host`，托管至公网 CDN 并写入资产库 |
| 「先看看我还剩多少积分」 | 调 `GET /account/balance`（免费） |

覆盖 **小红书 / 抖音 / TikTok / Bilibili / 快手 / 微博 / 微信视频号 / 微信公众号 / 知乎 / YouTube / X (Twitter) / Instagram / Threads / Reddit**，共 **267 个端点**，一把 Key、同一钱包全打通。完整清单见 [API 文档](https://reelflowai.app/docs/api)。

## 三步开始

### 1. 安装

```bash
npx skills add houht1013/reelflow-skill
```

<details>
<summary>手动安装（或安装到指定项目）</summary>

```bash
# Claude Code（全局）
git clone https://github.com/houht1013/reelflow-skill.git ~/.claude/skills/reelflow

# Codex（全局）
git clone https://github.com/houht1013/reelflow-skill.git ~/.codex/skills/reelflow

# 只给当前项目（按你的 Agent 换目录，如 .claude/skills、.codex/skills）
git clone https://github.com/houht1013/reelflow-skill.git .claude/skills/reelflow
```

> `npx skills add` 会自动检测本机已装的 Agent（Claude Code / Codex / Cursor 等）并询问安装位置。

</details>

### 2. 拿 Key

去 [reelflowai.app](https://reelflowai.app/zh-CN/reelflow/api-keys) 注册并创建 API Key，然后：

```bash
export REELFLOW_API_KEY="rf_your_api_key"
```

写进 `~/.zshrc` / `~/.bashrc` 就一劳永逸。

### 3. 直接说话

```
用 reelflow 解析这条链接并总结核心观点：https://v.douyin.com/iRNBho6G/
用 reelflow 的 gpt-image-2.6-flare 生成一张 3:4 手冲咖啡杂志封面
用 reelflow 查小红书「露营」的热门笔记
先查一下我的 reelflow 积分余额
```

Agent（Claude Code / Codex / Cursor 等）会自动读取 `SKILL.md` 判断该调用哪个接口与参数。

## 透明计费（USD 统一积分）

| 能力 | 单价 |
|---|---|
| 余额 / 模型清单 / 视频任务查询 | **免费** |
| 原始社媒数据 API（14 平台 250+） | 0.5–2 积分 / 次 |
| AI-ready 社媒解析 / 博主 / 逐字稿 / 辅助创作 | 1–2 积分 / 次 |
| AI 多模型生图（11 模型，含 GPT Image 2.6 与 Nano Banana 3） | 2 积分 / 张起 |
| AI 异步生视频（14 模型） | 10 积分 / 条起 |
| 图床托管（公网直链） | 1 积分 / 次 |
| **失败请求与任务** | **0 积分（不扣费 / 自动退款）** |

按量充值 $5 起（350 积分，365 天有效），无强制订阅；Pro / Max 套餐按需提供更高并发与低至 7 折消耗折扣。详见 [定价页](https://reelflowai.app/zh-CN/pricing)。余额不足返回 `402`，Agent 会提示充值而不会盲目重试。

## 仓库里有什么

| 文件 | 作用 |
|---|---|
| `SKILL.md` | 主入口，Agent 读它决定何时调用与高频命令速查 |
| `references/getting-started.md` | 配 Key、连通性测试、错误码与计费速查 |
| `references/image-generation.md` | 11 个生图模型（含 GPT Image 2.6 Flare/Sunburst、Nano Banana 3 8K）、分辨率与参考图用法 |
| `references/image-host.md` | 图床上传（base64 / multipart）与外链说明 |
| `references/xhs-data.md` | 小红书原始数据端点用法 |
| `scripts/api.mjs` | 零依赖调用助手（Node ≥ 18，默认 180s 超时） |

参数细节始终以 `GET https://api.reelflowai.app/v1/openapi` 为准 —— Skill 只放高频用法，避免文档与实现漂移。

## 更喜欢 MCP？

Skill 使用开放 Agent Skills 格式，Claude Code / Codex / Cursor 等都能装。你也可以直连原生 **Streamable HTTP MCP**（内置 9 项核心工具，同源同计费）：

```bash
# Claude Code
claude mcp add --transport http reelflow https://api.reelflowai.app/mcp \
  --header "Authorization: Bearer $REELFLOW_API_KEY"
```

```toml
# Codex（~/.codex/config.toml）
[mcp_servers.reelflow]
url = "https://api.reelflowai.app/mcp"
bearer_token_env_var = "REELFLOW_API_KEY"
```

Cursor 及其他 MCP 客户端配置同理。也可以直接用 `curl` 调用 REST API，三种形态任选，详见 [接入文档](https://reelflowai.app/docs/api)。

## 常见问题

<details>
<summary>Agent 没有自动调用怎么办？</summary>

先确认 skill 装对了位置（如 `~/.claude/skills/reelflow/SKILL.md` 或 `~/.codex/skills/reelflow/SKILL.md` 存在），再在提示里明确带上「reelflow」这个词。Agent 是按 `SKILL.md` 的 description 匹配的。

</details>

<details>
<summary>报 401 / 403</summary>

通常是 `REELFLOW_API_KEY` 未设置或已失效。运行 `echo $REELFLOW_API_KEY` 检查；新开终端需重新 source，详见 `references/getting-started.md`。

</details>

<details>
<summary>数据是实时的吗？</summary>

是直连平台实时公开数据，非离线缓存，仅覆盖公开可见内容。

</details>

---

<p align="center">
  <a href="https://reelflowai.app"><b>reelflowai.app</b></a> ·
  <a href="https://reelflowai.app/docs/api">API 文档</a> ·
  <a href="https://reelflowai.app/zh-CN/reelflow/api-keys">获取 API Key</a> ·
  <a href="https://reelflowai.app/zh-CN/pricing">定价</a> ·
  <a href="https://reelflowai.app/llms.txt">llms.txt</a>
</p>

<p align="center"><sub>MIT License · 本仓库由 Reelflow 主仓库单向同步，请勿直接提交改动</sub></p>
