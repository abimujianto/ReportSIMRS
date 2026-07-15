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
