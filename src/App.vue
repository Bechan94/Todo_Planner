<template>
  <div :class="['app', theme]">
    <header class="header">
      <h1>ToDo Planner</h1>
      <div class="controls">
        <button @click="toggleTheme" class="btn theme-btn">{{ theme === 'dark' ? 'Светлая' : 'Тёмная' }} тема</button>
        <button @click="clearCompleted" class="btn danger">Очистить выполненные</button>
      </div>
    </header>

    <main class="container">
      <todo-form @add="addTodo" />
      <todo-list
        :todos="filteredTodos"
        @toggle="toggleTodo"
        @delete="deleteTodo"
        @edit="editTodo"
      />
      <div class="footer-bar">
        <div>{{ remaining }} невыполнено</div>
        <div class="filters">
          <button :class="{active: filter==='all'}" @click="filter='all'">Все</button>
          <button :class="{active: filter==='active'}" @click="filter='active'">Активные</button>
          <button :class="{active: filter==='completed'}" @click="filter='completed'">Выполненные</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'

const todos = ref([])
const filter = ref('all')
const theme = ref('light')


const LS_TODOS = 'todo_planner_todos'
const LS_THEME = 'todo_planner_theme'

onMounted(() => {
  const raw = localStorage.getItem(LS_TODOS)
  if (raw) {
    try { todos.value = JSON.parse(raw) } catch { todos.value = [] }
  }
  const th = localStorage.getItem(LS_THEME)
  if (th) theme.value = th
})

watch(todos, (v) => {
  localStorage.setItem(LS_TODOS, JSON.stringify(v))
}, { deep: true })

watch(theme, (t) => {
  localStorage.setItem(LS_THEME, t)
})

const addTodo = (text) => {
  todos.value.unshift({ id: Date.now().toString(), text, completed: false, createdAt: Date.now() })
}

const toggleTodo = (id) => {
  const t = todos.value.find(x => x.id === id)
  if (t) t.completed = !t.completed
}

const deleteTodo = (id) => {
  todos.value = todos.value.filter(x => x.id !== id)
}

const editTodo = (payload) => {
  const t = todos.value.find(x => x.id === payload.id)
  if (t) t.text = payload.text
}

const clearCompleted = () => {
  todos.value = todos.value.filter(x => !x.completed)
}

const remaining = computed(() => todos.value.filter(x => !x.completed).length)

const filteredTodos = computed(() => {
  if (filter.value === 'active') return todos.value.filter(t => !t.completed)
  if (filter.value === 'completed') return todos.value.filter(t => t.completed)
  return todos.value
})

const toggleTheme = () => theme.value = theme.value === 'light' ? 'dark' : 'light'
</script>

<style scoped>

</style>
