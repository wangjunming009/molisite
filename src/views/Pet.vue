<template>
  <DataPage
    :file="'pets.json'"
    :page="{
      title: '宠物图鉴',
      hint: '查看可获取的宠物、属性与获取地点。',
      ph: '搜索宠物名 / 类型 / 获取方式',
      emptyIcon: '🐾',
      emptyText: '宠物图鉴整理中…正在补全可获取宠物、基础属性与出没地点。',
      cols: [
        { key: 'id', label: 'ID', width: '70' },
        { key: 'name', label: '宠物名', min: '140' },
        { key: 'type', label: '种族', width: '100' },
        { key: 'level', label: '图鉴等级', width: '90' },
        { key: 'where', label: '获取', width: '110' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
