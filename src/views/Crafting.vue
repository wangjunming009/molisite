<template>
  <DataPage
    :file="'craft.json'"
    :page="{
      title: '制作配方',
      hint: '成品、职业、等级、消耗与材料。',
      ph: '搜索成品 / 职业 / 材料',
      emptyIcon: '🔧',
      emptyText: '制作配方整理中…正在补全各类成品配方、材料清单与消耗。',
      cols: [
        { key: 'name', label: '成品', min: '140' },
        { key: 'job', label: '职业', width: '100' },
        { key: 'lv', label: '等级', width: '70' },
        { key: 'npc', label: '消耗', width: '90' },
        { key: 'materials', label: '材料', min: '240' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
