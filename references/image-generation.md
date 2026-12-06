# 生图（按模型单价 × 张数计费）

`POST /reelflow/image` 接收 JSON，返回已托管的公网图 URL，并写入用户资产库。部分成功会返回 `partial: true` 与 `failures`；全失败返回 502（不扣费），积分不足返回 402。

```json
{
  "prompt": "画面主体、构图、风格和光线",
  "size": "1024x1536",
  "quality": "high",
  "count": 1,
  "referenceImage": "data:..."
}
```

- `size`：`1024x1024`、`1024x1536`（默认竖图）或 `1536x1024`。
- `quality`：`auto`、`low`、`medium` 或 `high`（默认）。
- `count`：1–4，每张独立计费。
- `referenceImage`：可选的参考图 data URL。

响应：`{ images: [{assetId, imageUrl, consumed}], creditsTotal, succeeded, failed, partial }`

提示词建议：明确主体、构图、风格和光线；需要多方案时一次生成 2–4 张再挑选。
