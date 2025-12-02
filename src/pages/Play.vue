<script setup>
import { ref, shallowRef, watchEffect } from 'vue'
import { Repl, useStore, useVueImportMap, mergeImportMap } from '@vue/repl'
import CodeMirror from '@vue/repl/codemirror-editor'

const hash = ref('')

const { importMap: builtinImportMap, vueVersion } = useVueImportMap({})
const customImportMap = ref(mergeImportMap(builtinImportMap.value, { imports: { 
  pinia: 'https://unpkg.com/pinia@latest/dist/pinia.esm-browser.js',
  '@vue/devtools-api': 'https://unpkg.com/@vue/devtools-api@6.6.4/lib/esm/index.js',
  'typescript': 'https://cdn.jsdelivr.net/npm/typescript@latest/lib/typescript.js'
} }))
const storeRef = shallowRef(useStore({ 
  builtinImportMap: customImportMap, 
  vueVersion,
  sfcOptions: {
    script: {
      lang: 'ts'
    }
  }
}, hash.value))

watchEffect(() => {
  history.replaceState({}, '', storeRef.value.serialize())
})

watch(hash, (h) => {
  storeRef.value = useStore({ builtinImportMap: customImportMap, vueVersion }, h)
})

</script>

<template>
  <section>
    <h2>在线 Playground（中文）</h2>
    <p>在此页面可直接编写与运行 TypeScript + Vue SFC 代码。</p>
    <Repl :store="storeRef" :editor="CodeMirror" :showCompileOutput="false" />
  </section>
  
</template>

<style scoped>
section { height: calc(100vh - 140px); display: grid; gap: 12px; }
section > :deep(.vue-repl) { min-height: 0; border: 1px solid #e5e7eb; border-radius: 12px; box-shadow: 0 6px 24px rgba(17,24,39,.06); }

/* 修改 split-pane 高度为 90% */
section > :deep(.vue-repl .split-pane) { height: 90% !important; }
</style>
