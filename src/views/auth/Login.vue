<template>

<div class="login-page">

    <div class="background">

        <div class="circle circle1"></div>

        <div class="circle circle2"></div>

        <div class="circle circle3"></div>

    </div>

    <div class="login-card">

        <div class="logo">

            <div class="logo-icon">

                <i class="pi pi-chart-bar"></i>

            </div>

            <h1>Report SIMRS</h1>

            <p>

                Rumah Sakit Kanujoso Djatiwibowo

            </p>

        </div>

        <div class="form">

            <div class="field">

                <label>

                    Username

                </label>

                <IconField>

                    <InputIcon class="pi pi-user"/>

                    <InputText

                        class="w-full"

                        v-model="username"

                        placeholder="Masukkan username"

                    />

                </IconField>

            </div>

            <div class="field">

                <label>

                    Password

                </label>

                <IconField>

                    <InputIcon class="pi pi-lock"/>

                    <Password

                        v-model="password"

                        class="w-full"

                        inputClass="w-full"

                        :feedback="false"

                        toggleMask

                        placeholder="Masukkan password"

                        @keyup.enter="doLogin"

                    />

                </IconField>

            </div>

            <Button

                label="Masuk"

                icon="pi pi-sign-in"

                class="login-button"

                :loading="loading"

                @click="doLogin"

            />

            <Message

                severity="error"

                class="mt-4"

                v-if="error">

                {{ error }}

            </Message>

        </div>

    </div>

</div>

</template>

<script setup>

    import { ref } from "vue";

    import { useRouter } from "vue-router";

    import { useAuthStore } from "@/stores/auth";

    const router=useRouter();

    const auth=useAuthStore();

    const username=ref("");

    const password=ref("");

    const loading=ref(false);

    const error=ref("");

    const doLogin=async()=>{

        error.value="";

        loading.value=true;

        try{ 
            await auth.login( 
                username.value, 
                password.value 
            ); 
            router.push({ name: "Dashboard" }); 
        } 
        catch(ex){ 
            // 1. Jika error dikirim dari Backend via HTTP Response (seperti 400, 404, 500)
            if (ex.response && ex.response.data) {
                error.value = ex.response.data.Message 
                        || ex.response.data.message 
                        || "Terjadi kesalahan pada server.";
            } 
            // 2. Jika error dilempar dari Pinia Store (`throw new Error(...)`)
            else if (ex.message) {
                error.value = ex.message;
            } 
            // 3. Jika koneksi benar-benar putus / CORS terblokir
            else {
                error.value = "Tidak dapat terhubung ke server.";
            }
        }

        finally{

            loading.value=false;

        }

    }

</script>


<style scoped>

    .login-page{

        width:100%;
        min-height:100vh;

        display:flex;

        justify-content:center;

        align-items:center;

        overflow:hidden;

        position:relative;

        background:
        linear-gradient(
            135deg,
            #eef5ff 0%,
            #f8fbff 45%,
            #ffffff 100%
        );

    }

    /* ================= BACKGROUND ================= */

    .background{

        position:absolute;

        inset:0;

        overflow:hidden;

    }

    .circle{

        position:absolute;

        border-radius:50%;

        filter:blur(80px);

        opacity:.45;

    }

    .circle1{

        width:420px;

        height:420px;

        background:#17b13a;

        top:-140px;

        left:-120px;

    }

    .circle2{

        width:350px;

        height:350px;

        background:#3fd267;

        right:-80px;

        bottom:-80px;

    }

    .circle3{

        width:250px;

        height:250px;

        background:#c8f2d4;

        left:45%;

        top:60%;

    }

    /* ================= CARD ================= */

    .login-card{

        position:relative;

        z-index:10;

        width:430px;

        padding:45px;

        border-radius:28px;

        background:rgba(255,255,255,.82);

        backdrop-filter:blur(18px);

        border:1px solid rgba(255,255,255,.6);

        box-shadow:

        0 20px 45px rgba(15,23,42,.08),

        0 8px 20px rgba(15,23,42,.05);

    }

    /* ================= LOGO ================= */

    .logo{

        text-align:center;

        margin-bottom:35px;

    }

    .logo-icon{

        width:78px;

        height:78px;

        margin:auto;

        border-radius:22px;

        display:flex;

        justify-content:center;

        align-items:center;

        font-size:34px;

        color:white;
 

        background:linear-gradient(
            135deg,
            #17b13a,
            #149933
        );

        box-shadow:
            0 12px 30px rgba(23,177,58,.35);
    

    }

    .logo h1{

        margin-top:18px;

        font-size:30px;

        font-weight:700;

        color:#14532d;

    }

    .logo p{

        margin-top:6px;

        color:#64748b;

        font-size:14px;

    }

    /* ================= FORM ================= */

    .field{

        margin-bottom:26px;

    }

    .field label{

        display:block;

        margin-bottom:10px;

        font-size:14px;

        font-weight:600;

        color:#334155;

    }

    /* ================= INPUT ================= */

    :deep(.p-inputtext){

        height:52px;

        border-radius:14px;

        border:1px solid #dbe4ef;

        transition:.25s;

    }

    :deep(.p-password-input){

        height:52px;

        border-radius:14px;

    }

    :deep(.p-inputtext:focus){

        border-color:#17b13a;

        box-shadow:
        0 0 0 4px rgba(23,177,58,.15);

    }

    :deep(.p-password){

        width:100%;

    }

    :deep(.p-password-input){

        width:100%;

    }

    /* ================= BUTTON ================= */

    .login-button{

            width:100%;

        height:54px;

        border:none;

        border-radius:15px;

        margin-top:12px;

        font-size:16px;

        font-weight:600;

        background:linear-gradient(
            135deg,
            #17b13a,
            #149933
        );

        transition:.3s;

    }

    .login-button:hover{

        transform:translateY(-2px);

        box-shadow:

        0 12px 30px rgba(23,177,58,.35);

    }

    /* ================= MESSAGE ================= */

    :deep(.p-message){

        border-radius:14px;

    }

    /* ================= MOBILE ================= */

    @media(max-width:768px){

        .login-card{

            width:92%;

            padding:32px;

            border-radius:22px;

        }

        .logo h1{

            font-size:25px;

        }

    } 
</style>