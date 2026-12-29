<template>
  <DataPage
    :file="'skills.json'"
    :page="{
      title: '技能大全',
      hint: '分类、等级、MP 消耗与效果说明。',
      ph: '搜索技能名 / 分类',
      emptyIcon: '✨',
      emptyText: '技能大全整理中…正在补全各分类技能、消耗与效果说明。',
      cols: [
        { key: 'name', label: '技能名', min: '140' },
        { key: 'job', label: '分类', width: '100' },
        { key: 'lv', label: '等级', width: '70' },
        { key: 'mp', label: 'MP', width: '70' },
        { key: 'desc', label: '效果', min: '240' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
