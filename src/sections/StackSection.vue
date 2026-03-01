<script setup>
import { profile } from '../data/profile.js'

const categorias = [
    { key: 'backend', label: 'Backend' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'devops', label: 'DevOps / Qualidade' },
    { key: 'conceitos', label: 'Conceitos' },
]
</script>

<template>
    <section class="section stack-section" id="stack">
        <div class="container">
            <h2 class="section-title">Stack</h2>
            <p class="section-desc">
                Tecnologias e práticas que uso no dia a dia.
            </p>
            <div class="stack-section__grid">
                <div
                    v-for="cat in categorias"
                    :key="cat.key"
                    class="card stack-section__card"
                >
                    <h3 class="stack-section__cat">{{ cat.label }}</h3>
                    <div class="stack-section__chips">
                        <span
                            v-for="item in profile.stack[cat.key]"
                            :key="item"
                            class="chip"
                        >{{ item }}</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.stack-section__grid {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: 1fr;
}

@media (min-width: 640px) {
    .stack-section__grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 900px) {
    .stack-section__grid {
        grid-template-columns: repeat(4, 1fr);
    }
}

.stack-section__cat {
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 1rem;
    color: var(--text-primary);
}

.stack-section__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
}
</style>
