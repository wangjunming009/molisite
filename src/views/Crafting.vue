<template>
  <div>
    <h2>制作配方</h2>
    <p class="hint">成品、材料、NPC、等级。数据来自 /data/craft.json。</p>

    <el-input v-model="kw" placeholder="搜索成品 / 材料 / NPC" style="max-width: 320px; margin-bottom: 16px" clearable />

    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="result" label="成品" min-width="140" />
      <el-table-column label="材料" min-width="240">
        <template #default="{ row }">
          <div v-if="row.materials && row.materials.length">
            <div v-for="(m, i) in row.materials" :key="i">{{ m.name }} × {{ m.count }}</div>
          </div>
          <span v-else style="color:#999">—</span>
        </template>
      </el-table-column>
      <el-table-column prop="npc" label="NPC" width="120" />
      <el-table-column prop="level" label="等级" width="80" />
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
  return rows.value.filter(r => {
    const hay = [
      r.result, r.npc,
      ...(r.materials || []).map(m => m.name)
    ].join(' ').toLowerCase()
    return hay.includes(k)
  })
})

onMounted(async () => {
  try {
    const res = await fetch('/data/craft.json')
    rows.value = await res.json()
  } catch (e) {
    console.warn('craft.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
