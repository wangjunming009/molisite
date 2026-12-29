<template>
  <div class="page">
    <!-- Hero 大标题区 -->
    <section class="hero">
      <!-- 背景大图轮播: 自动切换 + 点圆点手动换 -->
      <div class="hero-bg" :style="{ backgroundImage: `url('/img/${bgs[bgIndex].name}')` }" :key="bgIndex"></div>
      <div class="hero-inner">
        <h1 class="hero-title">旧梦魔力 <span class="glow">怀旧服</span></h1>
        <p class="hero-sub">魔力宝贝 · 异世界的勇者，欢迎回家 · 经典怀旧 · 全资料开放</p>
        <div class="hero-btns">
          <el-button type="primary" size="large" round @click="download">⬇ 下载登录器</el-button>
          <el-button size="large" round class="ghost" @click="$router.push('/register')">注册账号</el-button>
        </div>
        <!-- 背景切换圆点 -->
        <div class="bg-dots">
          <span v-for="(b, i) in bgs" :key="i" class="dot"
                :class="{ active: i === bgIndex }" @click="bgIndex = i" :title="b.name"></span>
        </div>
      </div>
    </section>

    <!-- 游戏特色 -->
    <section class="block">
      <h2 class="block-title">游戏特色</h2>
      <el-row :gutter="24">
        <el-col :span="8" v-for="f in features" :key="f.title">
          <div class="feat">
            <div class="feat-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </el-col>
      </el-row>
    </section>
    <!-- 资料库入口 -->
    <section class="block">
      <h2 class="block-title">资料库</h2>
      <div class="grid6">
        <a v-for="a in entries" :key="a.label" :href="a.route" class="entry" :style="{ background: a.bg }">
          <div class="entry-icon">{{ a.icon }}</div>
          <div class="entry-label">{{ a.label }}</div>
        </a>
      </div>
    </section>

    <!-- 页脚 -->
    <footer class="footer">
      <p>© 旧梦魔力 · 魔力宝贝怀旧服 · 仅供学习交流 · 数据抓取自 93moli</p>
    </footer>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import { ref, onMounted, onBeforeUnmount } from 'vue'

// 背景大图轮播(用你放好的 5 张图, 自动 6s 一换, 点圆点手动换)
const bgs = [
  { name: '11.jpg' },
  { name: 'bg.png' },
  { name: '97b84ad5ca8ce24d056a63c7c56535bf.jpeg' },
  { name: 'rc.jpg' },
  { name: 'dc3031fab871de21e42d2f6a8758724d094cf052.jpg' },
]
const bgIndex = ref(0)
let timer = null
onMounted(() => { timer = setInterval(() => { bgIndex.value = (bgIndex.value + 1) % bgs.length }, 6000) })
onBeforeUnmount(() => { clearInterval(timer) })

const features = [
  { icon: '🧭', title: '自动寻路', desc: '按 F7 打开地图导航，输入坐标即可出发，赶路不再枯燥。' },
  { icon: '⚖️', title: '离线摆摊', desc: '摆好摊位即可下线，成交后自动结算，睡觉也能赚金。' },
  { icon: '⚔️', title: '自动战斗', desc: '随贵族等级解锁自动遇敌与满怪遇敌，挂机刷怪更省心。' },
  { icon: '📈', title: '经验加成', desc: '全服经验加成，节奏紧凑，老玩家也能快速回归。' },
  { icon: '🤝', title: '自由交易', desc: '摆摊自由买卖，物价由玩家共同决定，经济系统开放。' },
  { icon: '🛡️', title: '不卖数值', desc: '不卖装备、不卖属性，公平怀旧，靠肝靠练。' },
]

// 资料库 6 入口(统一蓝色系, 深浅错开)
const entries = [
  { label: '任务攻略', route: '/quest', icon: '📜', bg: 'linear-gradient(135deg,#1e40af,#3b82f6)' },
  { label: '宠物图鉴', route: '/pet', icon: '🐾', bg: 'linear-gradient(135deg,#0e7490,#22d3ee)' },
  { label: '装备图鉴', route: '/equip', icon: '⚔️', bg: 'linear-gradient(135deg,#1d4ed8,#60a5fa)' },
  { label: '技能大全', route: '/skill', icon: '✨', bg: 'linear-gradient(135deg,#0369a1,#38bdf8)' },
  { label: '采集地点', route: '/gathering', icon: '⛏️', bg: 'linear-gradient(135deg,#155e75,#2dd4bf)' },
  { label: '制作配方', route: '/crafting', icon: '🔧', bg: 'linear-gradient(135deg,#312e81,#6366f1)' },
]

function download() {
  // 登录器下载地址(jmmoli 官网下载页)
  window.open('https://www.jmmoli.icu/download/', '_blank')
}
</script>

<style scoped>
/* 整页 */
.page { min-height: 100vh; }

/* Hero: 整屏大图背景, 可切换轮播 */
.hero {
  position: relative; color:#fff; text-align:center; overflow:hidden;
  /* 铺满整个首屏 */
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  padding: 0 20px;
}
.hero-bg {
  position:absolute; inset:0; z-index:0;
  background-size: cover; background-position: center; background-repeat: no-repeat;
  transition: background-image .6s ease;
}
/* 深蓝遮罩 + 底部渐隐过渡到下方白底内容 */
.hero::before { content:''; position:absolute; inset:0; z-index:0; pointer-events:none;
  background:
    linear-gradient(to bottom, rgba(8,20,60,.35) 0%, rgba(8,20,60,.5) 55%, rgba(241,245,249,.9) 96%, #f8fafc 100%);
}
.hero-inner { position: relative; z-index: 1; padding: 40px 0; }
.hero-title {
  font-size: 58px; margin: 0 0 14px; font-weight: 800; letter-spacing: 2px;
  text-shadow: 0 4px 18px rgba(0,0,0,.6);
}
.hero-title .glow {
  background: linear-gradient(90deg,#7dd3fc,#38bdf8,#2563eb);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.hero-sub { color: #cfe3ff; font-size: 18px; margin: 0 0 32px; }
.hero-btns .ghost { margin-left: 14px; background: rgba(255,255,255,.10); color: #fff; border-color: rgba(255,255,255,.4); }
/* 主按钮: 蓝色系 */
.hero-btns :deep(.el-button--primary) { background:#2563eb; border-color:#2563eb; }
.hero-btns :deep(.el-button--primary:hover) { background:#1d4ed8; border-color:#1d4ed8; }
/* 背景切换圆点 */
.bg-dots { display:flex; justify-content:center; gap:10px; margin-top:40px; }
.bg-dots .dot { width:11px; height:11px; border-radius:50%; background:rgba(255,255,255,.35); cursor:pointer; transition:all .3s; }
.bg-dots .dot.active { background:#38bdf8; transform:scale(1.3); box-shadow:0 0 10px #38bdf8; }

/* 通用区块 */
.block { max-width: 1080px; margin: 0 auto; padding: 52px 20px; }
.block-title {
  font-size: 26px; color:#1e40af; text-align:center; margin: 0 0 30px; position:relative;
}
.block-title::after { content:''; display:block; width:48px; height:3px; background:#2563eb; margin:10px auto 0; border-radius:2px; }

/* 特色卡片 */
.feat {
  background:#fff; border-radius:14px; padding:26px 20px; text-align:center;
  box-shadow:0 6px 18px rgba(30,64,175,.10); transition: transform .2s, box-shadow .2s; border:1px solid #dbeafe;
}
.feat:hover { transform: translateY(-6px); box-shadow:0 14px 30px rgba(30,64,175,.20); }
.feat-icon { font-size:40px; margin-bottom:12px; }
.feat h3 { margin:0 0 8px; color:#1e40af; font-size:18px; }
.feat p { margin:0; color:#64748b; font-size:14px; line-height:1.7; }

/* 资料库 6 入口(统一蓝色系渐变) */
.grid6 { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; }
.entry {
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  color:#fff; text-decoration:none; border-radius:14px; padding:30px 10px;
  box-shadow:0 6px 16px rgba(30,64,175,.22); transition:transform .2s, box-shadow .2s;
}
.entry:hover { transform: translateY(-5px); box-shadow:0 14px 28px rgba(30,64,175,.35); }
.entry-icon { font-size:34px; margin-bottom:10px; }
.entry-label { font-size:16px; font-weight:600; }

/* 页脚 */
.footer { text-align:center; color:#94a3b8; padding:28px 16px; background:#f1f5f9; font-size:13px; }

@media (max-width:768px){
  .grid6 { grid-template-columns:repeat(2,1fr); }
  .hero-title { font-size:40px; }
}
</style>
