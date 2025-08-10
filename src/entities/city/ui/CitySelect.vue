<template>
    <div class="city-select" v-if="props.show">
        <div class="city-select__content">
            <div class="city-select__content__header">
                <NButton
                    class="city-select__content__close"
                    :icon="mdiClose"
                    iconColor="#979797"
                    iconSize="24px"
                    variant="white"
                    @on-click="emit('close')"></NButton>
                <span>Выбор населенного пункта</span>
            </div>
            <div class="city-select__content__body">
                <DropDown
                    :selectedItem="props.selectedCity"
                    :list="props.citiesList"
                    objectField="label"
                    @update:input="(text) => handleTextInput(text)"
                    @select-item="(city) => selectCity(city)"></DropDown>
                <NButton
                    @on-click="emit('update:saved-city')"
                    :text="useMobileScreen ? '' : 'ПОДТВЕРДИТЬ'"
                    :icon="useMobileScreen ? mdiCheckBold : ''"
                    :iconSize="useMobileScreen ? 24 : '0'"
                    iconSize="0"
                    :padding="useMobileScreen ? '10px' : '14px 24px'"
                    :variant="
                        isConfirmAvaliable ? 'default' : 'disabled'
                    "></NButton>
            </div>
        </div>
    </div>
</template>
<script setup>
import NButton from '@/components/NButton.vue';
import DropDown from '@/components/DropDown.vue';
import { mdiClose, mdiCheckBold } from '@mdi/js';
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';

const props = defineProps({
    show: Boolean,
    selectedCity: String,
    citiesList: Array,
});

const emit = defineEmits([
    'close',
    'update:input',
    'select:city',
    'update:saved-city',
]);

const isConfirmAvaliable = ref(false);
const screenWidth = ref(window.innerWidth);
const useMobileScreen = computed(() => screenWidth.value < 500);

const updateScreenWidth = () => {
    screenWidth.value = window.innerWidth;
};

onMounted(() => {
    window.addEventListener('resize', updateScreenWidth);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', updateScreenWidth);
});

const selectCity = (city) => {
    isConfirmAvaliable.value = true;
    emit('select:city', city);
};

const handleTextInput = (value) => {
    isConfirmAvaliable.value = false;
    emit('update:input', value);
};
</script>
<style scoped>
.city-select {
    position: fixed;
    left: 0;
    top: 0;
    height: 100vh;
    width: 100vw;
    background: rgba(53, 54, 71, 0.5);
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    color: black;
    padding-inline: 25px;
}

.city-select__content {
    position: relative;
    width: 50%;
    min-width: 580px;
    background-color: white;
    border-radius: 5px;
    box-shadow: 0px 2px 10px 0px #97979733;
    padding: 40px 18px 32px 18px;
    max-height: 144px;
}

@media (max-width: 1000px) {
    .city-select__content {
        width: 100%;
        min-width: unset;
    }
}

.city-select__content__header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}

.city-select__content__body {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 14px;
}

.city-select__content__close {
    position: absolute;
    right: 0;
    top: 0;
    padding: 10px;
    border-radius: 5px;
}
</style>
