import { defineStore } from "pinia";
import api from "../services/api";

export const useAuthStore = defineStore("auth", {

    state: () => ({

        token: localStorage.getItem("token"),

        idPegawai: localStorage.getItem("idPegawai"),

        namaPegawai: localStorage.getItem("namaPegawai")

    }),

    actions: {

        async login(username, password) {

            const response = await api.post("/Auth/login", {

                username,

                password

            });

            const result = response.data;

            if (!result.success) {

                throw new Error(result.message);

            }

            this.token = result.token;

            this.idPegawai = result.idPegawai;

            this.namaPegawai = result.namaPegawai;

            localStorage.setItem("token", result.token);

            localStorage.setItem("idPegawai", result.idPegawai);

            localStorage.setItem("namaPegawai", result.namaPegawai);

        },

        logout() {

            localStorage.clear();

            this.token = null;

            this.idPegawai = null;

            this.namaPegawai = null;

        }

    }

});