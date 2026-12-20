import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const [width, height, prefix, ...ids] = process.argv.slice(2)
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9333',
  '--user-data-dir=/tmp/ezy-chrome-cdp', `--window-size=${width},${height}`, 'about:blank',
])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
await sleep(1500)
const targets = await (await fetch('http://127.0.0.1:9333/json')).json()
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id) }
})
const send = (method, params = {}) => new Promise((r) => { id += 1; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })) })
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value

await send('Emulation.setDeviceMetricsOverride', { width: +width, height: +height, deviceScaleFactor: 1, mobile: +width < 768 })
await send('Page.navigate', { url: 'http://localhost:3123/' })
await sleep(4000)
await evaluate(`(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 250)) } scrollTo(0, 0) })()`)
await sleep(6000)

if (process.env.CLICK) {
  await evaluate(`document.querySelector('[aria-label="${process.env.CLICK}"]').click()`)
  await sleep(10000)
  const shot = await send('Page.captureScreenshot', { format: 'png' })
  writeFileSync(`${prefix}-lightbox.png`, Buffer.from(shot.data, 'base64'))
}

for (const target of ids) {
  const rect = await evaluate(`(() => { const r = document.getElementById('${target}').getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: ${width}, height: Math.min(r.height, 4000), scale: 1 } })()`)
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: rect })
  writeFileSync(`${prefix}-${target}.png`, Buffer.from(shot.data, 'base64'))
  console.log(target, rect)
}
ws.close()
chrome.kill()
