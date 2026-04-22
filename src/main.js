import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "@/assets/css/style.css";
import { createPinia } from "pinia";

// Import global components
import Navbar from "@/components/Navbar.vue";
import Footer from "@/components/Footer.vue";
import Layout from "@/components/Layout.vue";

const app = createApp(App);

// Register global components
app.component('Navbar', Navbar);
app.component('Footer', Footer);
app.component('Layout', Layout);

app.use(createPinia());
app.use(router);
app.mount("#app");