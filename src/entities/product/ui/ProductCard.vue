<template>
    <div class="product-card">
        <img class="product-card__image" :src="props.productImage" alt="" />
        <span class="product-card__category">{{ props.productCategory }}</span>
        <span class="product-card__name"> {{ props.productName }}</span>
        <span class="product-card__main-category">
            {{ props.productMainCategory }}
        </span>
        <span class="product-card__price">{{ props.productPrice }} ₽</span>
        <n-button
            :variant="props.isProductAvaliable ? 'default' : 'disabled'"
            :text="props.isProductAvaliable ? 'В корзину' : 'Нет в наличии'"
            icon-size="0"
            padding="10px"></n-button>
    </div>
</template>
<script setup>
import NButton from '@/components/NButton.vue';

const props = defineProps({
    productName: String,
    productImage: String,
    productPrice: String,
    productManufacturer: String,
    productCategory: String,
    isProductAvaliable: String,
    productMainCategory: String,
});
</script>
<style scoped>
.product-card {
    display: flex;
    flex-direction: column;
    padding: 23px 32px;
    width: 276px;
    height: 494px;
    cursor: default;
    border-bottom-right-radius: 5px;
    border-bottom-left-radius: 5px;
    background-color: white;
    color: black;
    text-align: center;
    justify-content: space-between;
}

.product-card__image {
    width: 100%;
}

.product-card__category {
    font-weight: 400;
    font-size: 14px;
    color: #979797;
    margin-bottom: 4px;
}

.product-card__name {
    font-weight: 600;
    font-size: 20px;
    line-height: 24px;
    margin-bottom: 8px;
}

.product-card__main-category {
    font-weight: 400;
    font-size: 16px;
    margin-bottom: 14px;
}

.product-card__price {
    font-weight: 600;
    font-size: 26px;
    line-height: 24px;
    margin-bottom: 16px;
}
</style>
