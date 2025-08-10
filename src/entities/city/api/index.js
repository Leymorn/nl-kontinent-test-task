import api from "@/services/api";

export const fetchCityByIdAsync = async (id) => {
   return  await api.get(`/city`, {params: {id}})?? []
    
};

export const fetchAllCitiesByTermAsync = async (term) => {
    return await api.get('/city', {params: {term: term, country: 'ru'}})
}
