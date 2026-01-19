<script setup lang="ts">
const isOpen = ref(false);
</script>

<template>
  <header class="w-full border-b bg-neutral-200">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
      <!-- App Title -->
      <NuxtLink to="/" class="text-lg sm:text-xl font-bold text-gray-900">
        Student Manager
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-6">
        <NuxtLink
          to="/students"
          class="text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          Student List
        </NuxtLink>
        <NuxtLink
          to="/sign-up"
          class="text-sm font-medium text-gray-700 hover:text-gray-900"
        >
          Sign Up
        </NuxtLink>
      </nav>

      <!-- Mobile Menu Button -->
      <button @click="isOpen = !isOpen" class="md:hidden text-gray-700">
        <svg
          class="w-6 h-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile Nav -->
    <div v-if="isOpen" class="md:hidden border-t bg-neutral-200">
      <nav class="flex flex-col gap-2 px-4 py-4">
        <NuxtLink
          to="/students"
          @click="isOpen = false"
          class="rounded px-2 py-2 text-sm font-medium text-gray-700 hover:bg-neutral-300"
        >
          Student List
        </NuxtLink>

        <NuxtLink
          to="/students/create"
          @click="isOpen = false"
          class="rounded px-2 py-2 text-sm font-medium text-gray-700 hover:bg-neutral-300"
        >
          Add Student
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
