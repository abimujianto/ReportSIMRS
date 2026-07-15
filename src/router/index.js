import { createRouter, createWebHistory } from "vue-router";

import Login from "@/views/auth/Login.vue";
import Dashboard from "@/views/dashboard/Dashboard.vue";
import MalariaReport from "@/views/reports/MalariaReport.vue";
import IrnaReport from "@/views/reports/IrnaReport.vue";

import MainLayout from "@/layouts/MainLayout.vue";

const router = createRouter({

    history: createWebHistory(),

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
