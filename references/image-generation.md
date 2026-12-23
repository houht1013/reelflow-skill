# 多模型 AI 生图与参考图编辑

统一开放接口：`GET /images/models`（免费查询可用模型、分辨率与倍率）与 `POST /images/generations`（文生图 / 多图参考编辑，兼容 OpenAI 路径）。失败或 4xx/5xx 不扣费，积分不足返回 `402`。

## 1. 查询实时模型清单（免费）

```bash
node scripts/api.mjs GET /images/models
```

## 2. 当前可用模型（11 个）

| `model`（code） | 显示名 | 基准单价（1K） | 支持分辨率与倍率 | 说明 |
|---|---|---|---|---|
| `gpt-image-2` | GPT Image 2 | 3 积分 | `1k` / `2k` / `4k`（×1） | 默认模型，综合稳定 |
| `gpt-image-2.6-flare` | GPT Image 2.6 Flare | 4 积分 | `1k` ×1 / `2k` ×2 / `4k` ×3 | 2.6 速度优先版，适合快速迭代 |
| `gpt-image-2.6-sunburst` | GPT Image 2.6 Sunburst | 5 积分 | `1k` ×1 / `2k` ×2 / `4k` ×3 | 2.6 细节与编辑一致性优先，适合文字与多轮精修 |
| `nano-banana-3` | Nano Banana 3 | 5 积分 | `1k` / `2k` / `4k` ×1 / **`8k` ×1.6（8 积分）** | 支持最高 8K 与多图参考 |
| `gemini-3.1-flash-image` | Nano Banana 2 | 5 积分 | `1k` / `2k` / `4k`（×1） | 响应快，通用出图 |
| `z-image-turbo` | Z-Image Turbo | 2 积分 | `1k` / `2k`（×1） | 极速低价；**不支持参考图** |
| `seedream-4.5` | Seedream 4.5 | 5 积分 | `2k` / `4k`（×1） | 2K 原生，适合海报与写实 |
| `seedream-5.0-lite` | Seedream 5.0 Lite | 5 积分 | `2k` / `4k`（×1） | 5.0 轻量版 |
| `seedream-5.0-pro` | Seedream 5.0 Pro | 8 积分 | `1k` / `2k`（×1） | 5.0 旗舰高质感 |
| `qwen-image-3.0` | Qwen Image 3.0 | 5 积分 | `1k` / `2k`（×1） | 中文文字与海报排版强 |
| `flux-2-pro` | FLUX.2 Pro | 7 积分 | `1k` / `2k` / `4k`（×1） | 摄影质感强 |

> 具体模型清单与实时单价始终以 `GET /images/models` 返回为准。

## 3. 请求参数（`POST /images/generations`）

```json
{
  "prompt": "极简杂志风手冲咖啡指南封面，暖白纸质纹理，自然窗光",
  "model": "gpt-image-2.6-flare",
  "size": "3:4",
  "resolution": "1k",
  "quality": "high",
  "reference_images": ["https://example.com/ref.png"],
  "response_format": "url"
}
```

- `prompt`（必填）：画面描述或编辑指令，支持中文与英文。
- `model`（可选）：模型 `code`，不传默认 `gpt-image-2`。
- `size`（可选）：宽高比（如 `1:1` / `3:4` / `4:3` / `16:9` / `9:16` / `21:9` / `auto`）或像素尺寸（如 `1024x1024` / `1024x1536` / `1536x1024`），自动适配模型比例规则。
- `resolution`（可选）：`1k` / `2k` / `4k` / `8k`（大小写不敏感，仅模型支持的档位生效；`8k` 仅 `nano-banana-3` 支持）。
- `quality`（可选）：`auto` / `low` / `medium` / `high` / `xhigh` / `max`（默认 `high`）。
- `reference_images`（可选）：参考图数组，支持公网 HTTP(S) URL 或图片 data URL，最多 6 张（适合图生图、换背景、风格迁移）。
- `response_format`（可选）：默认路径支持 `url` 或 `b64_json`；指定 `model` / `resolution` / `reference_images` 时统一自动托管到公网 CDN 并返回持久直链 URL。

## 4. 响应示例

```json
{
  "created": 1796580000,
  "model": "gpt-image-2.6-flare",
  "data": [
    {
      "url": "https://cdn.example.com/reelflow/images/xxx.png",
      "asset_id": "ast_..."
    }
  ],
  "credits_charged": 4
}
```

## 5. 常用命令

```bash
# 使用 GPT Image 2.6 Flare 快速出图（3:4 竖图，1K = 4 积分）
node scripts/api.mjs POST /images/generations '{"prompt":"手冲咖啡极简海报，暖白纸质纹理","model":"gpt-image-2.6-flare","size":"3:4","resolution":"1k","quality":"high","response_format":"url"}'

# 使用 Nano Banana 3 生成 8K 高清图（8 积分）
node scripts/api.mjs POST /images/generations '{"prompt":"清晨雪山湖泊倒影，电影级写实摄影","model":"nano-banana-3","size":"16:9","resolution":"8k","response_format":"url"}'

# 使用 GPT Image 2.6 Sunburst 带参考图精细编辑
node scripts/api.mjs POST /images/generations '{"prompt":"将图中背景替换为木质咖啡馆桌面，保留产品包装与文字","model":"gpt-image-2.6-sunburst","reference_images":["https://example.com/product.png"],"size":"auto","resolution":"2k","quality":"high"}'
```
