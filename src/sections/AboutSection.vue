<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <section class="section about" id="sobre">
        <div class="container">
            <h2 class="section-title">Sobre</h2>
            <p class="section-desc">
                Um pouco sobre mim e minha formação.
            </p>
            <div class="card about__card">
                <p class="about__text">{{ profile.sobre.texto }}</p>
                <dl class="about__meta">
                    <dt class="about__meta-dt">Localidade</dt>
                    <dd class="about__meta-dd">{{ profile.sobre.localidade }}</dd>
                    <dt class="about__meta-dt">Formação</dt>
                    <dd class="about__meta-dd">{{ profile.sobre.formacao }}</dd>
                </dl>
            </div>
        </div>
    </section>
</template>

<style scoped>
.about__card {
    max-width: 560px;
}

.about__text {
    font-size: 1rem;
    color: var(--text-primary);
    line-height: 1.65;
    margin: 0 0 1.5rem;
}

.about__meta {
    margin: 0;
    display: grid;
    gap: 0.5rem;
}

.about__meta-dt {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.about__meta-dd {
    font-size: 0.9375rem;
    color: var(--text-primary);
    margin: 0;
}
</style>
