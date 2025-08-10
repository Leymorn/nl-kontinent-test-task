import { fetchCategoriesByCityIdAsync, fetchCategoriesByCityIdAndSlugAsync} from "../api"
import { ref } from "vue"

export const useCategoryModel = () => {
    const homePageCategories = ref([]);
    const categoryDataByCityIdAndSlug = ref([]);
    
    const fetchCategoriesByCityId =  async (id = 1) => {
        try {
            const response =  await fetchCategoriesByCityIdAsync(id);
            homePageCategories.value = response?.data?.tags;
        } catch (e) {
            console.error(e)
        }
   
    }

    const fetchCategoriesByCityIdAndSlug =  async (id, slug) => {
        try {
            const response =  await fetchCategoriesByCityIdAndSlugAsync(id, slug);
            categoryDataByCityIdAndSlug.value = response.data;
        } catch (e) {
            console.error(e)
        }
   
    }

    return {
        homePageCategories, categoryDataByCityIdAndSlug, fetchCategoriesByCityId, fetchCategoriesByCityIdAndSlug
    }
}