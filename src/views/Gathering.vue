<template>
  <DataPage
    :file="'gather.json'"
    :page="{
      title: '采集地点',
      hint: '可采集物品、区域、地图与坐标。',
      ph: '搜索物品 / 区域 / 地图',
      emptyIcon: '⛏️',
      emptyText: '采集地点整理中…正在补全各类采集物、出没地图与坐标。',
      cols: [
        { key: 'id', label: 'ID', width: '70' },
        { key: 'name', label: '物品', min: '140' },
        { key: 'region', label: '区域', width: '110' },
        { key: 'map', label: '地图', width: '110' },
        { key: 'pos', label: '坐标', width: '100' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
