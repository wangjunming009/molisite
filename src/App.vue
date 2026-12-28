<template>
  <div class="site">
    <header class="nav">
      <div class="brand">旧梦魔力</div>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/quest">任务攻略</router-link>
        <router-link to="/pet">宠物图鉴</router-link>
        <router-link to="/equip">装备图鉴</router-link>
        <router-link to="/skill">技能大全</router-link>
        <router-link to="/gathering">采集地点</router-link>
        <router-link to="/crafting">制作配方</router-link>
        <router-link to="/collect">旧梦图鉴</router-link>
        <router-link to="/mapshop">地图商城</router-link>
        <router-link to="/about">关于我们</router-link>
        <router-link to="/register">注册</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
    <footer class="footer">旧梦魔力 · 魔力宝贝怀旧私服</footer>
  </div>
</template>

<style>
body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
.site { min-height: 100vh; display: flex; flex-direction: column; }
.nav {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 32px; background: #0f2466; color: #fff;
}
.nav .brand { font-size: 20px; font-weight: 700; color:#7dd3fc; }
.nav nav a {
  margin-left: 20px; color: #cfe3ff; text-decoration: none; font-size: 14px;
}
.nav nav a.router-link-active { color: #fff; font-weight: 600; }
main { flex: 1; padding: 32px; }
.footer { padding: 16px 32px; background: #081233; color: #94a3b8; font-size: 12px; text-align: center; }
</style>
