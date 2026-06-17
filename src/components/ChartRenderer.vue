<template>
  <div class="chart-container">
    <component :is="vnode" v-if="vnode && !isLoading" />
    <div v-else class="loading">
      <n-spin size="large" />
      <p>Loading chart...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { shallowRef, nextTick, markRaw, ref, type Component, watch, watchEffect } from "vue";
import type { ChartConstructor, ChartTypeEnum } from "@r2ut/r2ut-dashboards-apexcharts";

const props = defineProps<{
    builder: ChartConstructor<ChartTypeEnum>;
}>();

const vnode = shallowRef<Component | null>(null);

const isLoading = ref(false);

const initialized = ref(false);

watchEffect(async () => {
    if (!props.builder) return;
    if (initialized.value) return;

    isLoading.value = true;

    const comp = await props.builder.build()();
    vnode.value = markRaw(comp);

    await nextTick();

    isLoading.value = false;
    initialized.value = true;
});

watch(
    () => props.builder,
    () => (initialized.value = false),
);
</script>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 400px;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
}

.chart-container > :deep(*) {
  flex: 1;
  height: 100% !important;
  width: 100% !important;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: #666;
}
</style>
