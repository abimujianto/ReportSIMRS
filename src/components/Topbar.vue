<template>
    <header class="topbar">
        <div class="topbar-left">
            <Button
                icon="pi pi-bars"
                severity="secondary"
                text
                rounded
                class="menu-btn"
                @click="layout.toggleSidebar()" />

            <div class="title">
                <h2>{{ pageTitle }}</h2>
                <span>{{ currentDate }}</span>
            </div>
        </div>

        <div class="topbar-right">
            <div class="profile">
                <Avatar :label="initial" shape="circle" size="large" />

                <div>
                    <div class="name">{{ nama }}</div>
                    <small>Administrator</small>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import Avatar from "primevue/avatar";
import Button from "primevue/button";
import { useLayoutStore } from "@/stores/layout";

const route = useRoute();
const layout = useLayoutStore();
const nama = localStorage.getItem("namaPegawai") || "Administrator";

const pageTitle = computed(() => route.meta.title || "Report SIMRS");

const initial = computed(() => {
    return nama
        .split(" ")
        .map((item) => item[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
});

const currentDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});
</script>
