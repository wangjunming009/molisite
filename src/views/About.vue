<template>
  <div class="page about">
    <h1 class="page-title">关于旧梦魔力</h1>

    <section class="card">
      <h2>📖 这是什么</h2>
      <p>
        <strong>旧梦魔力</strong> 是一款基于《魔力宝贝》(Cross Game Master) 客户端的<strong>怀旧私服</strong>，
        由一群老玩家自发维护。我们保留了经典版本的核心玩法与资料数据，
        在保留情怀的同时，对服务端做了现代化改造（Web 官网、数据库管理、自动化工具等），
        让老玩家能更低门槛地回到那个异世界。
      </p>
    </section>

    <section class="card">
      <h2>🎮 游戏特色</h2>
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

    <section class="card">
      <h2>📊 资料库说明</h2>
      <p>
        站内「任务攻略 / 宠物图鉴 / 装备图鉴 / 技能大全 / 采集地点 / 制作配方」等页面，
        数据抓取自 <a href="https://www.93moli.com.co" target="_blank" rel="noopener">93moli</a> 等公开资料站，
        并经过整理后以静态 JSON 形式提供。目前资料仍在持续补全中，
        如发现数据有误欢迎通过下方联系方式反馈。
      </p>
    </section>

    <section class="card">
      <h2>⚖️ 声明</h2>
      <p>
        本站仅供学习交流与怀旧使用，不用于任何商业用途。
        《魔力宝贝》客户端及相关资料版权归原权利人所有，本站不对游戏客户端本身承担责任。
      </p>
    </section>

    <section class="card">
      <h2>✉️ 联系我们</h2>
      <p>QQ 群：<strong>{{ qq }}</strong>　·　公告：<a href="#/mapshop">地图商城</a></p>
    </section>
  </div>
</template>

<script setup>
const qq = 'XXXXXXXX' // 改成你的 QQ 群号

const features = [
  { icon: '🧭', title: '自动寻路', desc: '按 F7 打开地图导航，输入坐标即可出发。' },
  { icon: '⚖️', title: '离线摆摊', desc: '摆好摊位即可下线，成交后自动结算。' },
  { icon: '⚔️', title: '自动战斗', desc: '随贵族等级解锁自动遇敌与满怪遇敌。' },
  { icon: '📈', title: '经验加成', desc: '全服经验加成，升级更快，节奏紧凑。' },
  { icon: '🤝', title: '自由交易', desc: '摆摊自由交易，物价由玩家共同决定。' },
  { icon: '🛡️', title: '无 RMB 道具', desc: '不卖数值、不卖装备，公平怀旧。' },
]
</script>

<style scoped>
.about { max-width: 960px; margin: 0 auto; padding: 24px 20px 60px; }
.page-title { font-size: 30px; color: #1e40af; margin: 8px 0 24px; }
.card {
  background: #fff; border-radius: 14px; padding: 24px 28px; margin-bottom: 20px;
  box-shadow: 0 4px 14px rgba(30,64,175,.08); border: 1px solid #dbeafe;
}
.card h2 { font-size: 18px; color: #1e40af; margin: 0 0 12px; }
.card p { color: #475569; line-height: 1.8; font-size: 14px; margin: 8px 0; }
.card a { color: #2563eb; }
.feat {
  background: #f8faff; border-radius: 12px; padding: 20px 16px; text-align: center;
  transition: transform .2s, box-shadow .2s; border: 1px solid #dbeafe; margin-bottom: 12px;
}
.feat:hover { transform: translateY(-4px); box-shadow: 0 10px 22px rgba(30,64,175,.18); }
.feat-icon { font-size: 34px; margin-bottom: 10px; }
.feat h3 { margin: 0 0 6px; color: #1e40af; font-size: 16px; }
.feat p { margin: 0; color: #64748b; font-size: 13px; line-height: 1.6; }
</style>
