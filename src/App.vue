<template>
  <div class="site">
    <header class="nav">
      <div class="brand">魔力 CGM</div>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/collect">魔力图鉴</router-link>
        <router-link to="/mapshop">地图商城</router-link>
        <router-link to="/register">注册</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
    <footer class="footer">魔力CGM · 私服社区</footer>
  </div>
</template>

<style>
body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
.site { min-height: 100vh; display: flex; flex-direction: column; }
.nav {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 32px; background: #1f1147; color: #fff;
}
.nav .brand { font-size: 20px; font-weight: 700; }
.nav nav a {
  margin-left: 20px; color: #d9ccff; text-decoration: none; font-size: 14px;
}
.nav nav a.router-link-active { color: #fff; font-weight: 600; }
main { flex: 1; padding: 32px; }
.footer { padding: 16px 32px; background: #120a2a; color: #8a80a8; font-size: 12px; text-align: center; }
</style>
