<script setup lang="ts">
import Appfooter from "~/components/footer/appfooter.vue";
import Appheader from "~/components/header/appheader.vue";
</script>

<template>
  <Appheader />
  <main>
    <slot />
  </main>
  <Appfooter />
</template>
