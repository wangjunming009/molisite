<template>
  <DataPage
    :file="'pets.json'"
    :page="{
      title: '宠物图鉴',
      hint: '查看可获取的宠物、属性与获取地点。',
      ph: '搜索宠物名 / 类型 / 获取地点',
      emptyIcon: '🐾',
      emptyText: '宠物图鉴整理中…正在补全可获取宠物、基础属性与出没地点。',
      cols: [
        { key: 'id', label: 'ID', width: '70' },
        { key: 'name', label: '宠物名', min: '140' },
        { key: 'type', label: '类型', width: '100' },
        { key: 'lv', label: '等级', width: '80' },
        { key: 'where', label: '获取地点', min: '200' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
