<template>
  <div>
    <h2>装备图鉴</h2>
    <p class="hint">等级、类型、属性、获取来源。数据来自 /data/equip.json。</p>

    <el-input v-model="kw" placeholder="搜索装备名 / 类型 / 获取来源" style="max-width: 320px; margin-bottom: 16px" clearable />

    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="名称" min-width="140" />
      <el-table-column prop="level" label="等级" width="80" />
      <el-table-column prop="type" label="类型" width="100" />
      <el-table-column label="属性" min-width="220">
        <template #default="{ row }">
          <span v-if="row.attrs">
            攻 {{ row.attrs.atk ?? '—' }} · 防 {{ row.attrs.def ?? '—' }} ·
            魔 {{ row.attrs.magi ?? '—' }}
          </span>
          <span v-else style="color:#999">—</span>
        </template>
      </el-table-column>
      <el-table-column prop="from" label="获取" min-width="180" show-overflow-tooltip />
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
    (r.type || '').toLowerCase().includes(k) ||
    (r.from || '').toLowerCase().includes(k)
  )
})

onMounted(async () => {
  try {
    const res = await fetch('/data/equip.json')
    rows.value = await res.json()
  } catch (e) {
    console.warn('equip.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
