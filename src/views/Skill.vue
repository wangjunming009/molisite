<template>
  <div>
    <h2>技能大全</h2>
    <p class="hint">职业、等级、消耗、效果。数据来自 /data/skills.json。</p>

    <el-input v-model="kw" placeholder="搜索技能名 / 职业" style="max-width: 320px; margin-bottom: 16px" clearable />

    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="技能名" min-width="140" />
      <el-table-column prop="job" label="职业" width="100" />
      <el-table-column prop="level" label="等级" width="80" />
      <el-table-column prop="mana" label="MP 消耗" width="90" />
      <el-table-column prop="effect" label="效果" min-width="240" show-overflow-tooltip />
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
    (r.name || '').toLowerCase().includes(k) ||
    (r.job || '').toLowerCase().includes(k)
  )
})

onMounted(async () => {
  try {
    const res = await fetch('/data/skills.json')
    rows.value = await res.json()
  } catch (e) {
    console.warn('skills.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
