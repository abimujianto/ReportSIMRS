<template>
    <div class="report-page">
        <Card class="filter-card">
            <template #content>
                <div class="filter-header">
                    <div>
                        <span class="eyebrow">Tarik Data</span>
                        <h1>Patologi Klinik</h1>
                        <p>Ambil data Patologi Klinik dari API berdasarkan bulan tahun.</p>
                    </div>

                    <Tag
                        :value="`${reports.length} data`"
                        severity="success"
                        rounded />
                </div>

                <div class="filter-grid"> 
                    <!-- Filter Bulan -->
                    <div class="field">
                        <label for="select-month">Bulan</label>
                        <Dropdown
                            id="select-month"
                            v-model="selectedMonth"
                            :options="monthOptions"
                            optionLabel="label"
                            optionValue="value"
                            placeholder="Pilih Bulan"
                            fluid />
                    </div>

                    <!-- Filter Tahun -->
                    <div class="field">
                        <label for="select-year">Tahun</label>
                        <Dropdown
                            id="select-year"
                            v-model="selectedYear"
                            :options="yearOptions"
                            optionLabel="label"
                            optionValue="value"
                            placeholder="Pilih Tahun"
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

                    <Column field="namaPelayanan" header="Nama Pelayanan" sortable style="min-width: 200px">
                        <template #body="{ data }">{{ getValue(data, "NamaPelayanan") }}</template>
                    </Column>
                    <Column field="kecil" header="Kecil" sortable style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "Kecil") }}</template>
                    </Column>
                    <Column field="sedang" header="Sedang" sortable style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "Sedang") }}</template>
                    </Column>
                    <Column field="besar" header="Besar" sortable style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "Besar") }}</template>
                    </Column>
                    <Column field="canggih" header="Canggih" sortable style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "Canggih") }}</template>
                    </Column>
                    <Column field="khusus" header="Khusus" sortable style="min-width: 160px">
                        <template #body="{ data }">{{ getValue(data, "Khusus") }}</template>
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
import Dropdown from "primevue/dropdown";
import Message from "primevue/message";
import Tag from "primevue/tag";
import { getPatologiKlinik } from "@/services/reportService";

// State
const reports = ref([]);
const loading = ref(false);
const error = ref("");

// State Pilihan Bulan & Tahun
const today = new Date();
const selectedMonth = ref(today.getMonth() + 1); // Diset 1 - 12 (ubah ke today.getMonth() jika API minta 0 - 11)
const selectedYear = ref(today.getFullYear());

// List Bulan (Value 1 - 12 agar sesuai standar API angka bulan)
const monthOptions = [
    { label: "Januari", value: 1 },
    { label: "Februari", value: 2 },
    { label: "Maret", value: 3 },
    { label: "April", value: 4 },
    { label: "Mei", value: 5 },
    { label: "Juni", value: 6 },
    { label: "Juli", value: 7 },
    { label: "Agustus", value: 8 },
    { label: "September", value: 9 },
    { label: "Oktober", value: 10 },
    { label: "November", value: 11 },
    { label: "Desember", value: 12 }
];

// List Tahun (6 tahun ke belakang sampai tahun ini)
const currentYear = today.getFullYear();
const yearOptions = Array.from({ length: 6 }, (_, i) => {
    const year = currentYear - i;
    return { label: String(year), value: year };
});

const reportColumns = [
    { header: "No" },
    { header: "Nama Pelayanan", key: "NamaPelayanan" }, 
    { header: "Kecil", key: "Kecil" }, 
    { header: "Sedang", key: "Sedang" }, 
    { header: "Besar", key: "Besar" }, 
    { header: "Canggih", key: "Canggih" }, 
    { header: "Khusus", key: "Khusus" }
];

const normalizeRows = (payload) => {
    const rows = Array.isArray(payload)
        ? payload
        : payload?.data || payload?.result || payload?.items || [];

    return rows.map((item, index) => ({
        rowKey: `${getValue(item, "NoPendaftaran") !== "-" ? getValue(item, "NoPendaftaran") : "row"}-${index}`,
        ...item
    }));
};

const getValue = (item, key) => {
    if (!item || key === undefined || key === null) return "-";
    const val = item[key];
    return val !== undefined && val !== null && val !== "" ? val : "-";
};

const loadData = async () => {
    error.value = "";

    if (selectedMonth.value === null || selectedMonth.value === undefined) {
        error.value = "Bulan wajib dipilih.";
        return;
    }

    if (!selectedYear.value) {
        error.value = "Tahun wajib dipilih.";
        return;
    }

    loading.value = true;

    try {
        // Kirim parameter Bulan & Tahun langsung ke API
        const response = await getPatologiKlinik(selectedMonth.value, selectedYear.value);
        reports.value = normalizeRows(response);
    } catch (err) {
        error.value = err?.response?.data?.Message || err?.Message || "Gagal menarik data patologi klinik.";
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
    if (!column.key) return index + 1;
    return getValue(item, column.key);
};

const exportExcel = () => { 
    const monthLabel = monthOptions.find(m => m.value === selectedMonth.value)?.label || selectedMonth.value;
    const title = "Laporan Patologi Klinik";
    const period = `Periode ${monthLabel} ${selectedYear.value}`;
    const fileName = `laporan-Patologi-Klinik-${selectedMonth.value}-${selectedYear.value}.xls`;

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
