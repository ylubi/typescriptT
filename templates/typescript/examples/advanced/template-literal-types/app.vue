<script setup lang="ts">
import { ref } from 'vue'

// 模板字面量类型：将字符串拼接提升为类型级约束
// 常用于约束 i18n Key、样式类名、API 路径与事件名

type Lang = 'zh' | 'en'
type MsgKey = `app.title.${Lang}`
const k = ref<MsgKey>('app.title.zh')

type Size = 'sm' | 'md' | 'lg'
type ClassName = `btn-${Size}`
const c = ref<ClassName>('btn-md')

type HTTPMethod = 'GET' | 'POST'
type Endpoint = 'users' | 'orders'
type ApiPath = `/api/${Endpoint}/${HTTPMethod}`
const api = ref<ApiPath>('/api/users/GET')

type Prefix = 'app' | 'sys'
type EventName = `${Prefix}:${Endpoint}:${HTTPMethod}`
const evt = ref<EventName>('app:orders:POST')
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>模板字面量类型</h2>

      <div class="section-item">
        <span class="description">国际化消息 Key：组合语言后缀</span>
        <div class="row">
          <span class="remark">MsgKey</span>
          <span class="code">{{ k }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">样式类名：约束变体后缀</span>
        <div class="row">
          <span class="remark">ClassName</span>
          <span class="code">{{ c }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">API 路径：精确到资源与方法</span>
        <div class="row">
          <span class="remark">ApiPath</span>
          <span class="code">{{ api }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">事件名：统一前缀+资源+方法</span>
        <div class="row">
          <span class="remark">EventName</span>
          <span class="code">{{ evt }}</span>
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
