<script setup lang="ts">
import { ref } from 'vue'

// 类型守卫：在运行时检查类型以缩小联合类型范围
// 示例覆盖：typeof、instanceof、自定义类型守卫

interface Bird { fly(): void; layEggs(): void }
interface Fish { swim(): void; layEggs(): void }

// 自定义类型守卫：返回 pet is Fish，让分支内自动推断为 Fish
function isFish(pet: Fish | Bird): pet is Fish { 
  return (pet as Fish).swim !== undefined 
}

// typeof 守卫：根据基础类型分支处理
function formatId(id: string | number): string { 
  return typeof id === 'string' ? id.toUpperCase() : id.toFixed(0) 
}
const typeofStr = ref(formatId('abc'))
const typeofNum = ref(formatId(123))

// instanceof 守卫：依据类实例缩小联合类型
class Dog { bark(){ return '汪汪' } }
class Cat { meow(){ return '喵喵' } }
function speak(p: Dog | Cat){ 
  return p instanceof Dog ? p.bark() : p.meow() 
 }
const speakDog = ref(speak(new Dog()))
const speakCat = ref(speak(new Cat()))

const status = ref('未知')
// 运行时判断：根据 isFish 的结果调用不同方法
const checkPet = () => {
  const pet = { fly: () => {}, layEggs: () => {} } as Bird
  if (isFish(pet)) {
    status.value = '这是条鱼'
    pet.swim()
  } else {
    status.value = '这是一只鸟'
    pet.fly()
  }
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>类型守卫</h2>

      <div class="section-item">
        <span class="description">typeof：缩小基础类型联合 function formatId(id: string | number): string</span>
        <div class="row">
          <span class="remark">传入 string</span>
          <span class="code">{{ typeofStr }}</span>
        </div>
        <div class="row">
          <span class="remark">传入 number</span>
          <span class="code">{{ typeofNum }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">instanceof：缩小类实例联合 function speak(p: Dog | Cat)</span>
        <div class="row">
          <span class="remark">Dog</span>
          <span class="code">{{ speakDog }}</span>
        </div>
        <div class="row">
          <span class="remark">Cat</span>
          <span class="code">{{ speakCat }}</span>
        </div>
      </div>

      <div class="section-item">
        <span class="description">自定义类型守卫：pet as Bird</span>
        <div class="row">
          <span class="remark">判断结果</span>
          <span class="code">{{ status }}</span>
        </div>
        <button @click="checkPet">运行判断</button>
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
