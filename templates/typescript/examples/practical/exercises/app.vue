<script setup lang="ts">
import { ref } from 'vue'

class Queue<T>{ private list: T[] = []; enqueue(x: T){ this.list.push(x) } dequeue(){ return this.list.shift() } size(){ return this.list.length } }
const q = new Queue<number>()
const logs = ref<string[]>([])

const enqueue1 = () => { q.enqueue(1); logs.value.push('enqueue 1') }
const enqueue2 = () => { q.enqueue(2); logs.value.push('enqueue 2') }
const dequeue = () => { const v = q.dequeue(); logs.value.push(`dequeue ${v}`) }
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>练习项目：泛型队列</h2>
      <div class="section-item">
        <span class="description">入队/出队操作</span>
        <div class="row">
          <button @click="enqueue1">入队 1</button>
          <button @click="enqueue2">入队 2</button>
          <button @click="dequeue">出队</button>
        </div>
      </div>
      <div class="section-item">
        <span class="description">操作日志</span>
        <ul class="code">
          <li v-for="(l, i) in logs" :key="i">{{ l }}</li>
        </ul>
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
.section-item .code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size: 13px; color: #111827; background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 6px; padding: 6px 8px; line-height: 1.6; white-space: pre-wrap; }
.section-item .description { font-size: 12px; font-weight: 500; color: #222; margin-bottom: 4px; }
button { font-size: 14px; font-weight: 500; color: #ffffff; background: #2ba46d; border: 1px solid #2ba46d; border-radius: 6px; padding: 6px 12px; }
button + button { margin-left: 8px; }
</style>
