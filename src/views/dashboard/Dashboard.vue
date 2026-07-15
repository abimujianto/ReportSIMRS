<template>
    <div class="dashboard">
        <section class="welcome-panel">
            <div>
                <span class="eyebrow">Report SIMRS</span>
                <h1>Selamat datang, {{ nama }}</h1>
                <p>Kelola penarikan data laporan rumah sakit dari satu dashboard yang lebih rapi dan ringan dipakai.</p>
            </div>

            <Button
                label="Tarik Data Malaria"
                icon="pi pi-database"
                class="quick-action"
                @click="router.push('/tarikdata/malaria')" />
        </section>

        <div class="stats-grid">
            <Card class="stat-card">
                <template #content>
                    <div class="stat-icon">
                        <i class="pi pi-database"></i>
                    </div>
                    <span>Menu Aktif</span>
                    <strong>Tarik Data</strong>
                </template>
            </Card>

            <Card class="stat-card">
                <template #content>
                    <div class="stat-icon soft">
                        <i class="pi pi-shield"></i>
                    </div>
                    <span>Status Login</span>
                    <strong>Administrator</strong>
                </template>
            </Card>

            <Card class="stat-card">
                <template #content>
                    <div class="stat-icon warm">
                        <i class="pi pi-calendar"></i>
                    </div>
                    <span>Hari Ini</span>
                    <strong>{{ today }}</strong>
                </template>
            </Card>
        </div>

        <Card class="activity-card">
            <template #content>
                <div class="activity-header">
                    <h2>Akses Cepat</h2>
                    <p>Mulai penarikan data laporan yang tersedia.</p>
                </div>

                <div class="quick-list">
                    <button
                        type="button"
                        class="quick-row"
                        @click="router.push('/tarikdata/malaria')">
                        <span class="row-icon">
                            <i class="pi pi-heart"></i>
                        </span>

                        <span>
                            <strong>Tarik Data Malaria</strong>
                            <small>Ambil data berdasarkan tanggal awal dan akhir.</small>
                        </span>

                        <i class="pi pi-arrow-right"></i>
                    </button>
                </div>
            </template>
        </Card>
    </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "primevue/button";
import Card from "primevue/card";

const router = useRouter();
const nama = localStorage.getItem("namaPegawai") || "Administrator";
const today = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
});
</script>
