<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <section class="section work-process" id="como-eu-trabalho">
        <div class="container">
            <h2 class="section-title">Como eu trabalho</h2>
            <p class="section-desc">
                Práticas que priorizo para entregar com qualidade e previsibilidade.
            </p>
            <ul class="work-process__list">
                <li
                    v-for="(item, i) in profile.comoTrabalho"
                    :key="i"
                    class="work-process__item"
                >
                    <span class="work-process__icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </span>
                    <span class="work-process__text">{{ item }}</span>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.work-process__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 1rem;
    max-width: 600px;
}

.work-process__item {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem 1.25rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.work-process__item:hover {
    border-color: rgba(139, 92, 246, 0.4);
    box-shadow: 0 0 20px var(--glow);
}

.work-process__icon {
    flex-shrink: 0;
    width: 1.5rem;
    height: 1.5rem;
    color: var(--accent);
    margin-top: 0.15rem;
}

.work-process__text {
    font-size: 0.9375rem;
    color: var(--text-primary);
    line-height: 1.5;
}
</style>
