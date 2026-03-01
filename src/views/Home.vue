<script setup>
</script>

<template>
    <main class="home">
        <section class="hero">
            <h1>Olá, eu sou Enzo Radel</h1>
            <p class="tagline">Desenvolvedor e criador de experiências digitais</p>
            <p class="intro">
                Bem-vindo ao meu portfólio. Aqui você encontra um pouco do meu trabalho,
                projetos e formas de contato.
            </p>
        </section>
    </main>
</template>

<style scoped>
.home {
    padding: 2rem 0;
}

.hero {
    max-width: 640px;
    margin: 0 auto;
}

.hero h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.tagline {
    font-size: 1.25rem;
    color: #646cff;
    margin-bottom: 1rem;
    font-weight: 500;
}

.intro {
    color: rgba(255, 255, 255, 0.75);
    line-height: 1.6;
}

@media (prefers-color-scheme: light) {
    .intro {
        color: rgba(0, 0, 0, 0.7);
    }
}
</style>
