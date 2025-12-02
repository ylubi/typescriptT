<script setup lang="ts">
import { ref } from 'vue'
// 允许在定义函数、类、接口等时使用占位符来表示类型，而不是具体的类型
// 泛型函数：泛型来创建一个可以处理不同类型的函数
function identity<T>(arg: T): T {
  return arg;
}
const strResult = ref(identity<string>("初始字符串"));
const numResult = ref(identity<number>(100));

// 泛型类：泛型也可以应用于类的实例变量和方法
class Box<T> {
  value: T;
  constructor(value: T) {
    this.value = value;
  }
}
const strBox = new Box<string>("初始字符串");
const numBox = new Box<number>(100);

// 泛型接口：泛型也可以应用于接口的属性和方法
interface BoxInterface<T> {
  value: T;
}
function testBoxInterface<T>(value: T): BoxInterface<T> {
  return { value };
}
const cBox = testBoxInterface<boolean>(true);
const dBox = testBoxInterface<number>(42);

// 泛型约束：泛型约束可以限制类型参数的范围，确保类型参数符合特定的条件
function getProperty<T, K extends keyof T>(obj: T, key: K) {
  // 泛型约束：确保 key 是 T 的属性
  // 类型推断：根据上下文自动推断 key 的类型，无需显式指定
  // keyof T 表示获取 T 类型的所有属性键的联合类型
  return obj[key];
}
// 泛型约束：泛型约束可以限制类型参数的范围，确保类型参数符合特定的条件
const obj = { a: 1, b: 2, c: 3 };
const a = getProperty(obj, "a"); // 类型推断为 number
const b = getProperty(obj, "b"); // 类型推断为 number
// const d = getProperty(obj, "d"); // 编译错误，"d" 不是 "a"、"b"、"c" 的属性

// 类型推断：泛型函数可以根据上下文自动推断类型参数，无需显式指定
const update = () => {
  strResult.value = identity("更新后的字符串");
  numResult.value = identity(200);
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>泛型</h2>
      <div class="section-item">
        <span class="description">泛型函数：泛型来创建一个可以处理不同类型的函数</span>
        <div class="row">
          <span class="remark">identity 字符串</span>
          <span class="code">{{ strResult }}</span>
        </div>
        <div class="row">
          <span class="remark">identity 数字</span>
          <span class="code">{{ numResult }}</span>
        </div>
        <button @click="update">更新值</button>
      </div>
      
      <div class="section-item">
        <span class="description">泛型类：泛型也可以应用于类的实例变量和方法</span>
        <div class="row">
          <span class="remark">Box 字符串</span>
          <span class="code">{{ strBox.value }}</span>
        </div>
        <div class="row">
          <span class="remark">Box 数字</span>
          <span class="code">{{ numBox.value }}</span>
        </div>
      </div>
      <div class="section-item">
        <span class="description">泛型接口：泛型也可以应用于接口的属性和方法</span>
        <div class="row">
          <span class="remark">BoxInterface 布尔类型</span>
          <span class="code">{{ cBox.value }}</span>
        </div>
        <div class="row">
          <span class="remark">BoxInterface 数字</span>
          <span class="code">{{ dBox.value }}</span>
        </div>
      </div>
      <div class="section-item">
        <span class="description">泛型约束：泛型约束可以限制类型参数的范围，确保类型参数符合特定的条件</span>
        <div class="row">
          <span class="remark">getProperty 数字</span>
          <span class="code">{{ a }}</span>
        </div>
        <div class="row">
          <span class="remark">getProperty 数字</span>
          <span class="code">{{ b }}</span>
        </div>
        <!-- <div class="row">
          <span class="remark">getProperty 错误</span>
          <span class="code">{{ d }}</span>
        </div> -->
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h2 { font-size: 16px; font-weight: 600; color: #1f2937; }
.section-item { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; margin-bottom: 20px;}
.section-item .remark { font-size: 14px; font-weight: 500; color: #4b5563; margin-right: 8px;}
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
.section-item .description { font-size: 12px; font-weight: 500; color: #222; margin-bottom: 4px;}
</style>
