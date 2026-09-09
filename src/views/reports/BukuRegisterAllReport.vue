<template>
    <div class="report-page">
        <Card class="filter-card">
            <template #content>
                <div class="filter-header">
                    <div>
                        <span class="eyebrow">Tarik Data</span>
                        <h1>Buku Register All</h1>
                        <p>Ambil data buku register all dari API berdasarkan rentang tanggal.</p>
                    </div>

                    <Tag
                        :value="`${reports.length} data`"
                        severity="success"
                        rounded />
                </div>

                <div class="filter-grid">

                    <div class="field">
                        <label for="kd-instalasi">Instalasi</label>
                        <Dropdown
                            id="kd-instalasi"
                            v-model="kdInstalasi"
                            :options="instalasiList"
                            optionLabel="label"
                            optionValue="value"
                            placeholder="Pilih Instalasi"
                            fluid />
                    </div>

                    <div class="field">
                        <label for="start-date">Tanggal Awal</label>
                        <DatePicker
                            inputId="start-date"
                            v-model="startDate"
                            dateFormat="yy-mm-dd"
                            showIcon
                            showButtonBar
                            fluid />
                    </div>

                    <div class="field">
                        <label for="end-date">Tanggal Akhir</label>
                        <DatePicker
                            inputId="end-date"
                            v-model="endDate"
                            dateFormat="yy-mm-dd"
                            showIcon
                            showButtonBar
                            fluid />
                    </div>

                    <div class="filter-actions">
                        <Button
                            label="Tarik Data"
                            icon="pi pi-search"
                            :loading="loading"
                            @click="loadData" />

                        <Button
                            label="Export Excel"
                            icon="pi pi-download"
                            severity="secondary"
                            outlined
                            :disabled="!reports.length"
                            @click="exportExcel" />
                    </div>
                </div>

                <Message v-if="error" severity="error" class="mt-4">
                    {{ error }}
                </Message>
            </template>
        </Card>

        <Card class="table-card">
            <template #content>
                <DataTable
                    :value="reports"
                    :loading="loading"
                    paginator
                    :rows="10"
                    :rowsPerPageOptions="[10, 25, 50]"
                    scrollable
                    scrollHeight="560px"
                    stripedRows
                    showGridlines
                    dataKey="rowKey"
                    responsiveLayout="scroll"
                    class="report-table">
                    <template #empty>
                        <div class="empty-state">
                            <i class="pi pi-inbox"></i>
                            <strong>Belum ada data</strong>
                            <span>Pilih tanggal awal dan akhir, lalu tekan Tarik Data.</span>
                        </div>
                    </template>

                    <Column header="No" frozen style="width: 72px">
                        <template #body="{ index }">
                            {{ index + 1 }}
                        </template>
                    </Column>

                    <Column field="noPendaftaran" header="No Pendaftaran" sortable style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "noPendaftaran") }}</template>
                    </Column>

                    <Column field="tglPendaftaran" header="Tgl Pendaftaran" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "tglPendaftaran") }}</template>
                    </Column>

                    <Column field="tglDirujuk" header="Tgl Dirujuk" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "tglDirujuk") }}</template>
                    </Column>

                    <Column field="noCM" header="No CM" sortable style="min-width: 130px">
                        <template #body="{ data }">{{ getValue(data, "noCM") }}</template>
                    </Column>

                    <Column field="namaLengkap" header="Nama Lengkap" sortable style="min-width: 220px">
                        <template #body="{ data }">
                            <strong>{{ getValue(data, "namaLengkap") }}</strong>
                        </template>
                    </Column>

                    <Column field="jenisKelamin" header="Jenis Kelamin" style="min-width: 120px">
                        <template #body="{ data }">{{ getValue(data, "jenisKelamin") }}</template>
                    </Column>

                    <Column field="jenisPasien" header="Jenis Pasien" style="min-width: 120px">
                        <template #body="{ data }">{{ getValue(data, "jenisPasien") }}</template>
                    </Column>

                    <Column field="kecamatan" header="Kecamatan" style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "kecamatan") }}</template>
                    </Column>

                    <Column field="statusPasienRS" header="Status Pasien RS" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "statusPasienRS") }}</template>
                    </Column>

                    <Column field="statusPasienRuangan" header="Status Pasien Ruangan" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "statusPasienRuangan") }}</template>
                    </Column>

                    <Column field="caraMasuk" header="Cara Masuk" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "caraMasuk") }}</template>
                    </Column>

                    <Column field="ruanganPerujuk" header="Ruangan Perujuk" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "ruanganPerujuk") }}</template>
                    </Column>

                    <Column field="statusKeluar" header="Status Keluar" style="min-width: 140px">
                        <template #body="{ data }">{{ getValue(data, "statusKeluar") }}</template>
                    </Column>

                    <Column field="statusPulang" header="Status Pulang" style="min-width: 140px">
                        <template #body="{ data }">{{ getValue(data, "statusPulang") }}</template>
                    </Column>

                    <Column field="kondisiPulang" header="Kondisi Pulang" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "kondisiPulang") }}</template>
                    </Column>

                    <Column field="tglKeluar" header="Tgl Keluar" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "tglKeluar") }}</template>
                    </Column>

                    <Column field="noKamarNoBed" header="No Kamar No Bed" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "noKamarNoBed") }}</template>
                    </Column>

                    <Column field="kelasPelayanan" header="Kelas Pelayanan" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "kelasPelayanan") }}</template>
                    </Column>

                    <Column field="namaSubInstalasi" header="Nama Sub Instalasi" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "namaSubInstalasi") }}</template>
                    </Column>

                    <Column field="kdRuangan" header="Kd Ruangan" style="min-width: 120px">
                        <template #body="{ data }">{{ getValue(data, "kdRuangan") }}</template>
                    </Column>

                    <Column field="namaRuangan" header="Nama Ruangan" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "namaRuangan") }}</template>
                    </Column>

                    <Column field="kdInstalasi" header="Kd Instalasi" style="min-width: 120px">
                        <template #body="{ data }">{{ getValue(data, "kdInstalasi") }}</template>
                    </Column>

                    <Column field="namaInstalasi" header="Nama Instalasi" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "namaInstalasi") }}</template>
                    </Column>

                    <Column field="umur" header="Umur" style="min-width: 110px">
                        <template #body="{ data }">{{ getValue(data, "umur") }}</template>
                    </Column>

                    <Column field="diagnosa" header="Diagnosa" style="min-width: 260px">
                        <template #body="{ data }">{{ getValue(data, "diagnosa") }}</template>
                    </Column>
                </DataTable>
            </template>
        </Card>
    </div>
</template>

<script setup>
import { ref } from "vue";
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import DatePicker from "primevue/datepicker";
import Dropdown from "primevue/dropdown";
import Message from "primevue/message";
import Tag from "primevue/tag";
import { getBukuRegisterAll } from "@/services/reportService";

const reports = ref([]);
const loading = ref(false);
const error = ref("");

const kdInstalasi = ref("02"); // default ke IRJA (02)
const instalasiList = [
    { label: "IGD", value: "01" },
    { label: "IRJA", value: "02" },
    { label: "Rehab Medik", value: "06" },
    { label: "Hemodialisa / HD", value: "22" }
];

const today = new Date();
const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

const startDate = ref(firstDayOfMonth);
const endDate = ref(today);

const reportColumns = [
    { header: "No" },
    { header: "No Pendaftaran", key: "noPendaftaran" },
    { header: "Tgl Pendaftaran", key: "tglPendaftaran", type: "date" },
    { header: "Tgl Dirujuk", key: "tglDirujuk", type: "date" },
    { header: "No CM", key: "noCM" },
    { header: "Nama Lengkap", key: "namaLengkap" },
    { header: "Jenis Kelamin", key: "jenisKelamin" },
    { header: "Jenis Pasien", key: "jenisPasien" },
    { header: "Kecamatan", key: "kecamatan" },
    { header: "Status Pasien RS", key: "statusPasienRS" },
    { header: "Status Pasien Ruangan", key: "statusPasienRuangan" },
    { header: "Cara Masuk", key: "caraMasuk" },
    { header: "Ruangan Perujuk", key: "ruanganPerujuk" },
    { header: "Status Keluar", key: "statusKeluar" },
    { header: "Status Pulang", key: "statusPulang" },
    { header: "Kondisi Pulang", key: "kondisiPulang" },
    { header: "Tgl Keluar", key: "tglKeluar", type: "date" },
    { header: "No Kamar No Bed", key: "noKamarNoBed" },
    { header: "Kelas Pelayanan", key: "kelasPelayanan" },
    { header: "Nama Sub Instalasi", key: "namaSubInstalasi" },
    { header: "Kd Ruangan", key: "kdRuangan" },
    { header: "Nama Ruangan", key: "namaRuangan" },
    { header: "Kd Instalasi", key: "kdInstalasi" },
    { header: "Nama Instalasi", key: "namaInstalasi" },
    { header: "Umur", key: "umur" },
    { header: "Diagnosa", key: "diagnosa" }
];

const formatApiDate = (value) => {
    if (!value) {
        return "";
    }

    const date = value instanceof Date ? value : new Date(value);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const formatDisplayDate = (value) => {
    if (!value) {
        return "-";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const normalizeRows = (payload) => {
    const rows = Array.isArray(payload)
        ? payload
        : payload?.data || payload?.result || payload?.items || [];

    return rows.map((item, index) => ({
        rowKey: `${getValue(item, "noPendaftaran") || "row"}-${index}`,
        ...item
    }));
};

const getValue = (item, key) => {
    const aliases = {
        noPendaftaran: ["noPendaftaran", "NoPendaftaran", "No_Pendaftaran", "no_pendaftaran"],
        tglPendaftaran: ["tglPendaftaran", "TglPendaftaran", "Tgl_Pendaftaran", "tgl_pendaftaran"],
        TglmasukrawatInap: ["TglmasukrawatInap", "TglMasukRawatInap", "Tgl_Masuk_Rawat_Inap", "tgl_masuk_rawat_inap"], 
        noCM: ["noCM", "NoCM", "No_CM", "no_cm", "noCm"],
        namaLengkap: ["namaLengkap", "NamaLengkap", "Nama_Lengkap", "nama_lengkap", "nama"],
        jenisKelamin: ["jenisKelamin", "JenisKelamin", "Jenis_Kelamin", "jenis_kelamin", "jk"], 
        umur: ["umur", "Umur"],
        jenisPasien: ["jenisPasien", "JenisPasien", "Jenis_Pasien", "jenis_pasien"],
        kecamatan: ["kecamatan", "Kecamatan"],
        statusPasienRS: ["statusPasienRS", "StatusPasienRS", "Status_Pasien_RS", "status_pasien_rs"],
        statusPasienRuangan: ["statusPasienRuangan", "StatusPasienRuangan", "Status_Pasien_Ruangan", "status_pasien_ruangan"],
        caraMasuk: ["caraMasuk", "CaraMasuk", "Cara_Masuk", "cara_masuk"], 
        statusKeluar: ["statusKeluar", "StatusKeluar", "Status_Keluar", "status_keluar"],
        statusPulang: ["statusPulang", "StatusPulang", "Status_Pulang", "status_pulang"],
        kondisiPulang: ["kondisiPulang", "KondisiPulang", "Kondisi_Pulang", "kondisi_pulang"],
        TglStopRawat: ["tglStopRawat", "TglStopRawat", "Tgl_Stop_Rawat", "tgl_stop_rawat"],
        tglKeluar: ["tglKeluar", "TglKeluar", "Tgl_Keluar", "tgl_keluar"],
        noKamarNoBed: ["noKamarNoBed", "NoKamarNoBed", "No_Kamar_No_Bed", "no_kamar_no_bed"],
        kelasPelayanan: ["kelasPelayanan", "KelasPelayanan", "Kelas_Pelayanan", "kelas_pelayanan"],
        namaSubInstalasi: ["namaSubInstalasi", "NamaSubInstalasi", "Nama_SubInstalasi", "Nama_Sub_Instalasi", "nama_sub_instalasi"], 
        namaRuangan: ["namaRuangan", "NamaRuangan", "Nama_Ruangan", "nama_ruangan"], 
        namaInstalasi: ["namaInstalasi", "NamaInstalasi", "Nama_Instalasi", "nama_instalasi"],
        diagnosa: ["diagnosa", "Diagnosa"],
        noPakai: ["noPakai", "NoPakai"]
    };

    const keys = aliases[key] || [key];
    const match = keys.find((alias) => item?.[alias] !== undefined && item?.[alias] !== null && item?.[alias] !== "");

    return match ? item[match] : "-";
};

const loadData = async () => {
    error.value = "";

    const apiStartDate = formatApiDate(startDate.value);
    const apiEndDate = formatApiDate(endDate.value); 
 

    if (!kdInstalasi.value) {
        error.value = "Instalasi wajib dipilih.";
        return;
    }

    if (!apiStartDate || !apiEndDate) {
        error.value = "Tanggal awal dan tanggal akhir wajib diisi.";
        return;
    }

    if (new Date(apiStartDate) > new Date(apiEndDate)) {
        error.value = "Tanggal awal tidak boleh lebih besar dari tanggal akhir.";
        return;
    }

    loading.value = true;

    try {
        const response = await getBukuRegisterAll(apiStartDate, apiEndDate, kdInstalasi.value);
        reports.value = normalizeRows(response);
    } catch (err) {
        error.value = err?.response?.data?.Message || err?.Message || "Gagal menarik data buku register all.";
        reports.value = [];
    } finally {
        loading.value = false;
    }
};

const escapeHtml = (value) => {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
};

const getExportValue = (item, column, index) => {
    if (!column.key) {
        return index + 1;
    }

    const value = getValue(item, column.key);

    if (column.type === "date") {
        return value;
    }

    return value;
};

const exportExcel = () => {
    const selectedInstalasiLabel = instalasiList.find(i => i.value === kdInstalasi.value)?.label || kdInstalasi.value;
    const title = "Laporan Buku Register All";
    const period = `Periode ${formatApiDate(startDate.value)} s/d ${formatApiDate(endDate.value)}`;
    const fileName = `laporan-buku-register-all-${kdInstalasi.value}-${formatApiDate(startDate.value)}-${formatApiDate(endDate.value)}.xls`;

    const headerRows = `
        <tr>
            <th colspan="${reportColumns.length}" class="title">${escapeHtml(title)}</th>
        </tr>
        <tr>
            <th colspan="${reportColumns.length}" class="period">${escapeHtml(period)}</th>
        </tr>
        <tr>
            ${reportColumns.map((column) => `<th class="column-header">${escapeHtml(column.header)}</th>`).join("")}
        </tr>
    `;

    const bodyRows = reports.value.map((item, rowIndex) => {
        const cells = reportColumns.map((column) => {
            const value = getExportValue(item, column, rowIndex);
            return `<td class="text-cell">${escapeHtml(value)}</td>`;
        });

        return `<tr>${cells.join("")}</tr>`;
    }).join("");

    const worksheet = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
            <head>
                <meta charset="UTF-8" />
                <style>
                    table { border-collapse: collapse; font-family: Arial, sans-serif; font-size: 11pt; }
                    th, td { border: 1px solid #9ca3af; padding: 6px 8px; vertical-align: top; }
                    .title { background: #17b13a; color: #ffffff; font-size: 16pt; font-weight: 700; text-align: center; }
                    .period { background: #eaf9ee; color: #14532d; font-weight: 700; text-align: center; }
                    .column-header { background: #f1f5f9; color: #1f2937; font-weight: 700; text-align: center; white-space: nowrap; }
                    .text-cell { mso-number-format: "\\@"; white-space: normal; }
                </style>
            </head>
            <body>
                <table>
                    <thead>${headerRows}</thead>
                    <tbody>${bodyRows}</tbody>
                </table>
            </body>
        </html>
    `;

    const blob = new Blob([worksheet], {
        type: "application/vnd.ms-excel;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;
    link.click();

    URL.revokeObjectURL(url);
};

 
</script>

<style scoped>
.report-page {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.filter-card,
.table-card {
    border: 1px solid #e2e8f0;
    border-radius: 18px;
    box-shadow: 0 8px 25px rgba(15, 23, 42, .05);
}

.filter-card :deep(.p-card-body),
.table-card :deep(.p-card-body) {
    padding: 0;
}

.filter-card :deep(.p-card-content) {
    padding: 24px;
}

.table-card :deep(.p-card-content) {
    padding: 0;
}

.filter-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 22px;
}

.eyebrow {
    display: block;
    margin-bottom: 8px;
    color: #149933;
    font-size: 13px;
    font-weight: 800;
}

.filter-header h1 {
    margin: 0;
    color: #1f2937;
    font-size: 26px;
    line-height: 1.2;
}

.filter-header p {
    margin-top: 8px;
    color: #64748b;
}

 

.field label {
    display: block;
    margin-bottom: 9px;
    color: #334155;
    font-size: 14px;
    font-weight: 700;
}

 .filter-grid {
    display: grid;
    /* Dibagi menjadi 3 kolom berukuran sama rata (1fr) untuk input, + 1 kolom (auto) untuk tombol */
    grid-template-columns: repeat(3, 1fr) auto;
    align-items: end;
    gap: 14px;
}

/* Pastikan elemen tombol di dalam filter-actions tidak memakan space berlebih ke bawah */
.filter-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 0; /* Ubah dari 20px ke 0 agar sejajar presisi dengan input */
    flex-wrap: wrap;
}

:deep(.p-datepicker-input),
:deep(.p-inputtext) {
    min-height: 44px;
    border-radius: 14px;
}

:deep(.p-inputtext:focus) {
    border-color: #17b13a;
    box-shadow: 0 0 0 4px rgba(23, 177, 58, .14);
}

:deep(.report-table .p-datatable-thead > tr > th) {
    background: #f8fafc;
    color: #334155;
    font-size: 13px;
    white-space: nowrap;
}

:deep(.report-table .p-datatable-tbody > tr > td) {
    color: #334155;
    vertical-align: top;
}

.empty-state {
    min-height: 240px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 8px;
    color: #64748b;
}

.empty-state i {
    color: #17b13a;
    font-size: 32px;
}

.empty-state strong {
    color: #1f2937;
}

@media (max-width: 992px) {
    .filter-grid {
        grid-template-columns: 1fr 1fr;
    }

    .filter-actions {
        grid-column: 1 / -1;
    }
}

@media (max-width: 640px) {
    .filter-header,
    .filter-actions {
        align-items: stretch;
        flex-direction: column;
    }

    .filter-grid {
        grid-template-columns: 1fr;
    }

    .filter-actions :deep(.p-button) {
        width: 100%;
    }
}
</style>
