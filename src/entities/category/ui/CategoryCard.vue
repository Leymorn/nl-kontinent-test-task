<template>
    <div class="category-card" @click="router.push(categoryLink)">
        <span class="category-card__title">{{ categoryName }} </span>
        <img class="category-card__image" :src="categoryImage" alt="" />
    </div>
</template>
<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

defineProps({
    categoryName: String,
    categoryLink: String,
    categoryImage: String,
    categoryColor: String,
});
</script>
<style scoped>
.category-card {
    padding: 20px;
    height: 157px;
    width: 271px;
    font-weight: 600;
    font-size: 24px;
    line-height: 28px;
    letter-spacing: 0px;
    color: white;
    position: relative;
    cursor: pointer;
    border-radius: 5px;
}

.category-card__title {
    z-index: 1;
    position: relative;
    color: v-bind(categoryColor);
}

.category-card__image {
    position: absolute;
    right: 0;
    top: 0;
    width: 100%;
    height: 100%;
    border-radius: 5px;
}
</style>
