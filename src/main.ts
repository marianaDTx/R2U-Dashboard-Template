import { createApp } from 'vue';
import App from './App.vue';
import DashboardPlugin from './plugins/dashboard';

const app = createApp(App);

// Install dashboard plugin (includes Naive UI setup)
app.use(DashboardPlugin);

app.mount('#app');
