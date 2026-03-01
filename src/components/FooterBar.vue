<script setup>
import { profile } from '../data/profile.js'
</script>

<template>
    <footer class="footer">
        <div class="container footer__inner">
            <p class="footer__copy">
                © {{ new Date().getFullYear() }} {{ profile.nome }}. Desenvolvedor Backend PHP/Laravel.
            </p>
        </div>
    </footer>
</template>

<style scoped>
.footer {
    margin-top: auto;
    padding: 1.5rem 0;
    border-top: 1px solid var(--border);
    background: var(--surface);
}

.footer__inner {
    text-align: center;
}

.footer__copy {
    margin: 0;
    font-size: 0.875rem;
    color: var(--text-secondary);
}
</style>
