# جلسه ۲۸ — Vue در Electron

## اهداف یادگیری
- Vue 3 + Vite در Electron
- `@vitejs/plugin-vue`
- Composition API با `<script setup>`
- IPC در Vue components
- Single File Components (.vue)
- مقایسه با React

## پیش‌نیازها
- جلسه ۲۷: React در Electron
- آشنایی با Vue

## مدت زمان پیشنهادی
۶۰ دقیقه

## Vue + Vite

```js
// electron.vite.config.js
import vue from "@vitejs/plugin-vue";
export default defineConfig({
  renderer: { plugins: [vue()] },
});
```

## ساختار .vue

```vue
<script setup>
import { ref, onMounted } from "vue";
const tasks = ref([]);
const title = ref("");

onMounted(async () => {
  tasks.value = await window.tasks.list();
});

async function add() {
  await window.tasks.add(title.value);
  title.value = "";
  tasks.value = await window.tasks.list();
}
</script>

<template>
  <div>
    <input v-model="title" @keyup.enter="add" />
    <button @click="add">Add</button>
    <ul>
      <li v-for="t in tasks" :key="t.id">{{ t.title }}</li>
    </ul>
  </div>
</template>
```

## Composition API vs Options API

| | Composition (`<script setup>`) | Options |
|---|---|---|
| state | `ref()` / `reactive()` | `data()` |
| methods | functions | `methods: {}` |
| lifecycle | `onMounted()` | `mounted()` |
|  | پروژه‌های جدید | کد legacy |

## کد جلسه
`src/` — Vue app با task manager

```bash
cd src && npm install && npm run dev
```

## خطاهای رایج
- فراموش کردن `npm i vue @vitejs/plugin-vue`
- import اشتباه `createApp` از 'vue' به‌جای 'vue/dist/vue.esm-bundler.js'
- `v-model` روی IPC object (باید ref باشد)

## جمع‌بندی
- Vue 3 + Composition API
- `<script setup>` برای کد تمیز
- IPC از طریق window API
- جلسه بعد: Tailwind CSS
