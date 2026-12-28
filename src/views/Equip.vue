<template>
  <DataPage
    :file="'equip.json'"
    :page="{
      title: '装备图鉴',
      hint: '等级、类型、属性区间与价格。',
      ph: '搜索装备名 / 类型 / 部位',
      emptyIcon: '⚔️',
      emptyText: '装备图鉴整理中…正在从公开资料抓全量装备数据（4000+ 件），稍后即可查阅。',
      cols: [
        { key: 'id', label: 'ID', width: '180' },
        { key: 'name', label: '名称', min: '140' },
        { key: 'level', label: '等级', width: '70' },
        { key: 'type', label: '类型', width: '110' },
        { key: 'price', label: '价格', width: '90' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
