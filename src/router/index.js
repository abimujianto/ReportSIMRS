import { createRouter, createWebHistory } from "vue-router";

import Login from "@/views/auth/Login.vue";
import Dashboard from "@/views/dashboard/Dashboard.vue";
import MalariaReport from "@/views/reports/MalariaReport.vue";
import IrnaReport from "@/views/reports/IrnaReport.vue";
import BukuRegisterAllReport from "@/views/reports/BukuRegisterAllReport.vue";
import PatologiKlinik from "@/views/reports/PatologiKlinik.vue";
import Radiologi from "@/views/reports/Radiologi.vue";
import TindakanPelayanan from "@/views/reports/TindakanPelayanan.vue";

import MainLayout from "@/layouts/MainLayout.vue";

const router = createRouter({

    history: createWebHistory(import.meta.env.BASE_URL),

    routes:[

        {

            path:"/login",

            component:Login

        },

        {

            path:"/",

            component:MainLayout,

            meta:{ requiresAuth:true },

            children:[

                {

                    path:"",

                    redirect:"/dashboard"

                },

                {

                    path:"dashboard",

                    name: "Dashboard",
                    
                    component:Dashboard,

                    meta:{ title:"Dashboard" }

                },

                {

                    path:"tarikdata/malaria",

                    component:MalariaReport,

                    meta:{ title:"Tarik Data Malaria" }

                },

                {

                    path:"reports/malaria",

                    redirect:"/tarikdata/malaria"

                },
                 {

                    path:"tarikdata/irna",

                    component:IrnaReport,

                    meta:{ title:"Tarik Data Irna Masuk Bulan" }

                },
                
                {

                    path:"reports/irna",

                    redirect:"/tarikdata/irna"

                },

                {

                    path:"tarikdata/bukuregisterall",

                    component:BukuRegisterAllReport,

                    meta:{ title:"Tarik Data IGD, Irja, Rehab, Hemod" }

                }, 

                {

                    path:"reports/bukuregisterall",

                    redirect:"/tarikdata/bukuregisterall"

                },

                {

                    path:"tarikdata/patologiklinik",

                    component:PatologiKlinik,

                    meta:{ title:"Tarik Data Patologi Klinik" }

                }, 

                {

                    path:"reports/patologiklinik",

                    redirect:"/tarikdata/patologiklinik"

                },

                {

                    path:"tarikdata/radiologi",

                    component:Radiologi,

                    meta:{ title:"Tarik Data Radiologi" }

                }, 

                {

                    path:"reports/radiologi",

                    redirect:"/tarikdata/radiologi"

                },

                {

                    path:"tarikdata/tindakanPelayanan",

                    component:TindakanPelayanan,

                    meta:{ title:"Tarik Data tindakanPelayanan" }

                }, 

                {

                    path:"reports/tindakanPelayanan",

                    redirect:"/tarikdata/tindakanPelayanan"

                }

            ]

        }

    ]

});

router.beforeEach((to,from,next)=>{

    const token = localStorage.getItem("token");

    if(to.meta.requiresAuth && !token){

        next("/login");

        return;

    }

    if(to.path==="/login" && token){

        next("/dashboard");

        return;

    }

    next();

});

export default router;
