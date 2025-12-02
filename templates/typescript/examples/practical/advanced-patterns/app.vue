<script setup lang="ts">
import { ref } from 'vue'

interface Person { name: string; age: number }
type ReadonlyPerson = { readonly [P in keyof Person]: Person[P] }
const p: ReadonlyPerson = { name: '张三', age: 30 }

type TypeName<T> = T extends string ? 'string' : T extends number ? 'number' : T extends boolean ? 'boolean' : 'object'
const typeInfo = ref<TypeName<string>>('string')
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>高级模式</h2>

      <div class="section-item">
        <span class="description">映射类型：将 Person 所有属性设为只读</span>
        <div class="row">
          <span class="remark">ReadonlyPerson</span>
          <span class="code">{{ p }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">条件类型：基于类型选择字符串标签</span>
        <div class="row">
          <span class="remark">TypeName&lt;string&gt;</span>
          <span class="code">{{ typeInfo }}</span>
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
