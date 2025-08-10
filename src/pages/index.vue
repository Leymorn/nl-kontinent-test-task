<template>
    <div class="main-page">
        <h1 class="main-page__title">Категории товаров</h1>
        <div class="main-page__categories-grid">
            <template
                v-for="category of categoryModel.homePageCategories.value"
                :key="category.id">
                <CategoryCard
                    :categoryName="category.name"
                    :categoryImage="category.image"
                    :categoryLink="`/category/${category.slug}`"
                    :categoryColor="category.text_color"></CategoryCard>
            </template>
        </div>
    </div>
</template>
<script setup>
import { onMounted } from 'vue';
import { useCategoryModel } from '@/entities/category/model/useCategoryModel';
import CategoryCard from '@/entities/category/ui/CategoryCard.vue';
import { useCityModel } from '../entities/city/model/useCityModel';

const categoryModel = useCategoryModel();
const cityModel = useCityModel();

onMounted(async () => {
    await categoryModel.fetchCategoriesByCityId(
        cityModel.selectedCity.value.id
    );
});
</script>
<style>
.main-page {
    max-width: var(--max-width);
    margin-inline: auto;
    padding: 25px;
}

.main-page__title {
    padding-top: 10px;
    padding-bottom: 20px;
    margin: 0;
}

.main-page__categories-grid {
    display: grid;
    gap: 22px;
    grid-template-columns: repeat(auto-fit, 271px);
}
</style>
