<script setup lang="ts">
import { ref, computed } from 'vue'

interface Todo {
  title: string;
  description: string;
}

const updateTodo = (todo: Todo, fieldsToUpdate: Partial<Todo>) => {
  return { ...todo, ...fieldsToUpdate };
}

const todo1 = ref<Todo>({
  title: "整理书桌",
  description: "清理杂物"
});

const updateTitle = () => {
  todo1.value = updateTodo(todo1.value, {
    title: "打扫房间"
  });
}

// type 创建一个已有类型的新类型，新类型的属性与原类型相同
interface Opt { id?: number; name?: string }
type Strict = Required<Opt> // 所有属性都必填
type Immute = Readonly<Strict> // 所有属性都只读

const requiredExample = ref<Strict>({ id: 1, name: '张三' })
const readonlyExample = ref<Immute>({ id: 2, name: '李四' })
const requiredText = computed(() => `id: ${requiredExample.value.id}, name: ${requiredExample.value.name}`)
const readonlyText = computed(() => `id: ${readonlyExample.value.id}, name: ${readonlyExample.value.name}`)

type Lang = 'zh' | 'en'
type Dict = Record<Lang, string>
const dict = ref<Dict>({ zh: '你好', en: 'Hello' })

type Maybe<T> = T | null | undefined
type StrictNum = NonNullable<Maybe<number>>  // NonNullable 移除 null 与 undefined
const nn: StrictNum = 42

function makeUser(id: number, name: string){ return { id, name } }
type User = ReturnType<typeof makeUser>  // ReturnType 获取函数类型的返回值类型
type Args = Parameters<typeof makeUser>  // Parameters 获取函数类型的参数类型元组
const userRet = ref<User>(makeUser(3, '王五'))
const fnArgs = ref<Args>([4, '赵六'])
</script>

<template>
  <div class="container">
    <div class="section-container">
      <h2>工具类型</h2>
      <div class="section-item">
        <span class="description">Partial：将所有属性变为可选，常用于更新部分字段</span>
        <div class="row">
          <span class="remark">标题</span>
          <span class="code">{{ todo1.title }}</span>
        </div>
        <div class="row">
          <span class="remark">描述</span>
          <span class="code">{{ todo1.description }}</span>
        </div>
        <button @click="updateTitle">仅更新标题</button>
      </div>
    
      <div class="section-item">
        <span class="description">Required 与 Readonly：将可选属性变必填、将属性设为只读</span>
        <div class="row">
          <span class="remark">Required 示例</span>
          <span class="code">{{ requiredText }}</span>
        </div>
        <div class="row">
          <span class="remark">Readonly 示例</span>
          <span class="code">{{ readonlyText }}</span>
        </div>
      </div>
    
      <div class="section-item">
        <span class="description">Record：根据键的联合类型构造映射对象结构</span>
        <div class="row">
          <span class="remark">zh</span>
          <span class="code">{{ dict.zh }}</span>
        </div>
        <div class="row">
          <span class="remark">en</span>
          <span class="code">{{ dict.en }}</span>
        </div>
      </div>
    
      <div class="section-item">
        <span class="description">NonNullable：移除 null 与 undefined</span>
        <div class="row">
          <span class="remark">值</span>
          <span class="code">{{ nn }}</span>
        </div>
      </div>
    
      <div class="section-item">
        <span class="description">ReturnType 与 Parameters：从函数类型中提取返回值与参数类型</span>
        <div class="row">
          <span class="remark">返回值示例</span>
          <span class="code">id: {{ userRet.id }}, name: {{ userRet.name }}</span>
        </div>
        <div class="row">
          <span class="remark">参数示例</span>
          <span class="code">[{{ fnArgs[0] }}, '{{ fnArgs[1] }}']</span>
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
