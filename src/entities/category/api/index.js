import api from "@/services/api";

export const fetchCategoriesByCityIdAsync = async (city_id) => {
    return await api.get("/menutags", {params: {city_id}}) ?? [];
};


export const fetchCategoriesByCityIdAndSlugAsync = async (city_id, slug) => {
    return await api.get(`/menutags/${slug}`, {params: {city_id}}) ?? [];
};

