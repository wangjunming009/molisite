<template>
  <div>
    <h2>任务攻略</h2>
    <p class="hint">按区域查看主线/支线任务、奖励与步骤。数据来自 /data/quests.json。</p>

    <el-input v-model="kw" placeholder="搜索任务名 / 区域" style="max-width: 320px; margin-bottom: 16px" clearable />

    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="任务名" min-width="160" />
      <el-table-column prop="region" label="区域" width="120" />
      <el-table-column prop="desc" label="说明" min-width="220" show-overflow-tooltip />
      <el-table-column prop="reward" label="奖励" width="160" show-overflow-tooltip />
      <el-table-column label="步骤" min-width="260">
        <template #default="{ row }">
          <el-collapse v-if="row.steps && row.steps.length">
            <el-collapse-item v-for="(s, i) in row.steps" :key="i" :title="s.title" :name="i">
              <div>{{ s.text }}</div>
            </el-collapse-item>
          </el-collapse>
          <span v-else style="color:#999">—</span>
        </template>
      </el-table-column>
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
    r.name.toLowerCase().includes(k) ||
    (r.region || '').toLowerCase().includes(k) ||
    (r.desc || '').toLowerCase().includes(k)
  )
})

onMounted(async () => {
  try {
    const res = await fetch('/data/quests.json')
    rows.value = await res.json()
  } catch (e) {
    console.warn('quests.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
