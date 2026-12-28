<template>
  <DataPage
    :file="'craft.json'"
    :page="{
      title: '制作配方',
      hint: '成品、材料、NPC 与等级要求。',
      ph: '搜索成品 / 材料 / NPC',
      emptyIcon: '🔧',
      emptyText: '制作配方整理中…正在补全各类成品配方、材料清单与 NPC 位置。',
      cols: [
        { key: 'id', label: 'ID', width: '70' },
        { key: 'name', label: '成品', min: '140' },
        { key: 'job', label: '职业', width: '110' },
        { key: 'lv', label: '等级', width: '70' },
        { key: 'npc', label: 'NPC', width: '120' },
        { key: 'materials', label: '材料', min: '220' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
