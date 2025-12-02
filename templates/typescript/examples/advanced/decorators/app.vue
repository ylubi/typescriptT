<script setup lang="ts">
import { ref } from 'vue'

function sealed(constructor: Function) {
  Object.seal(constructor)
  Object.seal(constructor.prototype)
}

function log(target: any, key: string, descriptor: PropertyDescriptor) {
  const orig = descriptor.value
  descriptor.value = function (...args: any[]) {
    return `[log] ${orig.apply(this, args)}`
  }
  return descriptor
}

@sealed
class Greeter {
  greeting: string
  constructor(message: string) {
    this.greeting = message
  }
  greet() { return '你好，' + this.greeting }
}

class GreeterPlain {
  name: string
  constructor(name: string) { this.name = name }
  greet() { return `你好，${this.name}` }
}

class GreeterLogged {
  name: string
  constructor(name: string) { this.name = name }
  @log
  greet() { return `你好，${this.name}` }
}

const msg = ref(new Greeter('世界').greet())
const sealedClass = ref(Object.isSealed(Greeter))

const greet2Before = ref(new GreeterPlain('TypeScript').greet())
const greet2After = ref('')

const checkSeal = () => {
  sealedClass.value = Object.isSealed(Greeter)
}

const showLogged = () => {
  greet2After.value = new GreeterLogged('TypeScript').greet()
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>装饰器（概念演示）</h2>

      <div class="section-item">
        <span class="description">类装饰概念：sealed</span>
        <div class="row">
          <span class="remark">是否已密封</span>
          <span class="code">{{ sealedClass }}</span>
        </div>
        <button @click="checkSeal">检查密封</button>
      </div>

      <div class="section-item">
        <span class="description">方法装饰概念：log 包装</span>
        <div class="row">
          <span class="remark">应用前</span>
          <span class="code">{{ greet2Before }}</span>
        </div>
        <div class="row">
          <span class="remark">应用后</span>
          <span class="code">{{ greet2After }}</span>
        </div>
        <button @click="showLogged">显示装饰效果</button>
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
