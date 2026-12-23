---
name: reelflow
description: 用 Reelflow 开放 API（reelflowai.app）读取 14 平台社媒数据与 AI-ready 链接解析、进行多模型 AI 生图与异步 AI 视频生成，以及图床托管换取公网直链。当用户要解析社媒链接、查小红书/抖音/TikTok/YouTube/X 等平台数据、生成图片或视频、上传图床，或提到 Reelflow API 时使用。需要 REELFLOW_API_KEY。
---

# Reelflow — 社媒数据与多模态生成 API（Agent 接口）

Reelflow 是「让 AI 读懂社媒数据」的开放 API 平台，在同一把 Key 与统一 USD 积分钱包下提供：
1. **AI-ready 万能社媒链接解析与逐字稿**：
   - `POST /social/extract`（支持 8 平台：抖音 / 小红书 / X / TikTok / 公众号 / YouTube / Bilibili / Instagram，输出统一 JSON 或高信噪比 Markdown）
   - `POST /social/creator`（抖音 / 小红书 / X 博主档案与近期作品聚合）
   - `POST /social/transcript` + `GET /social/transcript/{task_id}`（官方 SRT 字幕直出，无则异步 ASR 逐字稿）
2. **14 平台 250+ 原始社媒数据端点**：小红书 / 抖音 / TikTok / YouTube / X / Instagram / B 站 / 公众号等
3. **自媒体辅助创作 API**：`POST /create/analyze`（爆款拆解）、`POST /create/rewrite`（多平台改写）、`POST /create/topics`（选题生成）、`POST /create/prompt-polish`（生图/生视频提示词润色）
4. **统一多模型生图**：`GET /images/models` + `POST /images/generations`（11 模型：GPT Image 2.6 Flare / Sunburst、Nano Banana 3 最高 8K、Seedream 5.0 等 + 参考图生图）
5. **统一多模型异步视频生成**：`GET /videos/models` + `POST /videos/generations` + `GET /videos/tasks/{task_id}`（14 模型，失败自动退款）
6. **图床托管**：`POST /images/host`（换取公网直链并写入资产库）

## 必读要点

- **鉴权**：所有请求携带 `Authorization: Bearer $REELFLOW_API_KEY`，Base URL：`https://api.reelflowai.app/v1`。未配置 Key 时先读 `references/getting-started.md`。
- **计费**（工作区积分，失败不扣费）：
  - 账户余额与模型清单查询（`GET /account/balance`、`GET /images/models`、`GET /videos/models`、`GET /videos/tasks/{task_id}`）：**免费**
  - 原始社媒数据端点：**0.5–2 积分/次**；万能链接解析 `POST /social/extract`：**2 积分/次**
  - 图片生成：按所选模型与分辨率档位计费（默认 `gpt-image-2` 3 积分/张；`gpt-image-2.6-flare` 4 积分起、`nano-banana-3` 5 积分起，最高 8K）
  - 异步视频生成：提交时按模型/时长/分辨率扣费，任务失败自动幂等退款
  - 遇到 `402` 表示余额不足，直接提示用户充值，**不要重试**
- **参数以实时 OpenAPI 为准**：`GET https://api.reelflowai.app/v1/openapi` 返回全部最新端点与 schema。
- `scripts/api.mjs` 是零依赖调用助手（Node ≥ 18）：`node scripts/api.mjs GET /account/balance`，也可以直接用 curl。
- **支持 MCP 原生接入**（Claude Code / Cursor / Codex）：
  `claude mcp add --transport http reelflow https://api.reelflowai.app/mcp --header "Authorization: Bearer $REELFLOW_API_KEY"`
  内置 9 项工具：`extract_social_post`、`list_endpoints`、`call_endpoint`、`list_image_models`、`generate_image`、`list_video_models`、`generate_video`、`get_video_task`、`host_image`。

## 高频命令速查

```bash
# 1. 万能社媒链接解析（8 平台，返回 AI-ready Markdown）
node scripts/api.mjs POST /social/extract '{"url":"https://www.bilibili.com/video/BV1xx411c7mD","format":"markdown"}'

# 2. 博主主页档案与近期作品 / 视频口播逐字稿
node scripts/api.mjs POST /social/creator '{"url":"https://x.com/OpenAI","format":"markdown"}'
node scripts/api.mjs POST /social/transcript '{"url":"https://v.douyin.com/iRNBho6G/","format":"markdown"}'

# 3. 爆款拆解 / 多平台改写 / 选题生成 / 提示词润色
node scripts/api.mjs POST /create/analyze '{"url":"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}'
node scripts/api.mjs POST /create/rewrite '{"content":"核心素材...","target_platform":"xiaohongshu"}'
node scripts/api.mjs POST /create/prompt-polish '{"idea":"雨夜东京街头孤独咖啡馆","target":"video"}'

# 4. 查看图像/视频模型清单（免费）
node scripts/api.mjs GET /images/models
node scripts/api.mjs GET /videos/models

# 5. 多模型文生图（返回公网直链，支持 resolution 1k/2k/4k/8k）
node scripts/api.mjs POST /images/generations '{"prompt":"极简主义建筑光影","model":"gpt-image-2.6-flare","size":"3:4","resolution":"1k","response_format":"url"}'
node scripts/api.mjs POST /images/generations '{"prompt":"清晨雪山湖泊倒影，写实摄影","model":"nano-banana-3","size":"16:9","resolution":"8k","response_format":"url"}'

# 6. 提交异步视频任务 + 查询结果
node scripts/api.mjs POST /videos/generations '{"prompt":"雨夜东京街头镜头缓慢推进","model":"seedance-2.0-mini","duration":5,"aspect_ratio":"16:9","resolution":"720p"}'
node scripts/api.mjs GET /videos/tasks/<task_id>
```

## 按任务读参考

| 用户要做… | 读 |
|---|---|
| 配置 API Key / 首次使用 / 401 排查 | `references/getting-started.md` |
| 生图（多模型、尺寸比例、参考图） | `references/image-generation.md` |
| 图床：上传本地或生成的图片，换可外链公网直链 | `references/image-host.md` |
| 查小红书数据（搜笔记/热榜/评论/用户/话题/蒲公英博主） | `references/xhs-data.md` |
| 查抖音 / TikTok / YouTube / X 等平台数据 | 直接查 `GET /api/v1/openapi`，用法与小红书数据同构 |

**定位参考文件**：以上路径相对于本 `SKILL.md` 所在目录。若当前 Agent 未注入 skill 目录，可先查找：`find ~/.claude ~/.codex .claude .codex -name SKILL.md -path '*reelflow*' 2>/dev/null`。
