import { fetchAllCitiesByTermAsync,  fetchCityByIdAsync} from "../api"
import { ref } from "vue"

export const useCityModel = () => {
    const citiesByTerm = ref([]);
    const showCitySelect = ref(false);
    const selectedCity = ref({id: 1});

    const fetchAllCitiesByTerm =  async (term) => {
        try {
            const response =  await fetchAllCitiesByTermAsync(term);
    
            citiesByTerm.value = response?.data.data;
        } catch (e) {
            console.error(e)
        }
   
    }

    const getSavedCity = () => {
        const savedCity = localStorage.getItem('savedCity')
        if(savedCity) {
            return JSON.parse(savedCity)
        }
    }

    const getSelectedCityById = async(id) => {
        try {
            const savedCity = getSavedCity()
            if(savedCity) {
                selectedCity.value = savedCity
            } else {
                const response = await fetchCityByIdAsync(id);
                selectedCity.value = response.data.data
            }
        
        } catch(e) {
            console.error(e)
        }
    }

    return {
        citiesByTerm, selectedCity, showCitySelect, fetchAllCitiesByTerm, getSelectedCityById, getSavedCity
    }
}