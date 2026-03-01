<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <section class="section projects" id="projetos">
        <div class="container">
            <h2 class="section-title">Projetos em destaque</h2>
            <p class="section-desc">
                Experiência em evolução de legado, Laravel e qualidade de código.
            </p>
            <div class="projects__grid">
                <article
                    v-for="projeto in profile.projetos"
                    :key="projeto.id"
                    class="card projects__card"
                >
                    <h3 class="projects__card-name">{{ projeto.nome }}</h3>
                    <p class="projects__card-contexto">{{ projeto.contexto }}</p>
                    <ul class="list-unstyled projects__list">
                        <li
                            v-for="(item, i) in projeto.oQueFiz"
                            :key="i"
                            class="projects__bullet"
                        >
                            <span class="projects__bullet-icon" aria-hidden="true">→</span>
                            {{ item }}
                        </li>
                    </ul>
                    <div class="projects__chips">
                        <span
                            v-for="tech in projeto.stack"
                            :key="tech"
                            class="chip"
                        >{{ tech }}</span>
                    </div>
                    <p class="projects__resultado">
                        <strong>Resultado:</strong> {{ projeto.resultado }}
                    </p>
                </article>
            </div>
        </div>
    </section>
</template>

<style scoped>
.projects__grid {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: 1fr;
}

@media (min-width: 768px) {
    .projects__grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1000px) {
    .projects__grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

.projects__card {
    display: flex;
    flex-direction: column;
}

.projects__card-name {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
    color: var(--accent);
}

.projects__card-contexto {
    font-size: 0.9375rem;
    color: var(--text-secondary);
    margin: 0 0 1rem;
    line-height: 1.5;
}

.projects__list {
    margin-bottom: 1rem;
}

.projects__bullet {
    font-size: 0.9375rem;
    color: var(--text-primary);
    padding-left: 1.25rem;
    position: relative;
    line-height: 1.5;
}

.projects__bullet-icon {
    position: absolute;
    left: 0;
    color: var(--accent);
}

.projects__chips {
    margin-bottom: 1rem;
}

.projects__resultado {
    font-size: 0.9375rem;
    color: var(--text-secondary);
    margin: auto 0 0;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
    line-height: 1.5;
}

.projects__resultado strong {
    color: var(--text-primary);
}
</style>
