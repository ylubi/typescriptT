<script setup lang="ts">
import { ref } from 'vue'

interface UserData { id: number; name: string; role: 'admin' | 'user' }
const user = ref<UserData>({ id: 1, name: '管理员', role: 'admin' })

const safeParse = (json: string): unknown => { return JSON.parse(json) }

type ConfigKey = 'apiUrl' | 'retry' | 'features'
type Config = { apiUrl: string; retry?: number; features?: string[] }
function getConfig<K extends ConfigKey>(cfg: Config, key: K){ return cfg[key] }
const cfg: Config = { apiUrl: '/api', retry: 3, features: ['ts', 'vue'] }
const apiUrl = ref(getConfig(cfg, 'apiUrl'))
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>最佳实践</h2>

      <div class="section-item">
        <span class="description">避免 any，明确数据结构</span>
        <div class="row">
          <span class="remark">用户</span>
          <span class="code">{{ user.name }}（{{ user.role }}）</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">unknown + 安全解析 + 泛型配置读取</span>
        <div class="row">
          <span class="remark">apiUrl</span>
          <span class="code">{{ apiUrl }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h2 { font-size: 16px; font-weight: 600; color: #1f2937; }
.section-item { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; margin-bottom: 20px; }
.row { display: flex; align-items: center; gap: 8px; }
.section-item .remark { font-size: 14px; font-weight: 500; color: #4b5563; }
.section-item .code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size: 13px; color: #111827; background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 6px; padding: 6px 8px; line-height: 1.6; white-space: pre-wrap; }
.section-item .description { font-size: 12px; font-weight: 500; color: #222; margin-bottom: 4px; }
</style>
