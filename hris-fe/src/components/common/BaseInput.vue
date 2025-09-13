<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

const props = defineProps<{
    label?: string;
    placeholder?: string;
    modelValue: string;
    type: string;
}>();

const emit = defineEmits<{
    (e: "update:modelValue", value: string): void;
}>();
</script>
<template>
    <div class="w-full max-w-sm">
        <label> {{ props.label }}</label>
        <input type="props.type" class="appearance-none bg-transparent border-0 w-full p-1 border-b-2 focus:outline-0"
            :placeholder="props.placeholder" :value="props.modelValue"
            @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)" />
    </div>
</template>