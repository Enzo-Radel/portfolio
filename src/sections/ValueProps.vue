<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <section class="section value-props" id="o-que-eu-entrego">
        <div class="container">
            <h2 class="section-title">O que eu entrego</h2>
            <p class="section-desc">
                Foco em qualidade, arquitetura e evolução segura de sistemas.
            </p>
            <div class="value-props__grid">
                <article
                    v-for="(item, i) in profile.valueProps"
                    :key="i"
                    class="card value-props__card"
                >
                    <h3 class="value-props__card-title">{{ item.titulo }}</h3>
                    <p class="value-props__card-desc">{{ item.descricao }}</p>
                </article>
            </div>
        </div>
    </section>
</template>

<style scoped>
.value-props__grid {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: 1fr;
}

@media (min-width: 640px) {
    .value-props__grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 900px) {
    .value-props__grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
    }
}

@media (min-width: 1100px) {
    .value-props__grid {
        grid-template-columns: repeat(4, 1fr);
    }
}

.value-props__card-title {
    font-size: 1.0625rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
    color: var(--text-primary);
}

.value-props__card-desc {
    font-size: 0.9375rem;
    color: var(--text-secondary);
    margin: 0;
    line-height: 1.55;
}
</style>
