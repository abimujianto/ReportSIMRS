import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'

import { createPinia } from 'pinia'
import router from './router'

import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

import "@fontsource/inter";
import "./style.css";

import InputText from "primevue/inputtext";
import Password from "primevue/password";
import Button from "primevue/button";
import Message from "primevue/message";
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";

const app = createApp(App)

app.use(createPinia())

app.use(router)

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: false
        }
    }
});

app.component("InputText", InputText);

app.component("Password", Password);

app.component("Button", Button);

app.component("Message", Message);

app.component("IconField", IconField);

app.component("InputIcon", InputIcon);

app.mount('#app')