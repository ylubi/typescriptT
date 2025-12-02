---
# basic-types

## title
TypeScript 基础类型

## intro
系统掌握 TypeScript 中的基础类型与常见用法。

## steps
- 查看基础类型定义
- 尝试修改变量类型
- 观察类型检查错误

## details
- 基础类型：string, number, boolean, null, undefined, symbol, bigint。
- 字面量类型：字面量联合更精确表达值域。
- 类型断言与非空断言：当你比编译器更清楚值的类型时使用但需谨慎。

## code
### 变量类型注解
```ts
let s: string = "hello"; let n: number = 42; let b: boolean = true;
```

### 字面量联合
```ts
type Color = "red" | "green" | "blue"; const c: Color = "red";
```

---
# interfaces

## title
接口 (Interfaces)

## intro
使用接口定义对象形状与约束结构。

## steps
- 定义 User 接口
- 创建符合接口的对象
- 添加可选属性

## details
- 接口用于描述对象的“形状”。
- 可选属性与只读属性让结构更安全。
- 索引签名与扩展（extends）更灵活地复用类型。

## code
### 接口定义
```ts
interface User { id: number; name: string; readonly role?: string }
```

### 接口扩展
```ts
interface Admin extends User { permissions: string[] }
```

---
# classes

## title
类 (Classes)

## intro
在 TypeScript 中使用类、继承与访问修饰符实现 OOP。

## steps
- 定义类和构造函数
- 使用访问修饰符 (public, private)
- 实现继承

## details
- 构造函数与成员类型注解保证初始化正确。
- public/private/protected 控制访问范围。
- 抽象类（abstract）定义通用骨架。

## code
### 类与继承
```ts
class Animal { constructor(public name: string){} } class Dog extends Animal { bark(){ return `${this.name} bark!` } }
```

---
# functions

## title
函数类型 (Functions)

## intro
为参数与返回值添加类型，使用可选/默认参数与重载。

## steps
- 定义函数参数类型
- 定义函数返回值类型
- 使用可选参数和默认参数

## details
- 函数类型表达式与调用签名。
- 可选参数与默认参数使 API 更易用。
- 函数重载（overload）为不同参数组合提供强类型提示。

## code
### 函数类型
```ts
type Fn = (x: number) => string; const f: Fn = x => String(x);
```

### 重载
```ts
function len(x: string): number; function len(x: any[]): number; function len(x: string | any[]){ return x.length }
```

---
# enums

## title
枚举类型 (Enums)

## intro
使用枚举或联合字面量来限定取值范围。

## steps
- 定义数字枚举
- 定义字符串枚举
- 使用枚举成员

## details
- 数字枚举与字符串枚举的差异。
- 联合字面量类型往往更轻量更安全。

## code
### 字符串枚举
```ts
enum Status { Ready = "ready", Busy = "busy" } const s: Status = Status.Ready
```

### 替代方案
```ts
type Status = "ready" | "busy"; const s: Status = "ready"
```

---
# generics

## title
泛型 (Generics)

## intro
通过泛型构造高度复用的函数、接口与类。

## steps
- 创建泛型函数
- 使用泛型约束
- 理解类型推断

## details
- 使用泛型约束（extends）限制类型形状。
- 在复杂场景中结合条件类型与推断（infer）。

## code
### 泛型函数
```ts
function identity<T>(x: T): T { return x } const a = identity<string>("hi")
```

### 约束
```ts
function getProp<T extends object, K extends keyof T>(obj: T, key: K){ return obj[key] }
```

---
# utility-types

## title
工具类型 (Utility Types)

## intro
充分利用内置工具类型提升类型表达能力。

## steps
- 常用工具类型
- keyof 与映射类型
- 使用 Partial<T>
- 使用 Pick<T, K>
- 使用 Omit<T, K>

## details
- 常用工具类型：Partial、Required、Readonly、Pick、Omit、Record。
- 结合 keyof 与映射类型可自定义更强的工具类型。
- Partial<T>：将所有属性变为可选。
- Pick<T, K>：从类型 T 中选择属性 K 组成新类型。
- Omit<T, K>：从类型 T 中排除属性 K 组成新类型。
- Required<T>：将所有可选属性变为必填。
- Readonly<T>：将所有属性变为只读，避免意外修改。
- Record<K, T>：以键的集合 K 创建映射到类型 T 的对象结构。
- NonNullable<T>：去除 T 中的 null 与 undefined。
- ReturnType<T>：获取函数类型 T 的返回值类型。
- Parameters<T>：获取函数类型 T 的参数类型元组。

## code
### Partial
```ts
type Update<T> = Partial<T>
```

### Pick/Omit
```ts
type IdName = Pick<User, "id" | "name">; type NoPwd = Omit<User, "password">
```

### Required/Readonly
```ts
interface Opt { id?: number; name?: string }
type Strict = Required<Opt> // { id: number; name: string }
type Immute = Readonly<Strict> // 只读属性
```

### Record
```ts
type Lang = 'zh' | 'en'
type Dict = Record<Lang, string>
const i18n: Dict = { zh: '你好', en: 'Hello' }
```

### NonNullable
```ts
type Maybe<T> = T | null | undefined
type StrictNum = NonNullable<Maybe<number>> // number
```

### ReturnType/Parameters
```ts
function makeUser(id: number, name: string){ return { id, name } }
type User = ReturnType<typeof makeUser> // { id: number; name: string }
type Args = Parameters<typeof makeUser> // [number, string]
```

---
# unions-intersections

## title
联合与交叉类型

## intro
组合现有类型创建新类型，并通过可辨识联合提升类型安全。

## steps
- 定义联合类型 (Union)
- 定义交叉类型 (Intersection)
- 使用类型别名
- 使用可辨识联合（Discriminated Union）进行分支缩小

## details
- 联合类型 (|) 表示一个值可以是几种类型之一。
- 交叉类型 (&) 将多个类型合并为一个类型。
 - 可辨识联合通过共同的标识字段（如 kind）实现安全的分支判断，利于穷尽检查。

## code
### 联合类型参数
```ts
function padLeft(value: string, padding: string | number){
  return typeof padding === 'number' ? ' '.repeat(padding) + value : padding + value
}
```

### 可辨识联合
```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number }

function area(s: Shape){
  switch(s.kind){
    case 'circle': return Math.PI * s.radius * s.radius
    case 'square': return s.side * s.side
    case 'rectangle': return s.width * s.height
  }
}
```

### 交叉类型合并
```ts
type A = { id: number }
type B = { name: string }
type AB = A & B
const ab: AB = { id: 1, name: '张三' }
```

---
# type-guards

## title
类型守卫 (Type Guards)

## intro
在运行时检查类型以缩小类型范围。

## steps
- 使用 typeof 缩小基础类型联合
- 使用 instanceof 缩小类实例联合
- 使用自定义类型守卫（pet is X）

## details
- typeof/instanceof 是最常用的运行时类型缩小手段。
- 自定义类型守卫通过返回值 `pet is Fish` 精确标注缩小后的类型。
- 与可辨识联合配合可实现更严格的分支检查。

## code
### typeof 缩小
```ts
function formatId(id: string | number){ return typeof id === 'string' ? id.toUpperCase() : id.toFixed(0) }
```

### instanceof 缩小
```ts
class Dog { bark(){ return '汪汪' } }
class Cat { meow(){ return '喵喵' } }
function speak(p: Dog | Cat){ return p instanceof Dog ? p.bark() : p.meow() }
```

### 自定义类型守卫
```ts
interface Bird { fly(): void }
interface Fish { swim(): void }
function isFish(pet: Fish | Bird): pet is Fish { return (pet as Fish).swim !== undefined }
```

---
# decorators

## title
装饰器 (Decorators)

## intro
使用装饰器增强类和类成员（实验特性）。

## steps
- 定义类装饰器（sealed）
- 定义方法装饰器（log 包装）
- 在类与原型上应用装饰器

## details
- 装饰器是对类、方法、访问符、属性或参数的注解与包装机制。
- 需要启用 `experimentalDecorators` 编译器选项，且不同工具链支持差异较大。
- 在概念示例中使用函数模拟装饰器行为（如密封类与包装方法）。

## code
### 类装饰概念
```ts
function sealed(ctor: Function){ Object.seal(ctor); Object.seal(ctor.prototype) }
```

### 方法装饰概念
```ts
function logMethod(target: any, key: string){ const orig = target[key]; target[key] = function(...args: any[]){ return `[log] ${orig.apply(this, args)}` } }
```

---
# framework-integration

## title
框架集成

## intro
在 Vue/React 中使用 TypeScript。

## steps
- 定义 Props 类型（含默认值）
- 定义 Emits 类型（事件签名）
- 使用 Composition API 类型（ref/computed）
- 同步外部 props 到内部状态（watch immediate）
- 通过 defineExpose 暴露方法供父组件使用

## details
- 现代前端框架对 TypeScript 都有很好的支持。
- 在 Vue 3 中，<script setup lang="ts"> 是标准写法。
 - 通过类型化的 Props/Emits 提升组件边界的可维护性与安全性。
 - 使用 watch immediate 让初始值同步到内部受控输入；通过 defineExpose 暴露方法以实现类型安全的跨组件调用。

## code
### Props 与 Emits
```ts
interface Props { msg?: string; initialCount?: number }
const props = withDefaults(defineProps<Props>(), { msg: '你好', initialCount: 0 })
const emit = defineEmits<{ (e: 'change', id: number): void; (e: 'update', value: string): void }>()
```
### 受控输入与 watch 同步
```ts
const inputText = ref<string>('')
watch(() => props.msg, (m) => { inputText.value = m || '' }, { immediate: true })
```
### 暴露方法供父组件调用
```ts
function reset(){ /*...*/ }
defineExpose({ reset })
```

---
# best-practices

## title
最佳实践

## intro
TypeScript 开发中的常见模式和技巧。

## steps
- 避免使用 any
- 优先使用 interface 而不是 type
- 使用 strict 模式

## details
- 严格模式可以帮助你发现更多潜在错误。
- 尽量明确类型，减少类型推断的依赖，提高代码可读性。
 - 使用 unknown 替代 any，并结合类型收窄确保安全。

## code
### 安全解析与配置读取
```ts
type ConfigKey = 'apiUrl' | 'retry' | 'features'
type Config = { apiUrl: string; retry?: number; features?: string[] }
function getConfig<K extends ConfigKey>(cfg: Config, key: K){ return cfg[key] }
```

---
# advanced-patterns

## title
高级模式

## intro
深入探索 TypeScript 高级特性。

## steps
- 条件类型
- 映射类型
- 模板字面量类型

## details
- 条件类型允许根据条件选择类型。
- 映射类型可以基于旧类型创建新类型。
 - 与工具类型结合形成更强的类型变换能力。

## code
### 映射类型与条件类型
```ts
type ReadonlyPerson<T> = { readonly [P in keyof T]: T[P] }
type TypeName<T> = T extends string ? 'string' : T extends number ? 'number' : T extends boolean ? 'boolean' : 'object'
```

---
# template-literal-types

## title
模板字面量类型

## intro
使用模板字面量类型构造精确的字符串类型。

## steps
- 定义基本模板字面量类型
- 与联合类型结合构造复杂字符串
- 约束对象键命名与 API 路径
- 统一事件名前缀与资源与方法

## details
- 模板字面量类型将字符串拼接提升为类型级约束。
- 常用于约束事件名、样式类名、国际化 key、API 路径等。

## code
### i18n Key
```ts
type Lang = 'zh' | 'en'; type MsgKey = `app.title.${Lang}`
```

### 样式类名
```ts
type Size = 'sm' | 'md' | 'lg'; type ClassName = `btn-${Size}`
```

### API 路径
```ts
type Endpoint = 'users' | 'orders'; type Method = 'GET' | 'POST'; type ApiPath = `/api/${Endpoint}/${Method}`
```

### 事件名
```ts
type Prefix = 'app' | 'sys'; type EventName = `${Prefix}:${Endpoint}:${Method}`
```

## code
### 模板类型
```ts
type Lang = "zh" | "en"; type MsgKey = `app.title.${Lang}`; const k: MsgKey = "app.title.zh";
```

### 键命名约束
```ts
type Size = "sm" | "md" | "lg"; type ClassName = `btn-${Size}`; const c: ClassName = "btn-md"
```

---
# error-solutions

## title
常见错误解决方案

## intro
总结开发中常见报错与典型修复方式。

## steps
- 隐式 any 错误修复
- 类型不兼容的排查方法
- null/undefined 安全处理

## details
- 开启 strict 模式并逐步消除 any。
- 使用类型守卫与细化分支解决联合类型歧义。
- 在数据可能为空时优先考虑可选链与空值合并。

## code
### 隐式 any
```ts
function f(x){ /* error: Parameter implicitly has an any type */ } // 修复: function f(x: number){ }
```

### 联合类型歧义
```ts
function g(x: string | number){ if(typeof x === "string"){ x.toUpperCase() } else { console.log(x.toFixed(2)) } }
```

---
# performance

## title
性能优化

## intro
在类型系统与运行时层面进行优化的思路。

## steps
- 避免过度复杂的条件类型
- 使用轻量工具类型
- 减少不必要的类型推断开销

## details
- 复杂类型可能导致 IDE 与编译器性能下降。
- 更直接的结构类型往往更高效且可读性更好。
 - 通过交互示例观察更新与渲染链路，避免过度类型体操。

## code
### 简化类型并交互更新
```ts
type T = { a: number; b?: string }
```

## code
### 简化类型
```ts
type T = { a: number; b?: string } // 避免嵌套多层条件与映射
```

---
# exercises

## title
练习项目

## intro
动手练习以巩固类型系统理解。

## steps
- 实现一个泛型队列
- 实现一个类型安全的配置读取器
- 实现一个模板字面量约束的 i18n Key 系统

## details
- 通过实战练习加深对泛型、工具类型与模板字面量类型的掌握。

## code
### 泛型队列
```ts
class Queue<T>{ private list: T[] = []; enqueue(x: T){ this.list.push(x) } dequeue(){ return this.list.shift() } }
```
