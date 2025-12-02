<script setup lang="ts">
import { ref } from 'vue'

// 基类：动物
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  move(distanceInMeters: number = 0) {
    return `${this.name} 移动了 ${distanceInMeters} 米`;
  }
}

// 子类：蛇，继承 Animal 并覆盖 move 方法
class Snake extends Animal {
  constructor(name: string) {
    super(name);
  }
  move(distanceInMeters = 5) {
    return super.move(distanceInMeters) + "（蛇行）";
  }
}

const output = ref<string[]>([])
const sam = new Snake("小青蛇");

const run = () => {
  output.value.push(sam.move())
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>类与继承</h2>
      <span class="description">
        这里定义了一个基类 Animal，它有一个属性 name 和一个方法 move。<br/>
        子类 Snake 继承了 Animal 类，并重写了 move 方法，添加了额外的信息（蛇行）。
      </span>
      <div class="section-item">
        <button @click="run">让蛇移动</button>
      </div>
      <div class="section-item col">
        <span class="remark">移动日志</span>
        <ul class="code">
          <li v-for="(log, index) in output" :key="index">{{ log }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container { display: grid; gap: 10px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; background: #f9fafb; }
.section-container { display: grid; gap: 8px; padding: 12px; border: 1px solid #2ba46d; border-radius: 8px; background: #ffffff; }
.section-container h2 { font-size: 16px; font-weight: 600; color: #1f2937; }
.section-item { display: flex; align-items: center; gap: 8px; }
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
.col {
  flex-direction: column;
  align-items: flex-start;
}
.col .remark {
  margin-top: 8px;
}
.description {
  font-size: 12px;
  color: #4b5563;
  line-height: 1.6;
}
</style>
