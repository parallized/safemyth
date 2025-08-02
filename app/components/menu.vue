<script setup lang="ts"></script>

<template>
  <ul
    class="flex items-center justify-center gap-4 bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] px-8 py-4 font-serif"
  >
    <li>
      <NuxtLink
        to="/"
        class="text-[#f0d080] font-bold px-4 py-2 rounded-md transition-colors duration-300 hover:text-[#fff8dc] hover:bg-[#2a2a2a]"
      >
        首页
      </NuxtLink>
    </li>
    <li>
      <NuxtLink
        to="/spec"
        class="text-[#f0d080] font-bold px-4 py-2 rounded-md transition-colors duration-300 hover:text-[#fff8dc] hover:bg-[#2a2a2a]"
      >
        职业
      </NuxtLink>
    </li>

    <li>
      <NuxtLink
        to="/dungeon"
        class="text-[#f0d080] font-bold px-4 py-2 rounded-md transition-colors duration-300 hover:text-[#fff8dc] hover:bg-[#2a2a2a]"
      >
        副本
      </NuxtLink>
    </li>
  </ul>
</template>
