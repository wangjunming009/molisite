<template>
  <div>
    <section class="hero">
      <h1>魔力宝贝 CGM</h1>
      <p class="sub">异世界的勇者，欢迎回家 · 怀旧私服</p>
      <el-button type="primary" size="large" @click="download">下载登录器</el-button>
      <el-button size="large" @click="$router.push('/register')">注册账号</el-button>
    </section>

    <section class="features">
      <h2>游戏特色</h2>
      <el-row :gutter="20">
        <el-col :span="8" v-for="f in features" :key="f.title">
          <el-card>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </el-card>
        </el-col>
      </el-row>
    </section>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'

const features = [
  { title: '自动寻路', desc: '按 F7 打开地图导航，输入坐标即可出发。' },
  { title: '离线摆摊', desc: '摆好摊位即可下线，成交后自动结算。' },
  { title: '自动战斗', desc: '随贵族等级解锁自动遇敌与满怪遇敌。' },
]

function download() {
  // 改成你自己的登录器下载地址
  window.open('https://你的域名/api/download/client', '_blank')
}
</script>

<style scoped>
.hero { text-align: center; padding: 60px 0; }
.hero h1 { font-size: 40px; margin-bottom: 8px; color: #2a1a5e; }
.hero .sub { color: #777; margin-bottom: 24px; }
.features h2 { margin-top: 40px; }
.el-card { text-align: left; }
.el-card h3 { margin: 0 0 8px; }
.el-card p { color: #666; margin: 0; }
</style>
