<script setup lang="ts">

import { ref } from 'vue';
import BaseInput from '../../components/common/BaseInput.vue';

const email = ref("");
const password = ref("");

</script>
<template>
    <div class="flex flex-col items-center justify-around border border-indigo-600">
        <BaseInput type="text" v-model="email" placeholder="Email" label="Email" />
        <BaseInput type="password" v-model="password" placeholder="Password" label="Password" />
        <button class="button border border-indigo-700">Click me!</button>
    </div>
</template>