<template>
  <div class="app-container">
    <n-config-provider :theme="lightTheme">
      <n-message-provider>
        <header class="app-header">
          <h1>Dashboard Plugin Interactive Demo</h1>
          <p class="subtitle">
            Explore all chart types with fully auto-generated configuration forms.
            Select a chart type, choose number of series, configure options, and render!
          </p>
        </header>
        
        <div class="content">
          <div class="form-panel">
            <n-card title="Chart Configuration" :bordered="true">
              <ChartForm @render-chart="handleRenderChart" />
            </n-card>
          </div>
          
          <div class="chart-panel">
            <n-card title="Chart Display" :bordered="true">
              <div v-if="!chartBuilder" class="placeholder">
                <n-empty 
                  description="Select a chart type and click 'Render Chart' to begin"
                  size="large"
                />
              </div>
              <ChartRenderer v-else :builder="chartBuilder" />
            </n-card>
          </div>
        </div>
      </n-message-provider>
    </n-config-provider>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ChartBuilder } from '@r2ut/r2ut-dashboards-apexcharts';
import { 
  NConfigProvider, 
  NCard, 
  NEmpty, 
  NMessageProvider,
  lightTheme 
} from 'naive-ui';
import ChartForm from './components/ChartForm.vue';
import ChartRenderer from './components/ChartRenderer.vue';
import { generateMockData } from './utils/dataGenerator';

const chartBuilder = ref<any>(null);

const handleRenderChart = async (config: any) => {
  try {
    // Get configuration from the event
    const { chartType, globalConfig, seriesConfigs } = config;
    
    if (!chartType || !globalConfig || !seriesConfigs.length) {
      console.error('Invalid configuration', config);
      return;
    }
    
    // Build chart with selected configuration
    const builder = await ChartBuilder.buildChart(
      chartType,
      globalConfig,
      seriesConfigs,
      generateMockData,  // Data generator ignores aggregation/window params
    );
    
    // Set date range (fixed 24 hours for demo)
    const to = new Date();
    const from = new Date(to.getTime() - 24 * 60 * 60 * 1000);
    builder.updateDateRange(from, to);
    
    // CRITICAL: Wait for data to load by forcing the builder to update
    // This calls updateData() which is async, ensuring data is ready before rendering
    await builder.getVNode();
    
    // Now assign to reactive ref - ChartRenderer will render with loaded data
    chartBuilder.value = builder;
  } catch (error) {
    console.error('Error building chart:', error);
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #f5f5f5;
}

#app {
  width: 100%;
  min-height: 100vh;
}
</style>

<style scoped>
.app-container {
  padding: 24px;
  max-width: 1800px;
  margin: 0 auto;
  min-height: 100vh;
}

.app-header {
  margin-bottom: 24px;
}

.app-header h1 {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 16px;
  color: #666;
  line-height: 1.5;
}

.content {
  display: grid;
  grid-template-columns: 450px 1fr;
  gap: 24px;
  min-height: 600px;
}

.form-panel {
  height: fit-content;
  max-height: calc(100vh - 200px);
  overflow-y: auto;
}

.chart-panel {
  min-height: 500px;
  display: flex;
  flex-direction: column;
}

.chart-panel :deep(.n-card) {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.chart-panel :deep(.n-card__content) {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0;
}

.placeholder {
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Responsive design */
@media (max-width: 1024px) {
  .content {
    grid-template-columns: 1fr;
  }
  
  .form-panel {
    max-height: none;
  }
}
</style>
