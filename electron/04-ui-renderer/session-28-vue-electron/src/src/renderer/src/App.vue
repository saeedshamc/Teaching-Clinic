<script setup>
import { ref, onMounted } from "vue";

const tasks = ref([]);
const title = ref("");
const loading = ref(false);

async function refresh() {
  loading.value = true;
  tasks.value = await window.tasks.list();
  loading.value = false;
}

onMounted(refresh);

async function add() {
  if (!title.value.trim()) return;
  await window.tasks.add(title.value.trim());
  title.value = "";
  refresh();
}

async function toggle(id) { await window.tasks.toggle(id); refresh(); }
async function del(id) { await window.tasks.del(id); refresh(); }
</script>

<template>
  <div class="container">
    <h1>✅ Vue Task Manager</h1>
    <div class="input-row">
      <input v-model="title" @keyup.enter="add" placeholder="New task..." />
      <button @click="add">Add</button>
    </div>
    <p v-if="loading">Loading...</p>
    <ul>
      <li v-for="t in tasks" :key="t.id" :class="{ done: t.done }">
        <input type="checkbox" :checked="t.done" @change="toggle(t.id)" />
        <span>{{ t.title }}</span>
        <button class="del" @click="del(t.id)">✕</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.container { font-family: system-ui; max-width: 500px; margin: 40px auto; padding: 20px; }
.input-row { display: flex; gap: 8px; margin-bottom: 20px; }
input[type="text"], input:not([type]) { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #ccc; }
button { padding: 10px 20px; border-radius: 8px; border: none; background: #89b4fa; font-weight: 600; cursor: pointer; }
.del { background: #f38ba8; padding: 4px 10px; }
ul { list-style: none; padding: 0; }
li { display: flex; align-items: center; gap: 10px; padding: 10px; background: #f5f5f5; border-radius: 8px; margin-bottom: 6px; }
li.done span { text-decoration: line-through; color: #999; }
</style>
