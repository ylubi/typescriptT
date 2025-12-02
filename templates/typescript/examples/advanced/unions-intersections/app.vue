<script setup lang="ts">
import { ref } from 'vue'
// 联合类型（Union Types）可以通过管道(|)将变量设置多种类型
// 赋值时可以根据设置的类型来赋值
// 联合类型：入参可以是字符串或数字

// 交叉类型（Intersection Types）可以通过管道(&)让变量同时包含多个类型的属性
// 可以将多个类型合并成一个更完整的类型

function padLeft(value: string, padding: string | number) {
  if (typeof padding === "number") {
    return Array(padding + 1).join(" ") + value;
  }
  if (typeof padding === "string") {
    return padding + value;
  }
  throw new Error(`期待 string 或 number，当前为 '${typeof padding}'`);
}

// 交叉类型：将多个类型合并成一个更完整的类型
interface ErrorHandling {
  success: boolean;
  error?: { message: string };
}

interface ArtworksData {
  artworks: { title: string }[];
}

type ArtworksResponse = ArtworksData & ErrorHandling;

// 可辨识联合（Discriminated Union）：通过共同的 tag 字段安全区分分支
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number }

function area(s: Shape) {
  switch (s.kind) {
    case 'circle': return Math.PI * s.radius * s.radius
    case 'square': return s.side * s.side
    case 'rectangle': return s.width * s.height
  }
}

const padded = ref(padLeft("你好，世界", 4))
const a1 = ref(area({ kind: 'circle', radius: 2 }))
const a2 = ref(area({ kind: 'square', side: 3 }))
const a3 = ref(area({ kind: 'rectangle', width: 2, height: 5 }))

// 交叉类型示例：将两个对象合并为一个拥有全部属性的类型
type A = { id: number }
type B = { name: string }
type AB = A & B
const merged: AB = { id: 1, name: '张三' }
const mergedText = `id: ${merged.id}, name: ${merged.name}`
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>联合与交叉类型</h2>

      <div class="section-item">
        <span class="description">联合类型：入参既可以是字符串也可以是数字</span>
        <div class="row">
          <span class="remark">padLeft 输出</span>
          <span class="code">'{{ padded }}'</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">可辨识联合：通过共同的 kind 字段区分不同变体</span>
        <div class="row">
          <span class="remark">圆面积</span>
          <span class="code">{{ a1 }}</span>
        </div>
        <div class="row">
          <span class="remark">正方形面积</span>
          <span class="code">{{ a2 }}</span>
        </div>
        <div class="row">
          <span class="remark">矩形面积</span>
          <span class="code">{{ a3 }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">交叉类型：组合不同对象的属性形成更完整类型</span>
        <div class="row">
          <span class="remark">合并结果</span>
          <span class="code">{{ mergedText }}</span>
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
.section-item .description { font-size: 12px; font-weight: 500; color: #222; margin-bottom: 4px; }
</style>
