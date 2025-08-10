<template>
    <button
        class="n-button"
        :class="`variant-${variant}`"
        @click="handleOnClick()">
        <svg-icon
            :style="`color: ${iconColor};`"
            type="mdi"
            :size="iconSize"
            :path="icon"></svg-icon>
        <span>
            {{ text }}
        </span>
    </button>
</template>
<script setup>
import SvgIcon from '@jamescoyle/vue-icon';

const props = defineProps({
    variant: String,
    text: String,
    icon: String,
    iconColor: String,
    iconSize: String,
    padding: String,
    gap: String,
    padding: String,
});

const emit = defineEmits(['on-click']);

const handleOnClick = () => {
    if (props.variant != 'disabled') {
        emit('on-click');
    }
};
</script>
<style scoped>
.n-button {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border: none;
    cursor: pointer;
    padding: v-bind(padding);
    font-size: 16px;
    font-weight: 600;
    position: relative;
}

.n-button.variant-default {
    background: linear-gradient(270deg, #ffa800 0%, #ff6f00 100%);
    background: linear-gradient(270deg, #ffa800 0%, #ff6f00 60.2%);
    border-radius: 999px;
    box-shadow: 0px 8px 10px rgba(255, 111, 0, 0.3);
}

.n-button.variant-black {
    background: black;
    color: white;
}
.n-button.variant-disabled {
    border: 2px solid #9797974d;
    background: white;
    cursor: default;
    color: #acacac;
    border-radius: 999px;
    letter-spacing: 1.75px;
}

.n-button.variant-white {
    background: white;
}
</style>
