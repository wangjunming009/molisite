<template>
  <div class="reg">
    <h2>注册账号</h2>
    <p class="hint">
      说明：这里先做"页面骨架"。真正注册要对接 cgmsv 的账号系统
      （网页注册与游戏登录互通，93moli 就是这套）。
      现阶段可先填表、把数据发给后端 /api/register，等后端 API 就绪再接通。
    </p>
    <el-form :model="form" label-width="100px">
      <el-form-item label="账号">
        <el-input v-model="form.account" placeholder="游戏账号" />
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="form.password" type="password" placeholder="密码" />
      </el-form-item>
      <el-form-item label="确认密码">
        <el-input v-model="form.password2" type="password" placeholder="再输一遍" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submit">注册</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({ account: '', password: '', password2: '' })

async function submit() {
  if (!form.account || !form.password) {
    ElMessage.warning('账号和密码都要填')
    return
  }
  if (form.password !== form.password2) {
    ElMessage.warning('两次密码不一致')
    return
  }
  // TODO: 接后端
  // await axios.post('/api/register', form)
  ElMessage.success('表单 OK（后端 /api/register 还没接通，先跑通界面）')
}
</script>

<style scoped>
.reg { max-width: 520px; }
.hint { color: #999; font-size: 13px; line-height: 1.6; }
</style>
