<script setup lang="ts">
import { ref, computed, watch, defineExpose } from 'vue'

// Props 类型与默认值：通过 withDefaults 指定缺省值
interface Props { msg?: string; initialCount?: number }
const props = withDefaults(defineProps<Props>(), { msg: '你好', initialCount: 0 })

// Emits 类型：明确事件签名，触发时有类型提示
const emit = defineEmits<{ (e: 'change', id: number): void; (e: 'update', value: string): void }>()

// 组件内部状态：计数与两倍值（computed 保持派生只读）
const count = ref<number>(props.initialCount)
const double = computed<number>(() => count.value * 2)

// 受控输入：以 string 类型约束输入值
const inputText = ref<string>('')

// 操作函数：递增并触发类型化事件
const increment = () => { count.value++; emit('change', count.value) }
// 输入更新：触发 update 事件
const updateMsg = (v: string) => { inputText.value = v; emit('update', v) }

// 同步外部 props 到内部状态：使用 watch immediate 首次执行
watch(() => props.msg, (m) => { inputText.value = m || '' }, { immediate: true })

// 暴露方法：父组件通过模板引用调用
function reset() { count.value = 0 }
defineExpose({ reset })
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>Vue 集成（含类型）</h2>
      <div class="section-item">
        <span class="description">Props 类型与默认值：withDefaults + defineProps</span>
        <div class="row">
          <span class="remark">消息</span>
          <span class="code">{{ props.msg }}</span>
        </div>
      </div>
      <div class="section-item">
        <span class="description">Emits 类型：定义事件签名保证触发安全</span>
        <div class="row">
          <span class="remark">计数</span>
          <span class="code">{{ count }}</span>
        </div>
        <div class="row">
          <span class="remark">两倍</span>
          <span class="code">{{ double }}</span>
        </div>
        <button @click="increment">递增</button>
        <button @click="reset">重置</button>
      </div>
      <div class="section-item">
        <span class="description">受控输入：更新并触发类型化事件</span>
        <div class="row">
          <input :value="inputText" @input="updateMsg(($event.target as HTMLInputElement).value)" />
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
