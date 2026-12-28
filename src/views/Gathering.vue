<template>
  <div>
    <h2>采集地点</h2>
    <p class="hint">可采集物品、区域、地图、坐标。数据来自 /data/gather.json。</p>

    <el-input v-model="kw" placeholder="搜索物品 / 区域 / 地图" style="max-width: 320px; margin-bottom: 16px" clearable />

    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="item" label="物品" min-width="120" />
      <el-table-column prop="region" label="区域" width="100" />
      <el-table-column prop="map" label="地图" width="120" />
      <el-table-column prop="coord" label="坐标" width="100" />
      <el-table-column prop="note" label="备注" min-width="200" show-overflow-tooltip />
    </el-table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const rows = ref([])
const kw = ref('')

const filtered = computed(() => {
  const k = kw.value.trim().toLowerCase()
  if (!k) return rows.value
  return rows.value.filter(r =>
    (r.item || '').toLowerCase().includes(k) ||
    (r.region || '').toLowerCase().includes(k) ||
    (r.map || '').toLowerCase().includes(k)
  )
})

onMounted(async () => {
  try {
    const res = await fetch('/data/gather.json')
    rows.value = await res.json()
  } catch (e) {
    console.warn('gather.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
