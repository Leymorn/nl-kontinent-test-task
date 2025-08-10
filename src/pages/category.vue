<template>
    <div
        class="category-page"
        v-if="
            categoryModel.categoryDataByCityIdAndSlug?.value?.products?.length
        ">
        <div class="category-page__title">
            <NButton
                :icon="mdiArrowLeftCircle"
                @on-click="
                    router.push({
                        name: 'index',
                    })
                "></NButton>
            <h1>
                {{
                    categoryModel.categoryDataByCityIdAndSlug.value?.tags[0]
                        .name
                }}
            </h1>
        </div>
        <div style="display: flex; width: 100%; gap: 35px">
            <ul class="category-page__subcategories-list">
                <li
                    class="category-page__subcategories-list__item"
                    :class="{
                        selected: !Boolean(props.subcategorySlug.length),
                    }"
                    @click="selectChildSlug('')">
                    Все товары
                </li>
                <li
                    class="category-page__subcategories-list__item"
                    v-for="tag in categoryModel.categoryDataByCityIdAndSlug.value?.tags?.slice(
                        1
                    )"
                    :class="{
                        selected: props.subcategorySlug === tag.slug,
                    }"
                    @click="selectChildSlug(tag.slug)">
                    {{ tag.name }}
                </li>
            </ul>
            <div class="category-page__products-grid">
                <ProductCard
                    v-for="product in filteredProductsList"
                    :productName="product.present_name"
                    :productImage="product.image"
                    :productPrice="product.price"
                    :productManufacturer="''"
                    :productCategory="product.category.name"
                    :isProductAvaliable="product.allowed && product.available"
                    :productMainCategory="
                        productMainCategoryName(product)
                    "></ProductCard>
            </div>
        </div>
    </div>
</template>
<script setup>
import { onMounted, computed } from 'vue';
import { useCityModel } from '../entities/city/model/useCityModel';
import { useCategoryModel } from '../entities/category/model/useCategoryModel';
import { useRouter } from 'vue-router';
import ProductCard from '../entities/product/ui/ProductCard.vue';
import NButton from '../components/NButton.vue';
import { mdiArrowLeftCircle } from '@mdi/js';

const props = defineProps({
    categorySlug: String,
    subcategorySlug: String,
});

const cityModel = useCityModel();
const categoryModel = useCategoryModel();
const router = useRouter();

onMounted(async () => {
    const savedCity = cityModel.getSavedCity();
    const cityId = savedCity?.id ?? 1;

    await categoryModel.fetchCategoriesByCityIdAndSlug(
        cityId,
        props.categorySlug
    );
});

function selectChildSlug(slug) {
    router.push({
        name: 'category',
        params: {
            categorySlug: props.categorySlug,
            subcategorySlug: slug,
        },
    });
}

const filteredProductsList = computed(() => {
    if (props.subcategorySlug) {
        return categoryModel.categoryDataByCityIdAndSlug?.value?.products.filter(
            (product) =>
                product.tags.find((tag) => tag.slug === props.subcategorySlug)
        );
    } else {
        return categoryModel.categoryDataByCityIdAndSlug?.value?.products;
    }
});

const productMainCategoryName = (product) => {
    if (props.subcategorySlug) {
        return product.tags?.find((tag) => tag.slug === props.subcategorySlug)
            ?.name;
    } else {
        return categoryModel.categoryDataByCityIdAndSlug.value?.tags[0]?.name;
    }
};
</script>
<style scoped>
.category-page {
    display: flex;
    flex-direction: column;
    padding-inline: 25px;
}

.category-page__title {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-top: 35px;
    padding-bottom: 20px;
}

.category-page__title h1 {
    margin: 0;
}

.category-page__subcategories-list {
    padding: 0;
    margin: 0;
    color: black;
}

.category-page__subcategories-list__item {
    list-style-type: none;
    padding: 8px 12px;
    cursor: pointer;
}

.category-page__subcategories-list__item.selected {
    background-color: #e9eef3;
}

.category-page__subcategories-list__item:hover {
    background-color: #e9eef3;
}

.category-page__products-grid {
    display: grid;
    flex-grow: 1;
    gap: 24px;
    grid-template-columns: repeat(auto-fit, 276px);
}
</style>
