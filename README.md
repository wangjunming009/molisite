# 魔力CGM 官网 (Vue + Vite)

## 这是什么
一个 Vue 3 游戏官网骨架，复刻 93moli 那种"首页 + 资料页 + 注册"的形态。
数据层走"静态 JSON"（`public/data/*.json`），以后要动态就换后端 API，前端结构不变。

## 文件说明
```
index.html          入口
vite.config.js      构建配置
package.json        依赖
public/data/        静态数据(从 cgmsv 库导出的 json)
  collect.json      魔力图鉴 (web_mocollect_book)
  mapshop.json      地图商城 (web_map_shop)
src/
  main.js           入口: 挂 Vue + 路由 + Element Plus
  App.vue           顶层: 导航 + router-view
  router/index.js   路由(hash 路由, 静态托管最省事)
  views/
    Home.vue        首页(特色卡片 + 下载按钮)
    Collect.vue     魔力图鉴(读 data/collect.json)
    MapShop.vue     地图商城(读 data/mapshop.json)
    Register.vue    注册(表单骨架, 后端 API 没通前先跑界面)
```

## 怎么跑

### 1. 装 Node.js (如果还没有)
去 https://nodejs.org 下 LTS 版装完, 重开终端, `node -v` 有版本号就行。

### 2. 安装依赖 + 本地预览
```powershell
cd moli-site
npm install
npm run dev
```
浏览器开 `http://localhost:5173`。

### 3. 构建
```powershell
npm run build
```
产物在 `dist/` 目录 —— **这就是丢 Cloudflare Pages / GitHub Pages 托管的东西**。

## 部署到 Cloudflare Pages (免费, 贴合你现有方案)

1. 把整个 `moli-site` 仓库推到 GitHub。
2. 登录 Cloudflare → 左侧 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
   - 选你的仓库
   - 构建命令: `npm run build`
   - 构建输出目录: `dist`
   - 安装命令: `npm install`
3. 部署完, Cloudflare 给你一个 `https://moli-site.pages.dev` 子域(或绑你自己的域名)。

**关键**：Cloudflare Pages 只托管**静态文件**(build 出来的 `dist/`)。你 Vue 里那些"动态数据"目前是**读本地 JSON**(方案 A)，
所以**完全不用装后端**就能跑。

## 以后要"动态数据"（接 cgmsv 数据库）怎么升级

现在前端是读 `public/data/*.json`。等哪天你要"实时查数据库"：
1. 写一个**后端 API 服务**(Node/Go/PHP, 读你 cgmsv 的 `web_` 表)
2. 部署到一台**公网可达**的机器(可以是你 cgmsv 那台, 或另开一台)
3. 前端把 `fetch('/data/collect.json')` 换成 `axios.get('/api/collect')`
4. Cloudflare 反代 `/api/*` 到那台公网机器

**结构不用动**：路由、页面、组件都不变，只是数据从"JSON"换成"API"。这就是"往动态方向延伸"的意思。

## 数据怎么从 cgmsv 库导成 JSON

用宝塔 phpMyAdmin 连你 cgmsv 库, 对每张 `web_` 表:
1. 右键表 → "生成 SQL 查询" / 或 `SELECT * FROM web_mocollect_book`
2. 结果集导出为 CSV
3. 写个简单脚本(或 Python 一行) 把 CSV 转 JSON 数组, 丢到 `public/data/collect.json`

或者更省事：
```sql
-- 在 mysql 客户端里直接跑, 把结果复制粘贴成 json
SELECT * FROM web_mocollect_book WHERE enabled=1;
```

---

**下一步你该做的**：
1. 装 Node.js(没装的话)
2. `npm install && npm run dev` 跑起来看看
3. 跑起来后告诉我, 我接着帮你:
   - 写"从 cgmsv 库导出 JSON"的脚本
   - 加你真正要的页面(任务攻略/宠物图鉴/装备/排行/采集点)
   - 配 Cloudflare Pages 部署
   - 接后端 API(要动态时)
