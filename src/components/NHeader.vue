<template>
    <header class="n-header">
        <div>
            <NButton
                :text="cityModel.selectedCity.value.label"
                :icon="mdiMapMarker"
                @on-click="cityModel.showCitySelect.value = true"></NButton>
            <CitySelect
                :show="cityModel.showCitySelect.value"
                :citiesList="cityModel.citiesByTerm.value"
                :selectedCity="cityModel.selectedCity.value"
                @close="cityModel.showCitySelect.value = false"
                @update:input="(term) => fetchCitiesByTermOnInput(term)"
                @select:city="(city) => (cityModel.selectedCity.value = city)"
                @update:saved-city="updateCityStore"></CitySelect>
        </div>
    </header>
</template>
<script setup>
import { mdiMapMarker } from '@mdi/js';
import NButton from './NButton.vue';
import CitySelect from '@/entities/city/ui/CitySelect.vue';
import { useCityModel } from '@/entities/city/model/useCityModel';
import { debounce } from '../shared/utils';
import { onMounted } from 'vue';

const cityModel = useCityModel();

onMounted(async () => {
    await cityModel.getSelectedCityById(cityModel.selectedCity.value.id);
});

const debouncedFetchCitiesByTerm = debounce(async (term) => {
    await cityModel.fetchAllCitiesByTerm(term);
}, 300);

function fetchCitiesByTermOnInput(v) {
    if (v.length > 2) {
        debouncedFetchCitiesByTerm(v);
    }
}

function updateCityStore() {
    localStorage.setItem(
        'savedCity',
        JSON.stringify(cityModel.selectedCity.value)
    );
    cityModel.showCitySelect.value = false;
}

defineExpose({
    selectedCityId: cityModel.selectedCity.value.id, // или можно напрямую экспортировать selectedCity
});
</script>
<style scoped>
.n-header {
    background-color: white;
    display: flex;
    padding: 25px;
}

.n-header > div {
    max-width: var(--max-width);
    width: var(--max-width);
    margin-inline: auto;
}
</style>
