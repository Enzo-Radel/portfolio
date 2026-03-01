<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <section class="section contact" id="contato">
        <div class="container">
            <h2 class="section-title">Contato</h2>
            <p class="section-desc">
                Disponível para oportunidades nacionais. Entre em contato.
            </p>
            <div class="contact__links">
                <a
                    :href="`mailto:${profile.contato.email}`"
                    class="btn btn-primary contact__btn"
                >
                    Enviar e-mail
                </a>
                <ul class="contact__list">
                    <li>
                        <a :href="profile.contato.linkedin" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a :href="profile.contato.github" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                    </li>
                </ul>
                <p class="contact__email">
                    <a :href="`mailto:${profile.contato.email}`">{{ profile.contato.email }}</a>
                </p>
            </div>
        </div>
    </section>
</template>

<style scoped>
.contact__links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
}

.contact__btn {
    margin-bottom: 0.25rem;
}

.contact__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 1.5rem;
}

.contact__list a {
    font-weight: 500;
}

.contact__email {
    margin: 0;
    font-size: 0.9375rem;
    color: var(--text-secondary);
}

.contact__email a {
    color: var(--accent);
}
</style>
