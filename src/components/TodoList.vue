<template>
  <ul class="todo-list">
    <li v-for="t in todos" :key="t.id" :class="{completed: t.completed}">
      <div class="left">
        <input type="checkbox" :checked="t.completed" @change="$emit('toggle', t.id)" />
        <div class="text" v-if="editing !== t.id" @dblclick="startEdit(t)">{{ t.text }}</div>
        <input v-else v-model="editText" class="edit-input" @keyup.enter="saveEdit(t)" @blur="saveEdit(t)" />
      </div>
      <div class="actions">
        <button class="btn small" @click="$emit('delete', t.id)">Удалить</button>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({ todos: { type: Array, required: true } })
const emit = defineEmits(['toggle','delete','edit'])
const editing = ref(null)
const editText = ref('')
const startEdit = (t) => { editing.value = t.id; editText.value = t.text; }
const saveEdit = (t) => { if (editing.value === null) return; emit('edit', { id: t.id, text: editText.value }); editing.value = null; editText.value = '' }
</script>

<style scoped lang="scss">
.todo-list { list-style:none; padding:0; margin:0;
  li { display:flex; justify-content:space-between; align-items:center; padding:10px; border-radius:6px; background:#fff; border:1px solid #eee; margin-bottom:8px;
    &.completed { opacity:0.6; text-decoration: line-through; }
    .left { display:flex; gap:10px; align-items:center; .text{ cursor:text;} .edit-input{ padding:6px; } }
    .actions { .small{ background:#ef4444; color:#fff; border:none; padding:6px 8px; border-radius:6px;} }
  }
}
</style>
