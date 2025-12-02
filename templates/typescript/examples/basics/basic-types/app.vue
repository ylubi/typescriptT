<script setup lang="ts">
import { computed, ref } from 'vue'

// 定义变量可以声明类型
// 也可以简单声明类型，TS 会自动推断类型
let str1: string = 'let: string = "hello"'
let str2: string;
str2 = 'let str2: string;'
let str3 = "let str = '字符串' // 推断后不能赋值其他类型"

const message = ref<string> ('你好，TypeScript')
const count = ref<number> (0)
const isDone = ref<boolean> (false)

// 函数类型注解
function concat(a: string, b: string): string {
  return a + b
}
const result = computed(() => concat('function concat(a: string, b: string): string', '{ return a + b }'))
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h1>{{ message }}</h1>
      <span class="desc">TS 定义可以声明类型</span>
      <div class="section-item">
        <span class="remark">字符串类型注解</span>
        <span class="code">{{ str1 }}</span>
      </div>
      <div class="section-item">
        <span class="remark">简单声明类型</span>
        <span class="code">{{ str2 }}</span>
      </div>
      <div class="section-item">
        <span class="remark">声明类型自动推断</span>
        <span class="code">{{ str3 }}</span>
      </div>
      <div class="section-item">
        <span class="remark">数字类型</span>
        <span class="code">const count: number = {{ count }}</span>
      </div>
      <div class="section-item">
        <span class="remark">布尔类型(vue中)</span>
        <span class="code">const isDone: boolean = ref&lt;boolean&gt; ({{ isDone }})</span>
      </div>
      <div class="section-item">
        <span class="remark">函数类型注解</span>
        <span class="code">{{ result }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h1 { font-size: 18px; font-weight: 600; color: #1f2937; }
.section-container .desc { font-size: 14px; font-weight: 500; color: #4b5563; }
.section-item { display: flex; align-items: center; gap: 8px; }
.section-item .remark { font-size: 14px; color: #333; }
.section-item .code { 
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-size: 13px;
  color: #111827;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 6px 8px;
  line-height: 1.6;
  white-space: pre-wrap;
}
</style>
