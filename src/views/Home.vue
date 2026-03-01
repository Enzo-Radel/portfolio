<script setup>
import HeroSection from '../sections/HeroSection.vue'
import ValueProps from '../sections/ValueProps.vue'
import ProjectsSection from '../sections/ProjectsSection.vue'
import WorkProcess from '../sections/WorkProcess.vue'
import StackSection from '../sections/StackSection.vue'
import AboutSection from '../sections/AboutSection.vue'
import ContactSection from '../sections/ContactSection.vue'
</script>

<template>
    <main class="landing">
        <HeroSection />
        <ValueProps />
        <ProjectsSection />
        <WorkProcess />
        <StackSection />
        <AboutSection />
        <ContactSection />
    </main>
</template>

<style scoped>
.landing {
    flex: 1;
}
</style>
