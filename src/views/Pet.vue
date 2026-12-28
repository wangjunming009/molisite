<template>
  <div>
    <h2>宠物图鉴</h2>
    <p class="hint">基础属性、成长、获取方式。数据来自 /data/pets.json。</p>

    <el-input v-model="kw" placeholder="搜索宠物名 / 类型 / 获取地点" style="max-width: 320px; margin-bottom: 16px" clearable />

    <el-table :data="filtered" stripe>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="名称" min-width="120" />
      <el-table-column prop="type" label="类型" width="90" />
      <el-table-column label="基础属性" min-width="200">
        <template #default="{ row }">
          <span v-if="row.attrs">
            HP {{ row.attrs.hp ?? '—' }} · MP {{ row.attrs.mp ?? '—' }} ·
            攻 {{ row.attrs.atk ?? '—' }} · 防 {{ row.attrs.def ?? '—' }} ·
            速 {{ row.attrs.spd ?? '—' }}
          </span>
          <span v-else style="color:#999">—</span>
        </template>
      </el-table-column>
      <el-table-column prop="growth" label="成长" width="100" />
      <el-table-column prop="where" label="获取" min-width="180" show-overflow-tooltip />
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
    (r.where || '').toLowerCase().includes(k)
  )
})

onMounted(async () => {
  try {
    const res = await fetch('/data/pets.json')
    rows.value = await res.json()
  } catch (e) {
    console.warn('pets.json 还没生成或加载失败', e)
  }
})
</script>

<style scoped>
.hint { color: #999; font-size: 13px; margin: 4px 0 16px; }
</style>
