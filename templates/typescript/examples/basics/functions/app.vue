<script setup lang="ts">
import { ref } from 'vue'
// function funName(param1: type1, param2: type2): returnType {
//   // 函数体
// }

const strs = ref<string[]>([])

// 函数类型表达式
type GreetFunction = (a: string) => void;
const greeter: GreetFunction = (arg) => {
  strs.value.push(arg)
  console.log(arg);
}

// 可选参数
function buildName(firstName: string, lastName?: string): string {
  if (lastName)
    return lastName + firstName;
  else
    return firstName;
}

// 默认参数
function buildNameDefault(firstName: string, lastName = "张") {
  return lastName + firstName;
}

const result1 = ref(buildName("小明"));
const result2 = ref(buildName("小明", "王"));
const result3 = ref(buildNameDefault("小明"));
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>函数类型</h2>
      <span class="description">
        这里定义了一个函数类型 GreetFunction，它接受一个字符串参数并返回 void。<br/>
        实现了 GreetFunction 类型的函数 greeter 可以作为参数传递。
      </span>
      <div class="section-item">
        <button @click="greeter('你好，Vue！')">点击打招呼</button>
        <span class="remark">&lt;button @click="greeter('你好，Vue！')"&gt;点击打招呼&lt;/button&gt;</span>
        
      </div>
      <div class="console">
        <span v-for="item in strs" :key="item">{{ item }}</span>
      </div>
      <div class="section-item col">
        <span class="remark"></span>
      </div>
    </div>
    <div class="section-container">
      <h2>可选参数和默认参数</h2>
      <span class="description">
        这里定义了两个函数 buildName 和 buildNameDefault，分别演示了可选参数和默认参数的使用。
      </span>
      <div class="section-item">
        <span class="description">只传入一个参数(result1)</span>
        <span class="code">{{ result1 }}</span>
      </div>
      <div class="section-item">
        <span class="description">传入两个参数(result2)</span>
        <span class="code">{{ result2 }}</span>
      </div>
      <div class="section-item">
        <span class="description">使用默认参数(result3)</span>
        <span class="code">{{ result3 }}</span>
      </div>
    </div>  
  </div>
</template>

<style>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h2 { font-size: 16px; font-weight: 600; color: #1f2937; }
.section-item { display: flex; align-items: center; gap: 8px; }
.section-item .remark { font-size: 14px; font-weight: 500; color: #4b5563; }
.section-item .code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;font-size: 13px;color: #111827;background: #f3f4f6;border: 1px solid #e5e7eb;border-radius: 6px;padding: 6px 8px;line-height: 1.6;white-space: pre-wrap;}
.col {flex-direction: column;align-items: flex-start;}
.col .remark {margin-top: 8px;}
.description {font-size: 12px;color: #4b5563;line-height: 1.6;}
.console {background: #202124;color: #e8eaed;font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;border: 1px solid #3c4043;border-radius: 8px;padding: 10px 12px 12px;min-height: 28px;display: grid;gap: 4px;box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);position: relative;max-height: 220px;overflow: auto;}
.console::before {content: "Console";position: sticky;top: 0;display: block;background: #303134;color: #9aa0a6;font-size: 12px;letter-spacing: 0.04em;padding: 6px 10px;border-bottom: 1px solid #3c4043;margin: -10px -12px 8px;border-top-left-radius: 8px;border-top-right-radius: 8px;}
.console span {display: block;white-space: pre-wrap;line-height: 1.6; font-size: 12px;}
.console span::before {content: "> ";color: #8ab4f8;font-weight: 600;}
</style>
