<template>
  <DataPage
    :file="'quests.json'"
    :page="{
      title: '任务攻略',
      hint: '按区域查看主线/支线任务、奖励与步骤。',
      ph: '搜索任务名 / 区域',
      emptyIcon: '📜',
      emptyText: '任务资料整理中…我们正从公开资料站与游戏数据里补全任务、奖励与步骤，稍后即可查阅。',
      cols: [
        { key: 'id', label: 'ID', width: '70' },
        { key: 'name', label: '任务名', min: '160' },
        { key: 'region', label: '区域', width: '120' },
        { key: 'desc', label: '说明', min: '220' },
        { key: 'reward', label: '奖励', width: '160' },
      ],
    }"
  />
</template>

<script setup>
import DataPage from './DataPage.vue'
</script>
