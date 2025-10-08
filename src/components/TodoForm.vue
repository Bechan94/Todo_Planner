<template>
  <form @submit.prevent="submit" class="todo-form">
    <input v-model="text" placeholder="Добавить задачу..." class="input" />
    <button class="btn" type="submit">Добавить</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
const text = ref('')
const emit = defineEmits(['add'])
const submit = () => {
  if (!text.value.trim()) return
  emit('add', text.value.trim())
  text.value = ''
}
</script>

<style scoped lang="scss">
.todo-form {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  .input { flex:1; padding:8px; border-radius:6px; border:1px solid #ccc; }
  .btn { padding:8px 12px; border-radius:6px; background:#2563eb; color:#fff; border:none; }
}
</style>
