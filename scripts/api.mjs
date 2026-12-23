#!/usr/bin/env node
// Reelflow API 零依赖调用助手（Node ≥ 18）。
// 用法:
//   node api.mjs GET  /account/balance
//   node api.mjs GET  /images/models
//   node api.mjs GET  "/xiaohongshu/app_v2/search_notes?keyword=咖啡&page=1"
//   node api.mjs POST /social/extract '{"url":"https://v.douyin.com/iRNBho6G/","format":"markdown"}'
//   node api.mjs POST /images/generations '{"prompt":"雨后的城市街道","model":"gpt-image-2.6-flare","size":"3:4","resolution":"1k","response_format":"url"}'
// 环境变量: REELFLOW_API_KEY(必填), REELFLOW_BASE(默认 https://api.reelflowai.app/v1), REELFLOW_TIMEOUT_MS(默认 180000)

const [method, path, body] = process.argv.slice(2)
const key = process.env.REELFLOW_API_KEY
const base = (process.env.REELFLOW_BASE || 'https://api.reelflowai.app/v1').replace(/\/$/, '')
const timeoutMs = Number(process.env.REELFLOW_TIMEOUT_MS) || 180_000

if (!key) { console.error('缺少 REELFLOW_API_KEY 环境变量（见 references/getting-started.md）'); process.exit(2) }
if (!method || !path) { console.error('用法: node api.mjs <GET|POST> <path> [json-body]'); process.exit(2) }

const url = path.startsWith('http') ? path : base + (path.startsWith('/') ? path : '/' + path)
const ctrl = new AbortController()
const t = setTimeout(() => ctrl.abort(), timeoutMs) // 8K / 高清生图可能耗时 1-2 分钟，给足超时
const init = { method: method.toUpperCase(), headers: { Authorization: `Bearer ${key}` }, signal: ctrl.signal }
if (body) { init.headers['Content-Type'] = 'application/json'; init.body = body }

let res
try { res = await fetch(url, init) } catch (e) { console.error(e.name === 'AbortError' ? `请求超时（${Math.round(timeoutMs / 1000)}s）` : `网络错误：${e.message}`); process.exit(1) } finally { clearTimeout(t) }
const text = await res.text()
try { console.log(JSON.stringify(JSON.parse(text), null, 2)) } catch { console.log(text) }
if (!res.ok) {
  const hint = res.status === 402 ? '（积分不足，去 reelflowai.app 充值，勿重试）'
    : res.status === 429 ? '（触发限流，稍等再试）'
    : res.status === 401 ? '（Key 无效/过期，重建 Key）' : ''
  console.error(`\nHTTP ${res.status} ${hint}`); process.exit(1)
}
