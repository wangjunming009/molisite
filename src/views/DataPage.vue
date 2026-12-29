<template>
  <div>
    <h2 class="page-title">{{ page.title }}</h2>
    <p class="hint">{{ page.hint }}（共 {{ rows.length }} 条）</p>

    <el-input v-model="kw" :placeholder="page.ph" style="max-width: 320px; margin-bottom: 16px" clearable />

    <!-- 加载中 / 空数据: 友好占位 -->
    <div v-if="loading || !filtered.length" class="empty">
      <div class="empty-icon">{{ page.emptyIcon }}</div>
      <p class="empty-text">{{ page.emptyText }}</p>
    </div>

    <el-table v-else :data="paged" stripe max-height="640">
      <!-- 图片列(若数据有 img 字段) -->
      <el-table-column v-if="hasImg" label="图" width="70">
        <template #default="{ row }">
          <img v-if="row.img" :src="row.img" alt="" style="width:40px;height:40px;object-fit:contain;background:#f1f5f9;border-radius:6px" loading="lazy" />
          <span v-else style="color:#ccc">—</span>
        </template>
      </el-table-column>
      <template v-for="c in page.cols" :key="c.key">
        <el-table-column :prop="c.key" :label="c.label" :width="c.width" :min-width="c.min" show-overflow-tooltip />
      </template>
    </el-table>

    <!-- 分页(数据多时分页, 默认每页 50) -->
    <div style="margin-top: 16px" v-if="filtered.length > 50">
      <el-pagination
        v-model:current-page="pg"
        :page-size="50"
        :total="filtered.length"
        layout="prev, pager, next, total"
        background
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, defineProps } from 'vue'

const props = defineProps({
  page: { type: Object, required: true },
  file: { type: String, required: true },
})

const rows = ref([])
const kw = ref('')
const loading = ref(true)
const pg = ref(1)

const filtered = computed(() => {
  const k = kw.value.trim().toLowerCase()
  if (!k) return rows.value
  return rows.value.filter(r =>
    Object.values(r).some(v => (v || '').toString().toLowerCase().includes(k))
  )
})

// 当前页数据
const paged = computed(() => {
  const s = (pg.value - 1) * 50
  return filtered.value.slice(s, s + 50)
})

// 数据里有没有 img 字段
const hasImg = computed(() => rows.value.some(r => r.img))

onMounted(async () => {
  try {
    const res = await fetch(`/data/${props.file}`)
    if (!res.ok) throw new Error('load fail')
    rows.value = await res.json()
  } catch (e) {
    console.warn('数据还没生成或加载失败', e)
  } finally {
    loading.value = false
  }
})

// 搜索时回第一页
import { watch } from 'vue'
watch(kw, () => { pg.value = 1 })
</script>

<style scoped>
.page-title { font-size: 24px; color: #1e40af; margin: 4px 0 6px; }
.hint { color: #94a3b8; font-size: 13px; margin: 4px 0 16px; }
.empty { text-align: center; padding: 80px 20px; }
.empty-icon { font-size: 48px; margin-bottom: 14px; }
.empty-text { color: #94a3b8; font-size: 14px; max-width: 420px; margin: 0 auto; line-height: 1.8; }
</style>
