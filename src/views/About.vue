<template>
    <div>
        <h1>This is the about page!</h1>
    </div>
</template>

<script setup>
import { onBeforeRouteLeave } from 'vue-router';

onBeforeRouteLeave((to, from, next) => {
    window.alert('Don\'t forget to like us on Facebook!')
});
</script>

<style lang="scss" scoped></style>