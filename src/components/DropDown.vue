<template>
    <div class="drop-down">
        <div class="drop-down__input">
            <input
                type="text"
                v-model="textInput"
                placeholder="Например, Санкт-Петербург"
                @input="(v) => $emit('update:input', v.target.value)" />
            <n-button
                v-show="Boolean(textInput.length)"
                @on-click="textInput = ''"
                padding="4px"
                :icon="mdiClose"
                iconColor="#979797"
                iconSize="20px"
                variant="white"></n-button>
        </div>
        <div class="drop-down__separator" v-show="showItemsList"></div>
        <ul class="drop-down__list" v-show="showItemsList">
            <li
                class="drop-down__list__item"
                v-for="item in props.list"
                @click="selectItem(item)"
                :key="item.id">
                {{ item[props.objectField] }}
            </li>
        </ul>
    </div>
</template>

<script setup>
import { mdiClose } from '@mdi/js';
import { computed, ref } from 'vue';
import NButton from './NButton.vue';

const props = defineProps({
    selectedItem: String,
    list: Array,
    objectField: String,
});

const emit = defineEmits(['update:text', 'select-item']);

const textInput = ref('');
const showItemsList = computed(
    () => textInput.value.length > 0 && props.list.length > 0
);

const selectItem = (item) => {
    textInput.value = item[props.objectField];
    emit('select-item', item);
};
</script>

<style>
.drop-down {
    position: relative;
    display: flex;
    flex-direction: column;
    color: black;
    width: 100%;
    border: 1px solid #9797974d;
    border-radius: 5px;
}

.drop-down__input {
    display: flex;
    padding: 10px;
}

.drop-down__separator {
    position: absolute;
    top: 40px;
    left: 10px;
    content: '';
    width: calc(100% - 20px);
    border-bottom: 1px solid #9797974d;
}

.drop-down__input input {
    background-color: transparent;
    width: 100%;
    color: #979797;
    border: 0;
    font-size: 18px;
}

.drop-down__input input:focus-visible {
    border: 0;
    outline: 0;
}

.drop-down__list {
    display: flex;
    flex-direction: column;
    gap: 7px;
    max-height: 200px;
    overflow-y: scroll;
    background-color: white;
    padding: 12px;
    scrollbar-color: #9797974d white;
    scrollbar-width: thin;
    border-radius: 5px;
    cursor: pointer;
    margin: 0;
}

.drop-down__list__item {
    color: #979797;
}

.drop-down__list__item:hover {
    color: black;
}
</style>
