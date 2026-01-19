<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="w-full border-t bg-neutral-200">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center md:flex-row"
    >
      <p class="text-sm text-gray-600">
        © {{ year }}
        <NuxtLink to="/" class="font-medium hover:text-gray-900">
          Your App
        </NuxtLink>
        . All rights reserved.
      </p>

      <div class="flex space-x-4 text-sm text-gray-500">
        <NuxtLink to="/privacy" class="hover:text-gray-900"> Privacy </NuxtLink>
        <NuxtLink to="/terms" class="hover:text-gray-900"> Terms </NuxtLink>
      </div>
    </div>
  </footer>
</template>
