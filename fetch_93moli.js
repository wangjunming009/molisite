// fetch_93moli.js  —— 把 93moli 的装备图鉴(4299条)抓下来, 存进 public/data/equip.json
// 你不用我帮你抓, 在你自己电脑上跑这条就行:
//   1) 把这个文件放到 D:\molisite\fetch_93moli.js
//   2) 在你那个能 npm 的终端里:
//      cd D:\molisite
//      node fetch_93moli.js
//   3) 抓完会生成 public/data/equip.json, 然后:
//      git add .
//      git commit -m "fill equip data from 93moli"
//      git push
// 就上线了。

const fs = require('fs')
const path = require('path')

const BASE = 'https://www.93moli.com.co/api/equip/list'

async function grabPage(p) {
  const r = await fetch(`${BASE}?page=${p}&per=12`)
  return r.json()
}

async function main() {
  // 第一页拿总数/页数
  const first = await grabPage(1)
  if (!first.ok) { console.error('接口不对:', JSON.stringify(first).slice(0,200)); return }
  const pages = first.pages || 359
  console.log(`开始抓装备图鉴: 共 ${first.total} 条, ${pages} 页...`)

  const all = [...(first.items || [])]
  for (let p = 2; p <= pages; p++) {
    // 5 个并发, 快又不打爆
    const end = Math.min(p + 4, pages)
    const chunk = []
    for (let x = p; x <= end; x++) {
      try { const j = await grabPage(x); if (j.ok && j.items) chunk.push(...j.items) }
      catch (e) { console.error('页', x, '失败:', e.message) }
    }
    all.push(...chunk)
    p = end + 1
    if (p % 40 === 1) console.log(`  进度 页${p-1}/${pages}  已抓 ${all.length}`)
  }

  // 映射成你要的字段
  const map = it => ({
    id: (it.ref || '').replace('material-', ''),
    name: it.name, level: it.lv, type: it.type, cat: it.cat, sub: it.sub,
    attrs: { atk: it.atk || [0,0], def: it.def || [0,0], agi: it.agi || [0,0], dur: it.dur || [0,0] },
    price: it.price || 0, from: '93moli 图鉴',
  })
  const seen = new Set()
  const out = all.map(map).filter(x => { if (!x.id || seen.has(x.id)) return false; seen.add(x.id); return true })

  const dir = path.join(__dirname, 'public', 'data')
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, 'equip.json')
  fs.writeFileSync(file, JSON.stringify(out, null, 1))
  console.log(`完成! 抓到 ${out.length} 条 -> ${file}`)
}

main().catch(e => { console.error('出错:', e); process.exit(1) })
