<script setup lang="ts">
import { ref, onMounted } from 'vue'

const message = ref('')

onMounted(async () => {
  const res = await fetch('/api/hello')
  const data: { message: string } = await res.json()
  message.value = data.message
})
</script>

<template>
  <p>{{ message }}</p>
</template>