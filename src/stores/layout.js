import { defineStore } from "pinia";

export const useLayoutStore = defineStore("layout",{

    state:()=>({

        sidebar:false

    }),

    actions:{

        toggleSidebar(){

            this.sidebar=!this.sidebar;

        },

        closeSidebar(){

            this.sidebar=false;

        }

    }

});