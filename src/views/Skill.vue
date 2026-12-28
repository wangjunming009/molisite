<template>
  <DataPage
    :file="'skills.json'"
    :page="{
      title: '技能大全',
      hint: '职业、等级、消耗与效果。',
      ph: '搜索技能名 / 职业',
      emptyIcon: '✨',
      emptyText: '技能大全整理中…正在补全各职业技能、消耗与效果说明。',
      cols: [
        { key: 'id', label: 'ID', width: '70' },
        { key: 'name', label: '技能名', min: '140' },
        { key: 'job', label: '职业', width: '110' },
        { key: 'lv', label: '等级', width: '70' },
        { key: 'mp', label: 'MP', width: '70' },
        { key: 'desc', label: '效果', min: '220' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
