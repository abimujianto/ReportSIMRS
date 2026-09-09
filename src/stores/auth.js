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

            // ✅ Ganti ke Success (S Kapital)
            if (!result.Success) {
                throw new Error(result.Message || "Login gagal");
            }

            // ✅ Ambil properti dengan PascalCase sesuai JSON dari backend
            this.token = result.Token;
            this.idPegawai = result.IdPegawai;
            this.namaPegawai = result.NamaPegawai;

            // Simpan ke LocalStorage
            localStorage.setItem("token", result.Token);
            localStorage.setItem("idPegawai", result.IdPegawai);
            localStorage.setItem("namaPegawai", result.NamaPegawai);

            return result;
        },

        logout() {
            localStorage.clear();
            this.token = null;
            this.idPegawai = null;
            this.namaPegawai = null;
        }
    }
});