<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <section class="hero" id="hero">
        <div class="hero__bg" aria-hidden="true" />
        <div class="container hero__inner">
            <p class="hero__role">{{ profile.cargo }}</p>
            <h1 class="hero__name">{{ profile.nome }}</h1>
            <p class="hero__headline">{{ profile.hero.headline }}</p>
            <p class="hero__subheadline">{{ profile.hero.subheadline }}</p>
            <div class="hero__ctas">
                <a href="#projetos" class="btn btn-primary">{{ profile.hero.ctaProjetos }}</a>
                <a href="#contato" class="btn btn-secondary">{{ profile.hero.ctaContato }}</a>
            </div>
            <div class="hero__chips">
                <span
                    v-for="chip in profile.hero.chips"
                    :key="chip"
                    class="chip"
                >{{ chip }}</span>
            </div>
        </div>
    </section>
</template>

<style scoped>
.hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: 6rem 0 4rem;
    overflow: hidden;
}

.hero__bg {
    position: absolute;
    inset: 0;
    background: radial-gradient(
        ellipse 80% 50% at 50% -20%,
        rgba(139, 92, 246, 0.15) 0%,
        transparent 60%
    );
    pointer-events: none;
}

.hero__inner {
    position: relative;
    z-index: 1;
}

.hero__role {
    margin: 0 0 0.5rem;
    font-size: 0.9375rem;
    font-weight: 500;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.hero__name {
    font-size: clamp(2rem, 5vw, 3rem);
    font-weight: 700;
    margin: 0 0 1rem;
    line-height: 1.15;
    color: var(--text-primary);
}

.hero__headline {
    font-size: clamp(1.125rem, 2.5vw, 1.375rem);
    font-weight: 500;
    margin: 0 0 0.75rem;
    color: var(--text-primary);
    max-width: 640px;
}

.hero__subheadline {
    font-size: 1rem;
    color: var(--text-secondary);
    margin: 0 0 2rem;
    max-width: 560px;
    line-height: 1.65;
}

.hero__ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 2rem;
}

.hero__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
}
</style>
