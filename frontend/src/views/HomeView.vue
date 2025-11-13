<script setup>
import { ref, onMounted } from "vue";
import api from "../lib/api";

const status = ref("loading...");
const time = ref("");

onMounted(async () => {
  try {
    const { data } = await api.get("/health");
    status.value = data.status;
    time.value = new Date(data.time).toLocaleString();
  } catch (e) {
    status.value = "error";
  }
});
</script>


<template>
  <section class="max-w-3xl mx-auto px-4 pt-10 pb-16">
    <div class="rounded-2xl border p-6 shadow-sm bg-white">
      <h2 class="text-2xl font-semibold mb-2">Backend Health</h2>
      <p class="text-gray-600">
        status: <span class="font-mono">{{ status }}</span>
      </p>
      <p class="text-gray-600">
        time: <span class="font-mono">{{ time }}</span>
      </p>
    </div>
  </section>
</template>