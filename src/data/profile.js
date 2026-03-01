/**
 * Dados do perfil — edite aqui para alterar textos do site.
 */
export const profile = {
    nome: 'Enzo Tomaz Radel',
    cargo: 'Desenvolvedor Backend (PHP/Laravel) Pleno',

    hero: {
        headline: 'Desenvolvedor Backend PHP/Laravel (Pleno) focado em APIs e qualidade de código.',
        subheadline: 'Atuo na evolução de sistemas legados e projetos em Laravel, aplicando MVC, SOLID e padrões de projeto para entregar um produto mais estável, seguro e fácil de manter.',
        ctaProjetos: 'Ver Projetos',
        ctaContato: 'Contato',
        chips: ['PHP', 'Laravel', 'APIs REST', 'Docker'],
    },

    valueProps: [
        {
            titulo: 'APIs REST e integrações',
            descricao: 'Desenho endpoints consistentes e integrações confiáveis, pensando em manutenção e evolução.',
        },
        {
            titulo: 'Refatoração e evolução de legado',
            descricao: 'Transformo código legado em arquitetura organizada com mudanças graduais e seguras.',
        },
        {
            titulo: 'Qualidade e revisão de código',
            descricao: 'Padrões, PR review e prevenção de bugs, falhas de segurança e débito técnico.',
        },
        {
            titulo: 'Docker e testes (quando aplicável)',
            descricao: 'Ambiente isolado e testes automatizados para aumentar confiança nas entregas.',
        },
    ],

    projetos: [
        {
            id: 'novo-ingresso',
            nome: 'Novo Ingresso',
            contexto: 'Sistema legado em PHP e evolução contínua em Laravel, com necessidade de arquitetura e refatoração segura.',
            oQueFiz: [
                'Implementei arquitetura MVC e padrões de projeto para recuperar e organizar o legado.',
                'Assumi decisões técnicas/arquiteturais no projeto Laravel.',
                'Iniciei refatoração do frontend para Vue.js consumindo API.',
                'Revisão de PRs com foco em qualidade, segurança e redução de débito técnico.',
            ],
            stack: ['PHP', 'Laravel', 'Vue.js', 'SQL', 'Docker'],
            resultado: 'Base mais organizada e sustentável para evolução do produto.',
        },
        {
            id: 'signoweb',
            nome: 'SignoWeb',
            contexto: 'Projeto em Laravel com Clean Architecture.',
            oQueFiz: [
                'Atuei em evolução de features com separação de camadas.',
                'Fui responsável por iniciativas de qualidade de código.',
            ],
            stack: ['Laravel', 'Clean Architecture', 'SQL'],
            resultado: 'Maior consistência e previsibilidade na manutenção.',
        },
        {
            id: 'softmarketing',
            nome: 'SoftMarketing',
            contexto: 'Ambiente com base de dados maior e processos de documentação/testes.',
            oQueFiz: [
                'Trabalhei em features e correções considerando volume de dados.',
                'Aprimorei práticas de documentação e testes.',
            ],
            stack: ['PHP/Laravel', 'SQL'],
            resultado: 'Mais disciplina de engenharia no dia a dia.',
        },
    ],

    comoTrabalho: [
        'Camadas bem definidas (Controller → Action/Service → Domain).',
        'Code review com checklist de qualidade e segurança.',
        'Refatoração gradual para reduzir risco.',
        'Documentação objetiva quando impacta o time.',
        'Testes onde geram maior retorno (regressões e regras críticas).',
        'Comunicação ativa para alinhar expectativa e reduzir retrabalho.',
    ],

    stack: {
        backend: ['PHP', 'Laravel', 'SQL', 'APIs REST'],
        frontend: ['Vue.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
        devops: ['Docker', 'Testes automatizados', 'Git'],
        conceitos: ['MVC', 'SOLID', 'Design Patterns', 'Clean Code'],
    },

    sobre: {
        texto: 'Sou desenvolvedor backend com 5 anos de experiência em PHP e Laravel. Gosto de trabalhar com arquitetura, qualidade de código e evolução segura de sistemas. Valorizo comunicação e colaboração para construir soluções sustentáveis.',
        localidade: 'Curitiba-PR',
        formacao: 'ADS - UFPR (concluído em 2025)',
    },

    contato: {
        email: 'enzo@radel.com.br',
        linkedin: 'https://www.linkedin.com/in/enzotomazradel/',
        github: 'https://github.com/Enzo-Radel',
    },
}

export default profile
