<template>
    <aside class="sidebar" :class="{ 'is-mobile': mobile }">
        <div class="sidebar-header">
            <div class="logo">
                <i class="pi pi-chart-bar"></i>
            </div>

            <div>
                <h2>Report SIMRS</h2>
                <small>RSUD dr. Kanujoso</small>
            </div>
        </div>

        <nav class="sidebar-menu">
            <RouterLink
                to="/dashboard"
                class="menu-item"
                @click="handleNavigate">
                <span class="icon">
                    <i class="pi pi-home"></i>
                </span>
                <span>Dashboard</span>
            </RouterLink>

            <div class="menu-group">
                <button
                    type="button"
                    class="menu-item menu-toggle"
                    @click="tarikDataOpen = !tarikDataOpen">
                    <span class="icon">
                        <i class="pi pi-database"></i>
                    </span>
                    <span>Tarik Data</span>
                    <i
                        class="pi chevron"
                        :class="tarikDataOpen ? 'pi-chevron-down' : 'pi-chevron-right'"></i>
                </button>

                <Transition name="slide">
                    <div v-show="tarikDataOpen" class="submenu">
                        <RouterLink
                            to="/tarikdata/malaria"
                            class="submenu-item"
                            @click="handleNavigate">
                            <i class="pi pi-angle-right"></i>
                            <span>Malaria</span>
                        </RouterLink>
                    </div>
                </Transition>
                <Transition name="slide">
                    <div v-show="tarikDataOpen" class="submenu">
                        <RouterLink
                            to="/tarikdata/irna"
                            class="submenu-item"
                            @click="handleNavigate">
                            <i class="pi pi-angle-right"></i>
                            <span>IRNA</span>
                        </RouterLink>
                    </div>
                </Transition>
                <Transition name="slide">
                    <div v-show="tarikDataOpen" class="submenu">
                        <RouterLink
                            to="/tarikdata/bukuregisterall"
                            class="submenu-item"
                            @click="handleNavigate">
                            <i class="pi pi-angle-right"></i>
                            <span>IGD, IRJA, Rehab, HD</span>
                        </RouterLink>
                    </div>
                </Transition>
                <Transition name="slide">
                    <div v-show="tarikDataOpen" class="submenu">
                        <RouterLink
                            to="/tarikdata/patologiklinik"
                            class="submenu-item"
                            @click="handleNavigate">
                            <i class="pi pi-angle-right"></i>
                            <span>Patologi Klinik</span>
                        </RouterLink>
                    </div>
                </Transition>
                <Transition name="slide">
                    <div v-show="tarikDataOpen" class="submenu">
                        <RouterLink
                            to="/tarikdata/radiologi"
                            class="submenu-item"
                            @click="handleNavigate">
                            <i class="pi pi-angle-right"></i>
                            <span>Radiologi</span>
                        </RouterLink>
                    </div>
                </Transition>
                
                <Transition name="slide">
                    <div v-show="tarikDataOpen" class="submenu">
                        <RouterLink
                            to="/tarikdata/tindakanPelayanan"
                            class="submenu-item"
                            @click="handleNavigate">
                            <i class="pi pi-angle-right"></i>
                            <span>Tindakan Pelayanan</span>
                        </RouterLink>
                    </div>
                </Transition>
            </div>
        </nav>

        <div class="sidebar-footer">
            <div class="user">
                <Avatar :label="initial" shape="circle" size="large" />

                <div>
                    <div class="name">{{ nama }}</div>
                    <small>Administrator</small>
                </div>
            </div>

            <Button
                label="Logout"
                icon="pi pi-sign-out"
                severity="danger"
                outlined
                class="logout-btn"
                @click="logout" />
        </div>
    </aside>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import Avatar from "primevue/avatar";
import Button from "primevue/button";
import { useAuthStore } from "@/stores/auth";
import { useLayoutStore } from "@/stores/layout";

const props = defineProps({
    mobile: {
        type: Boolean,
        default: false
    }
});

const router = useRouter();
const auth = useAuthStore();
const layout = useLayoutStore();

const nama = localStorage.getItem("namaPegawai") || "Administrator";
const tarikDataOpen = ref(true);

const initial = computed(() => {
    return nama
        .split(" ")
        .map((item) => item[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
});

const handleNavigate = () => {
    if (props.mobile) {
        layout.closeSidebar();
    }
};

const logout = () => {
    auth.logout();
    layout.closeSidebar();
    router.push("/login");
};
</script>
