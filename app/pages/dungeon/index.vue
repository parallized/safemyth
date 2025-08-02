<script setup lang="ts">
import { DUNGEON_GUIDES } from "~/const/dungeon-guides";

const dungeons = computed(() => {
  return DUNGEON_GUIDES;
});
</script>

<template>
  <div
    class="max-w-3xl mx-auto p-6 bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] rounded-lg shadow-md text-[#f0e6d2]"
  >
    <header class="mb-4 border-b border-gray-700 pb-2">
      <h1 class="text-2xl font-bold tracking-wide">副本列表</h1>
    </header>

    <ul class="space-y-3">
      <li
        v-for="item in dungeons"
        :key="item.name"
        class="bg-[#2a2a2a] hover:bg-[#3a3a3a] transition-colors rounded-md px-4 py-3 border border-transparent hover:border-[#f0d080]"
      >
        <NuxtLink
          :to="item.href"
          class="block text-lg font-semibold text-[#f0d080] hover:text-[#fff8dc] transition"
        >
          {{ item.name }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
