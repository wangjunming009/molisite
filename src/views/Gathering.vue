<template>
  <DataPage
    :file="'gather.json'"
    :page="{
      title: '采集地点',
      hint: '可采集物品、地图、采集方式与坐标。',
      ph: '搜索物品 / 地图',
      emptyIcon: '⛏️',
      emptyText: '采集地点整理中…正在补全各类采集物、出没地图与坐标。',
      cols: [
        { key: 'name', label: '物品', min: '140' },
        { key: 'map', label: '地图', width: '140' },
        { key: 'region', label: '区域', width: '140' },
        { key: 'pos', label: '采集方式/坐标', width: '180' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
