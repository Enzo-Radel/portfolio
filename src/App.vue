<script setup>
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
</script>

<template>
    <div id="app-wrapper">
        <NavBar />
        <router-view />
        <FooterBar />
    </div>
</template>

<style scoped>
#app-wrapper {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}
</style>
