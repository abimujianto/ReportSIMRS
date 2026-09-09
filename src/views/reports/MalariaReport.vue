<template>
    <div class="report-page">
        <Card class="filter-card">
            <template #content>
                <div class="filter-header">
                    <div>
                        <span class="eyebrow">Tarik Data</span>
                        <h1>Data Malaria</h1>
                        <p>Ambil data laporan malaria dari API berdasarkan rentang tanggal.</p>
                    </div>

                    <Tag
                        :value="`${reports.length} data`"
                        severity="success"
                        rounded />
                </div>

                <div class="filter-grid">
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

                    <Column field="noRM" header="No. RM" sortable style="min-width: 130px">
                        <template #body="{ data }">{{ getValue(data, "noRM") }}</template>
                    </Column>

                    <Column field="noIdentitas" header="No. Identitas" sortable style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "noIdentitas") }}</template>
                    </Column>

                    <Column field="namaPasien" header="Nama Pasien" sortable style="min-width: 220px">
                        <template #body="{ data }">
                            <strong>{{ getValue(data, "namaPasien") }}</strong>
                        </template>
                    </Column>

                    <Column field="jk" header="JK" style="min-width: 80px">
                        <template #body="{ data }">{{ getValue(data, "jk") }}</template>
                    </Column>

                    <Column field="tglLahir" header="Tgl. Lahir" style="min-width: 140px">
                        <template #body="{ data }">{{ getValue(data, "tglLahir") }}</template>
                    </Column>

                    <Column field="umur" header="Umur" style="min-width: 110px">
                        <template #body="{ data }">{{ getValue(data, "umur") }}</template>
                    </Column>

                    <Column field="telepon" header="Telepon" style="min-width: 150px">
                        <template #body="{ data }">{{ getValue(data, "telepon") }}</template>
                    </Column>

                    <Column field="alamat" header="Alamat" style="min-width: 260px">
                        <template #body="{ data }">{{ getValue(data, "alamat") }}</template>
                    </Column>

                    <Column field="ruangan" header="Ruangan" sortable style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "ruangan") }}</template>
                    </Column>

                    <Column field="instalasiAsal" header="Instalasi Asal" style="min-width: 180px">
                        <template #body="{ data }">{{ getValue(data, "instalasiAsal") }}</template>
                    </Column>

                    <Column field="tglMasukAsal" header="Tgl. Masuk Asal" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "tglMasukAsal") }}</template>
                    </Column>

                    <Column field="tglMasukIrna" header="Tgl. Masuk IRNA" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "tglMasukIrna") }}</template>
                    </Column>

                    <Column field="jenis" header="Jenis Diagnosa" style="min-width: 170px">
                        <template #body="{ data }">{{ getValue(data, "jenis") }}</template>
                    </Column>

                    <Column field="icD10" header="ICD-10" style="min-width: 120px">
                        <template #body="{ data }">{{ getValue(data, "icD10") }}</template>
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
import { onMounted, ref } from "vue";
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import DatePicker from "primevue/datepicker";
import Message from "primevue/message";
import Tag from "primevue/tag";
import { getMalariaReport } from "@/services/reportService";

const reports = ref([]);
const loading = ref(false);
const error = ref("");

const today = new Date();
const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

const startDate = ref(firstDayOfMonth);
const endDate = ref(today);

const reportColumns = [
    { header: "No" },
    { header: "No. RM", key: "noRM" },
    { header: "No. Identitas", key: "noIdentitas" },
    { header: "Nama Pasien", key: "namaPasien" },
    { header: "JK", key: "jk" },
    { header: "Tgl. Lahir", key: "tglLahir", type: "date" },
    { header: "Umur", key: "umur" },
    { header: "Telepon", key: "telepon" },
    { header: "Alamat", key: "alamat" },
    { header: "Ruangan", key: "ruangan" },
    { header: "Instalasi Asal", key: "instalasiAsal" },
    { header: "Tgl. Masuk Asal", key: "tglMasukAsal", type: "date" },
    { header: "Tgl. Masuk IRNA", key: "tglMasukIrna", type: "date" },
    { header: "Jenis Diagnosa", key: "jenis" },
    { header: "ICD-10", key: "icD10" },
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

    // Jika format tanggal tidak valid, kembalikan nilai aslinya
    if (Number.isNaN(date.getTime())) {
        return value;
    }

    // Fungsi bantuan untuk menambahkan angka 0 di depan (contoh: 5 jadi "05")
    const pad = (num, size = 2) => String(num).padStart(size, '0');

    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1); // Bulan dimulai dari 0, jadi ditambah 1
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    const milliseconds = pad(date.getMilliseconds(), 3); // Milidetik butuh 3 digit

    // Gabungkan dengan format YYYY-MM-DD HH:mm:ss.SSS
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
};

const normalizeRows = (payload) => {
    const rows = Array.isArray(payload)
        ? payload
        : payload?.data || payload?.result || payload?.items || [];

    return rows.map((item, index) => ({
        rowKey: `${getValue(item, "noRM") || "row"}-${index}`,
        ...item
    }));
};

const getValue = (item, key) => {
    const aliases = {
        noRM: ["noRM", "noRm", "NoRM", "NoRm", "norm"],
        noIdentitas: ["noIdentitas", "NoIdentitas", "noKtp", "NoKtp", "nik", "NIK"],
        namaPasien: ["namaPasien", "NamaPasien", "nama", "Nama"],
        jk: ["jk", "JK", "jenisKelamin", "JenisKelamin"],
        tglLahir: ["tglLahir", "TglLahir", "tanggalLahir", "TanggalLahir"],
        umur: ["umur", "Umur"],
        telepon: ["telepon", "Telepon", "noTelp", "NoTelp"],
        alamat: ["alamat", "Alamat"],
        ruangan: ["ruangan", "Ruangan"],
        instalasiAsal: ["instalasiAsal", "InstalasiAsal"],
        tglMasukAsal: ["tglMasukAsal", "TglMasukAsal"],
        tglMasukIrna: ["tglMasukIrna", "TglMasukIrna", "tglMasukIRNA", "TglMasukIRNA"],
        jenis: ["jenis", "Jenis", "jenisDiagnosa", "JenisDiagnosa"],
        icD10: ["icD10", "ICD10", "icd10", "Icd10"],
        diagnosa: ["diagnosa", "Diagnosa"]
    };

    const keys = aliases[key] || [key];
    const match = keys.find((alias) => item?.[alias] !== undefined && item?.[alias] !== null && item?.[alias] !== "");

    return match ? item[match] : "-";
};

const loadData = async () => {
    error.value = "";

    const apiStartDate = formatApiDate(startDate.value);
    const apiEndDate = formatApiDate(endDate.value);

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
        const response = await getMalariaReport(apiStartDate, apiEndDate);
        reports.value = normalizeRows(response);
    } catch (err) {
        error.value = err?.response?.data?.Message || err?.Message || "Gagal menarik data malaria.";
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
        return formatDisplayDate(value);
    }

    return value;
};

const exportExcel = () => {
    const title = "Laporan Data Malaria";
    const period = `Periode ${formatApiDate(startDate.value)} s/d ${formatApiDate(endDate.value)}`;
    const fileName = `laporan-malaria-${formatApiDate(startDate.value)}-${formatApiDate(endDate.value)}.xls`;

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

.filter-grid {
    display: grid;
    grid-template-columns: minmax(180px, 240px) minmax(180px, 240px) auto;
    align-items: end;
    gap: 14px;
}

.field label {
    display: block;
    margin-bottom: 9px;
    color: #334155;
    font-size: 14px;
    font-weight: 700;
}

.filter-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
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
