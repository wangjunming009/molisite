<template>
  <div>
    <h2>地图商城</h2>
    <p class="hint">数据来自 cgmsv 库 web_map_shop 表。</p>

    <el-table :data="shops" stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="map_id" label="地图" width="100" />
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="enabled" label="启用" width="80" />
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 静态 JSON 版：读 /data/mapshop.json（由你从 cgmsv 库 web_map_shop 导出）
const shops = ref([])

onMounted(async () => {
  try {
    const res = await fetch('/data/mapshop.json')
    shops.value = await res.json()
  } catch (e) {
    console.warn('mapshop.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
