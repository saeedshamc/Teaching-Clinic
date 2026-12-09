# پاسخ‌ها
## آسان
1. تغییر در App.vue → HMR
2. `const count = computed(() => tasks.value.length)`
## متوسط
3. `components/TaskItem.vue` با `defineProps` و `defineEmits`
4. `watch(title, debounce(refresh, 300))`
## سخت
5. `npm i pinia` + `createPinia()` در main.js
6. `npm i vue-router` + routes در App.vue
