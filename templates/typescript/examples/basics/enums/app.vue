<script setup lang="ts">
import { ref } from 'vue'

// 枚举类型：定义一组命名常量
enum Direction {
  Up = 1,
  Down,
  Left,
  Right,
}

// 枚举类型：用户响应
enum UserResponse {
  No = 0,
  Yes = 1,
}

const currentDirection = ref<string>(Direction[1]); // 初始为 "Up"
// 注意 这里 response 是 UserResponse 类型，不是字符串类型
const response = ref<UserResponse>(UserResponse.Yes);

const move = (dir: Direction) => {
    currentDirection.value = Direction[dir];
}
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h1>枚举类型</h1>
      <p class="desc">枚举类型（Enum）是一种特殊的类型，用于定义一组命名常量。每个枚举成员都有一个关联的数值，默认从 0 开始递增。</p>

      <div class="section-item col">
        <div class="section-item">
          <span class="remark">当前方向</span>
          <span class="code">{{ currentDirection }}</span>
        </div>
        <div class="section-item">
          <span class="remark">用户响应</span>
          <span class="code">{{ response === UserResponse.Yes ? '是' : '否' }}</span>
        </div>
        <div class="btn-group">
          <button @click="move(Direction.Up)">向上</button>
          <button @click="move(Direction.Down)">向下</button>
          <button @click="move(Direction.Left)">向左</button>
          <button @click="move(Direction.Right)">向右</button>
        </div>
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
.col {display: flex; flex-direction: column; align-items: flex-start;}
button {margin-right: 8px;}
</style>
