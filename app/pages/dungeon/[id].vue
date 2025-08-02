<script setup lang="ts">
import { useRoute } from "vue-router";
import { DUNGEON_GUIDES } from "~/const/dungeon-guides";

const route = useRoute();
const guide = DUNGEON_GUIDES.find((d) => d.id === Number(route.params.id));

if (!guide) {
  // fallback
  throw new Error("找不到副本指南 " + route.params.id);
}
</script>

<template>
  <div
    class="max-w-3xl mx-auto p-6 bg-gray-900 text-gray-100 rounded-lg shadow-lg space-y-6"
  >
    <header>
      <h1 class="text-4xl font-extrabold text-gold mb-2">{{ guide.name }}</h1>
      <p class="text-sm italic text-gray-400">{{ guide.description }}</p>
    </header>

    <section v-if="guide.routeVideoUrl">
      <a
        :href="guide.routeVideoUrl"
        target="_blank"
        rel="noopener"
        class="inline-block bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded"
      >
        查看路线视频
      </a>
    </section>

    <section v-if="guide.skipTrash">
      <h2 class="text-2xl font-semibold text-gold">跳怪 / 开门技巧</h2>
      <p class="text-gray-300">{{ guide.skipTrash }}</p>
    </section>

    <section>
      <h2 class="text-2xl font-semibold text-gold">机制解析</h2>
      <ul class="space-y-1 mt-3">
        <li v-for="d in guide.bosses" :key="d.id" class="cursor-pointer">
          <details
            class="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-all"
          >
            <summary class="font-bold">{{ d.name }}</summary>
            <ul class="mt-2 list-disc list-inside">
              <li v-for="m in d.mechanics" :key="m.name">
                <span class="font-semibold">{{ m.name }}:</span> {{ m.detail }}
              </li>
            </ul>
            <p v-if="d.tips" class="mt-2 text-gray-400 whitespace-pre-line">
              {{ d.tips.join("\n") }}
            </p>
          </details>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.text-gold {
  color: #f0d080;
}
</style>
