const modules = import.meta.glob('@template/examples/**/*.{vue,js}', { query: '?raw', import: 'default', eager: true })

const samples = {}

for (const path in modules) {
  const content = modules[path]
  // 统一化路径处理，适配 @template 别名
  const rel = path.replace(/^.*\/examples\//, '')
  const segs = rel.split('/')
  
  // 假设结构为: category/slug/filename
  // 例如: basics/basic-types/app.vue
  // 或者: advanced/generics/app.vue
  
  // 如果路径段少于3个，可能是直接放在 examples 下的文件，暂时忽略或特殊处理
  if (segs.length < 3) continue;

  const slug = segs[1] // 取第二层目录名作为 slug
  const filename = segs.slice(2).join('/') // 剩余部分作为文件名

  let nameKey
  if (filename.toLowerCase() === 'app.vue') {
    nameKey = 'App.vue'
  } else {
    nameKey = filename
  }
  
  if (!samples[slug]) samples[slug] = {}
  samples[slug][nameKey] = content
}

export function getFiles(slug) {
  return samples[slug] || null
}
