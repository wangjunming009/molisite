<template>
  <div>
    <h2>魔力图鉴</h2>
    <p class="hint">数据来自 cgmsv 库 web_mocollect_book / web_mocollect_series 表。</p>

    <!-- 静态 JSON 版：读 /data/collect.json -->
    <el-table :data="books" stripe>
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="series_id" label="系列" width="80" />
      <el-table-column prop="mall_weight" label="商城权重" width="100" />
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 静态数据：从 /data/collect.json 读（这个 json 由你从 cgmsv 库导出）
const books = ref([])

onMounted(async () => {
  try {
    const res = await fetch('/data/collect.json')
    books.value = await res.json()
  } catch (e) {
    console.warn('collect.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
