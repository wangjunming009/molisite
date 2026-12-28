<template>
  <div>
    <h2 class="page-title">{{ page.title }}</h2>
    <p class="hint">{{ page.hint }}</p>

    <el-input v-model="kw" :placeholder="page.ph" style="max-width: 320px; margin-bottom: 16px" clearable />

    <!-- 加载中 / 空数据: 友好占位, 不显示假内容 -->
    <div v-if="loading || !filtered.length" class="empty">
      <div class="empty-icon">{{ page.emptyIcon }}</div>
      <p class="empty-text">{{ page.emptyText }}</p>
    </div>

    <el-table v-else :data="filtered" stripe>
      <template v-for="c in page.cols" :key="c.key">
        <el-table-column :prop="c.key" :label="c.label" :width="c.width" :min-width="c.min" show-overflow-tooltip />
      </template>
    </el-table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, defineProps } from 'vue'

// 通过 props 配置每个资料页(标题/列/提示), 一套模板复用 6 个页
const props = defineProps({
  page: { type: Object, required: true },
  file: { type: String, required: true }, // 对应 /data/xxx.json
})

const rows = ref([])
const kw = ref('')
const loading = ref(true)

const filtered = computed(() => {
  const k = kw.value.trim().toLowerCase()
  if (!k) return rows.value
  return rows.value.filter(r =>
    Object.values(r).some(v => (v || '').toString().toLowerCase().includes(k))
  )
})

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
</script>

<style scoped>
.page-title { font-size: 24px; color: #1e40af; margin: 4px 0 6px; }
.hint { color: #94a3b8; font-size: 13px; margin: 4px 0 16px; }
.empty { text-align: center; padding: 80px 20px; }
.empty-icon { font-size: 48px; margin-bottom: 14px; }
.empty-text { color: #94a3b8; font-size: 14px; max-width: 420px; margin: 0 auto; line-height: 1.8; }
</style>
