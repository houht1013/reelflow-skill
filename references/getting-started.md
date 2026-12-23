# 首次使用 / 配置

## 拿 API Key

1. 登录 https://reelflowai.app → 工作台「API Keys」→ 新建 Key（可设有效期）。
2. Key 创建后可在列表里随时复制或轮换。

## 配置

把 Key 放进环境变量（推荐写入 shell profile 或项目 `.env`，**不要**提交进 git）：

```bash
export REELFLOW_API_KEY="rf_xxx..."
```

验证连通 + 查余额（免费）：

```bash
curl -sS -H "Authorization: Bearer $REELFLOW_API_KEY" https://api.reelflowai.app/v1/account/balance
# → {"workspaceId":"…","balance":350,"available":350,"frozenBalance":0,"debtBalance":0}
```

或用本 skill 的助手脚本：`node scripts/api.mjs GET /account/balance`

## 错误对照

| 状态 | 含义 | 你该做什么 |
|---|---|---|
| 401 | Key 缺失 / 无效 / 已撤销 | 让用户到「API Keys」页重建 Key |
| 402 | 积分不足 | 告诉用户余额与本次所需，引导充值；**不要重试** |
| 403 | 账号受限 | 提示用户联系支持或检查账号状态 |
| 409 | `Idempotency-Key` 冲突（同一 Key 复用到不同请求） | 更换新的幂等键后再试 |
| 429 | 触发限流（Free 5 req/s · Pro 10 req/s · Max 30 req/s，按用户维度共享） | 稍等再试或降低并发 |
| 400 | 参数错误 | 读响应里的 message，对照 `GET https://api.reelflowai.app/v1/openapi` 修参数 |
| 502 | 上游/生成失败（未扣费） | 可重试一次；再失败则报告用户 |

## 计费速查

- 账户余额、模型清单、视频任务查询（`GET /account/balance`、`/images/models`、`/videos/models`、`/videos/tasks/{task_id}`）：**免费**。
- 原始社媒数据 API（14 平台 250+ 端点）：**0.5–2 积分/次**，成功才扣。
- AI-ready 社媒解析 / 博主聚合 / 逐字稿 / 辅助创作：通常 **1–2 积分/次**。
- AI 多模型生图（`POST /images/generations`，11 模型）：**2 积分/张起**（按所选模型与分辨率档位计费，详见 `references/image-generation.md`）。
- AI 异步生视频（`POST /videos/generations`，14 模型）：**10 积分/条起**，提交扣费、失败自动幂等退款。
- 幂等：POST 可带 `Idempotency-Key` 请求头，同 Key 重放返回缓存结果，不重复扣费。
