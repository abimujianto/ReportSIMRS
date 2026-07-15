<template>
    <div class="app-layout">
        <aside class="desktop-sidebar">
            <Sidebar />
        </aside>

        <section class="content-wrapper">
            <Topbar />

            <main class="page-wrapper">
                <router-view />
            </main>
        </section>

        <Drawer
            v-model:visible="layout.sidebar"
            class="mobile-drawer"
            position="left"
            :showCloseIcon="false">
            <Sidebar mobile />
        </Drawer>
    </div>
</template>

<script setup>
import Drawer from "primevue/drawer";
import Sidebar from "@/components/Sidebar.vue";
import Topbar from "@/components/Topbar.vue";
import { useLayoutStore } from "@/stores/layout";

const layout = useLayoutStore();
</script>
