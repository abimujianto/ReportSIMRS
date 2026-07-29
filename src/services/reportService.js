import api from "./api";

export const getMalariaReport = async (startDate, endDate) => {

    const response = await api.get("/report/malaria", {

        params: {
            StartDate: startDate,
            EndDate: endDate
        }

    });

    return response.data;
};

export const getBukuRegisterAll = async (startDate, endDate, kdInstalasi) => {

    const response = await api.get("/report/bukuRegisterAll", {

        params: {
            StartDate: startDate,
            EndDate: endDate,
            KdInstalasi: kdInstalasi
        }

    });

    return response.data;
};


export const getIrna = async (startDate, endDate) => {

    const response = await api.get("/report/rawatInap", {

        params: {
            StartDate: startDate,
            EndDate: endDate
        }

    });

    return response.data;
};

export const getPatologiKlinik = async (month, year) => {

    const response = await api.get("/report/jumlahTindakanLabPatologi", {

        params: {
            Tahun: year,
            Bulan: month
        }

    });

    return response.data;
};


export const getRadiologi = async (month, year) => {

    const response = await api.get("/report/jumlahHasilKegiatanRadiologi", {

        params: {
            Tahun: year,
            Bulan: month
        }

    });

    return response.data;
};




export const getTindakanPelayanan = async (month, year) => {

    const response = await api.get("/report/jumlahTindakan", {

        params: {
            Tahun: year,
            Bulan: month
        }

    });

    return response.data;
};
