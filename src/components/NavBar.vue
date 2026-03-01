<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const open = ref(false)

const links = [
    { href: '#projetos', label: 'Projetos' },
    { href: '#como-eu-trabalho', label: 'Como eu trabalho' },
    { href: '#stack', label: 'Stack' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#contato', label: 'Contato' },
]

function toggleMenu() {
    open.value = !open.value
}

function closeMenu() {
    open.value = false
}

function handleKeydown(e) {
    if (e.key === 'Escape') closeMenu()
}

onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
    <header class="navbar" :class="{ 'navbar--open': open }">
        <div class="navbar__inner container">
            <a href="#" class="navbar__brand" @click="closeMenu">Enzo Radel</a>

            <button
                type="button"
                class="navbar__toggle"
                :aria-expanded="open"
                aria-controls="navbar-menu"
                aria-label="Abrir ou fechar menu"
                @click="toggleMenu"
            >
                <span class="navbar__toggle-bar" />
                <span class="navbar__toggle-bar" />
                <span class="navbar__toggle-bar" />
            </button>

            <nav id="navbar-menu" class="navbar__nav" :aria-hidden="!open">
                <ul class="navbar__list">
                    <li v-for="link in links" :key="link.href" class="navbar__item">
                        <a
                            :href="link.href"
                            class="navbar__link"
                            @click="closeMenu"
                        >{{ link.label }}</a>
                    </li>
                </ul>
            </nav>
        </div>
        <div
            v-if="open"
            class="navbar__backdrop"
            aria-hidden="true"
            @click="closeMenu"
        />
    </header>
</template>

<style scoped>
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    background: rgba(11, 11, 16, 0.75);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
}

.navbar__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 3.5rem;
}

.navbar__brand {
    font-weight: 600;
    font-size: 1.125rem;
    color: var(--text-primary);
}

.navbar__brand:hover {
    color: var(--accent);
}

.navbar__toggle {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 2.5rem;
    height: 2.5rem;
    padding: 0;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text-primary);
    border-radius: 6px;
    transition: background 0.2s;
}

.navbar__toggle:hover,
.navbar__toggle:focus-visible {
    background: var(--surface);
    outline: 2px solid var(--accent);
    outline-offset: 2px;
}

.navbar__toggle-bar {
    display: block;
    width: 20px;
    height: 2px;
    background: currentColor;
    border-radius: 1px;
    transition: transform 0.2s;
}

.navbar--open .navbar__toggle-bar:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
}
.navbar--open .navbar__toggle-bar:nth-child(2) {
    opacity: 0;
}
.navbar--open .navbar__toggle-bar:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
}

.navbar__nav {
    position: fixed;
    top: 3.5rem;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--bg);
    padding: 2rem 1.25rem;
    transform: translateX(100%);
    transition: transform 0.25s ease;
    overflow-y: auto;
}

.navbar--open .navbar__nav {
    transform: translateX(0);
}

.navbar__list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.navbar__item {
    border-bottom: 1px solid var(--border);
}

.navbar__link {
    display: block;
    padding: 1rem 0;
    font-weight: 500;
    color: var(--text-primary);
}

.navbar__link:hover {
    color: var(--accent);
}

@media (min-width: 768px) {
    .navbar__toggle {
        display: none;
    }

    .navbar__nav {
        position: static;
        transform: none;
        background: transparent;
        padding: 0;
        overflow: visible;
    }

    .navbar--open .navbar__nav {
        transform: none;
    }

    .navbar__list {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .navbar__item {
        border: none;
    }

    .navbar__link {
        padding: 0.5rem 0.75rem;
        border-radius: 6px;
    }

    .navbar__link:hover {
        background: rgba(139, 92, 246, 0.1);
    }

    .navbar__backdrop {
        display: none;
    }
}
</style>
