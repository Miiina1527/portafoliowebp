const PROJECTS = [
    {
        id: 'xp-tracker',
        category: 'apps',
        categoryLabel: 'App · Beta',
        title: 'XP & Initiative Tracker',
        matchFolder: 'xp-tracker',
        logline: 'Gestor de combate para TTRPGs (D&D, Pathfinder 1e/2e, Daggerheart) con cálculo automático de XP, bestiario, pantalla de GM y soporte en 6 idiomas.',
        links: [
            { label: 'Webapp (Netlify) ↗', url: 'REEMPLAZAR_LINK_NETLIFY_XP', variant: 'primary' },
            { label: 'Unirse a Beta (Android)', url: 'REEMPLAZAR_LINK_BETA_XP', variant: 'secondary' },
            { label: 'Google Play (Pronto)', url: '#', disabled: true }
        ],
        installers: [
            { label: 'Ver descargas en GitHub Releases ↗', url: 'https://github.com/Miiina1527/XP_and_Initiative_Tracker/releases' }
        ],
        contact: '¿Prefieres correo para la Beta? Escribe a <a href="mailto:miiina1527dev@gmail.com?subject=prueba%20beta">miiina1527dev@gmail.com</a>.'
    },
    {
        id: 'kotoba-cat',
        category: 'apps',
        categoryLabel: 'App · Alpha / Pruebas',
        title: 'Kotoba CAT',
        matchFolder: 'kotoba',
        logline: 'Herramienta de traducción asistida por computadora (CAT) open-source para traducir manga, cómics y libros con soporte TMX/TBX y vista visual de globos.',
        links: [
            { label: 'Webapp (Netlify) ↗', url: 'REEMPLAZAR_LINK_NETLIFY_KOTOBA', variant: 'primary' },
            { label: 'Unirse a Alpha (Android)', url: 'https://forms.gle/bxWe9y55QVHKTiAM7', variant: 'secondary' },
            { label: 'Google Play (En Alpha)', url: '#', disabled: true },
            { label: 'Feedback', url: 'https://forms.gle/xYRgJi6DgCHLbZBN7', variant: 'ghost' },
            { label: 'GitHub', url: 'https://github.com/Miiina1527/Kotoba', variant: 'ghost' }
        ],
        installers: [
            { label: 'Ver descargas en GitHub Releases ↗', url: 'https://github.com/Miiina1527/Kotoba/releases' }
        ],
        contact: '¿Encontraste un bug o tienes sugerencias? Escribe a <a href="mailto:miiina1527dev@gmail.com?subject=Kotoba%20CAT">miiina1527dev@gmail.com</a>.'
    },
    {
        id: 'salva-al-mundo',
        category: 'carpetas',
        categoryLabel: 'Carpeta de producción',
        title: 'Salva al mundo pero no le digas a nadie',
        matchFolder: 'salva al mundo pero no le digas a nadie',
        logline: 'Un joven nahua se convierte en el recipiente de un poder ancestral cuando descubre el secreto de la chica que le gusta, quien le regala unas piedras legadas por los mexicas como única defensa contra una raza de seres inmortales infiltrados en la humanidad, obligándolo a salvar el mundo antes de que esta gente lo destruya.',
        contact: '¿Te interesa la producción? Solicita el guion y la sinopsis en <a href="mailto:frisuarez1701@gmail.com">frisuarez1701@gmail.com</a> junto con tu propuesta.'
    },
    {
        id: 'azul',
        category: 'carpetas',
        categoryLabel: 'Carpeta de producción',
        title: 'Azul',
        matchFolder: 'azul',
        logline: 'Una adolescente de 15 años navega el confuso despertar del primer amor en la preparatoria solo para descubrir que la persona por la que siente algo no es un chico, sino la novia de su mejor amigo. Al mismo tiempo, su padre soltero debe dejar ir el pasado para permitirse amar de nuevo y perseguir sus sueños, tanto profesionales como personales.',
        contact: '¿Te interesa la producción? Solicita el guion y la sinopsis en <a href="mailto:frisuarez1701@gmail.com">frisuarez1701@gmail.com</a> junto con tu propuesta.'
    },
    {
        id: 'microblocks',
        category: 'mods',
        categoryLabel: 'Mod de Minecraft',
        title: 'Microblocks',
        matchFolder: 'microblocks',
        logline: 'Mod de Minecraft en desarrollo. Aquí aparecerán las instrucciones de instalación y los enlaces de descarga en cuanto se publiquen.',
        contact: null
    },
    {
        id: 'inuaqutigiit',
        category: 'otros',
        categoryLabel: 'Historia · Wattpad',
        title: 'Inuaqutigiit',
        logline: 'Lee mi historia en Wattpad. Nuevos capítulos los lunes y viernes: en español a las 2 p. m. y en inglés a las 3 p. m., hora de Ciudad de México.',
        links: [
            { label: 'Leer en español ↗', url: 'https://www.wattpad.com/story/420681234-inuaqutigiit-las-que-comparten-alma', variant: 'primary' },
            { label: 'Leer en inglés ↗', url: 'https://www.wattpad.com/story/420961112-inuaqutigiit-soul-mates', variant: 'secondary' }
        ]
    }
];

const ENGLISH = {
    title: 'Miiina1527 — Apps, Production & Mods',
    subtitle: 'App development, audiovisual production portfolios and Minecraft mods.',
    theme: 'Change theme',
    featuredBadge: 'FEATURED APP · BETA',
    featuredDescription: 'An app for managing combat in TTRPGs such as Dungeons & Dragons, Pathfinder (1e and 2e) and Daggerheart, with automatic experience calculation, a bestiary and a GM screen.',
    languages: '6 languages (ES, EN, FR, DE, JA, IT)',
    campaigns: 'Up to 4 campaigns',
    xpCalculation: 'Automatic XP calculation',
    monsters: 'Monster database',
    dmScreen: 'DM screen',
    characterSheets: 'Character sheets (Coming soon)',
    joinBeta: 'Join Beta (Android)',
    googlePlaySoon: 'Google Play (Coming soon)',
    availableAfterBeta: 'Available after the Alpha/Beta phase',
    downloads: 'Downloads:',
    githubReleases: 'View downloads on GitHub Releases ↗',
    betaEmailBefore: 'Prefer to join the Beta by email? Write to',
    betaEmailAfter: 'with the subject',
    categories: 'Categories',
    all: 'All',
    productionFolders: 'Production portfolios',
    otherResources: 'Other resources',
    loading: 'Loading projects...',
    emptyFiles: 'Public files coming soon',
    extraTitle: 'Available files',
    extraLogline: 'Additional resources and downloads.',
    labels: {
        'App · Alpha / Pruebas': 'App · Alpha / Testing',
        'Carpeta de producción': 'Production portfolio',
        'Mod de Minecraft': 'Minecraft mod',
        'Historia · Wattpad': 'Story · Wattpad',
        'Otros recursos': 'Other resources',
        'Unirse a Beta (Android)': 'Join Beta (Android)',
        'Google Play (Pronto)': 'Google Play (Coming soon)',
        'Unirse a Alpha (Android)': 'Join Alpha (Android)',
        'Google Play (En Alpha)': 'Google Play (In Alpha)',
        'Ver descargas en GitHub Releases ↗': 'View downloads on GitHub Releases ↗',
        'Leer en español ↗': 'Read in Spanish ↗',
        'Leer en inglés ↗': 'Read in English ↗'
    },
    projects: {
        'xp-tracker': {
            logline: 'A combat manager for TTRPGs (D&D, Pathfinder 1e/2e, Daggerheart) with automatic XP calculation, a bestiary, a GM screen and support for 6 languages.',
            contact: 'Prefer email for the Beta? Write to <a href="mailto:miiina1527dev@gmail.com?subject=prueba%20beta">miiina1527dev@gmail.com</a>.'
        },
        'kotoba-cat': {
            logline: 'An open-source computer-assisted translation (CAT) tool for translating manga, comics and books, with TMX/TBX support and a visual view of speech bubbles.',
            contact: 'Found a bug or have suggestions? Write to <a href="mailto:miiina1527dev@gmail.com?subject=Kotoba%20CAT">miiina1527dev@gmail.com</a>.'
        },
        'salva-al-mundo': {
            logline: 'A young Nahua man becomes the vessel of an ancestral power when he discovers the secret of the girl he likes. She gives him stones passed down by the Mexica as the only defense against a race of immortal beings infiltrating humanity, forcing him to save the world before they destroy it.',
            contact: 'Interested in the production? Request the script and synopsis at <a href="mailto:frisuarez1701@gmail.com">frisuarez1701@gmail.com</a> and include your proposal.'
        },
        'azul': {
            logline: 'A 15-year-old girl navigates the confusing awakening of first love in high school, only to discover that the person she has feelings for is not a boy, but her best friend’s girlfriend. Meanwhile, her single father must let go of the past to allow himself to love again and pursue his professional and personal dreams.',
            contact: 'Interested in the production? Request the script and synopsis at <a href="mailto:frisuarez1701@gmail.com">frisuarez1701@gmail.com</a> and include your proposal.'
        },
        'microblocks': {
            logline: 'A Minecraft mod in development. Installation instructions and download links will appear here once they are published.'
        },
        'inuaqutigiit': {
            logline: 'Read my story on Wattpad. New chapters every Monday and Friday: in Spanish at 2 p.m. and in English at 3 p.m., Mexico City time.'
        }
    }
};

let language = 'es';
let projectFiles = null;
const spanish = {};

document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    initTheme();
    initTabs();
    initLanguage();

    projectFiles = await loadFiles();
    renderProjects(projectFiles);
});

function initLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        spanish[element.dataset.i18n] = element.textContent.trim();
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        spanish[element.dataset.i18nAriaLabel] = element.getAttribute('aria-label');
    });
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        spanish[element.dataset.i18nTitle] = element.title;
    });
    spanish.title = document.title;
    spanish.emptyFiles = 'Archivos públicos próximamente';
    spanish.extraTitle = 'Archivos disponibles';
    spanish.extraLogline = 'Recursos y descargas adicionales.';

    const toggle = document.getElementById('languageToggle');
    language = localStorage.getItem('language') === 'en' ? 'en' : 'es';
    updateLanguage();
    toggle.addEventListener('click', () => {
        language = language === 'es' ? 'en' : 'es';
        localStorage.setItem('language', language);
        updateLanguage();
    });
}

function updateLanguage() {
    const translations = language === 'en' ? ENGLISH : spanish;
    document.documentElement.lang = language;
    document.title = translations.title;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = translations[element.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        element.setAttribute('aria-label', translations[element.dataset.i18nAriaLabel]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        element.title = translations[element.dataset.i18nTitle];
    });
    const toggle = document.getElementById('languageToggle');
    toggle.textContent = language === 'es' ? 'English' : 'Español';
    toggle.lang = language === 'es' ? 'en' : 'es';
    toggle.setAttribute('aria-label', language === 'es' ? 'Switch to English' : 'Cambiar a español');
    if (projectFiles !== null) renderProjects(projectFiles);
}

function translateLabel(label) {
    return language === 'en' ? (ENGLISH.labels[label] || label) : label;
}

function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem('theme') || 'dark';
    if (saved === 'light') document.body.classList.add('theme-light');
    updateThemeIcon();

    toggle.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('theme-light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        updateThemeIcon();
    });

    function updateThemeIcon() {
        toggle.textContent = document.body.classList.contains('theme-light') ? '☀️' : '🌙';
    }
}

function initTabs() {
    const tabs = document.querySelectorAll('.tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            applyFilter();
        });
    });
}

function applyFilter() {
    const filter = document.querySelector('.tab.active').dataset.filter;
    document.getElementById('featured-app').classList.toggle('hidden', filter !== 'all');
    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
}

async function loadFiles() {
    try {
        const res = await fetch('./files.json', { cache: 'no-store' });
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data)
            ? data.filter(f => f.name && !f.name.startsWith('.'))
            : [];
    } catch {
        return [];
    }
}

function renderProjects(files) {
    const grid = document.getElementById('portfolio-grid');
    grid.innerHTML = '';

    const assignedUrls = new Set();

    PROJECTS.forEach(proj => {
        const projFiles = files.filter(f => {
            const rel = (f.relPath || '').toLowerCase();
            return proj.matchFolder && rel.includes(proj.matchFolder);
        });
        projFiles.forEach(f => assignedUrls.add(f.url));

        const card = createProjectCard(proj, projFiles);
        grid.appendChild(card);
    });

    const extraFiles = files.filter(f => !assignedUrls.has(f.url));
    if (extraFiles.length > 0) {
        const extraCard = createProjectCard({
            category: 'otros',
            categoryLabel: 'Otros recursos',
            title: language === 'en' ? ENGLISH.extraTitle : spanish.extraTitle,
            logline: language === 'en' ? ENGLISH.extraLogline : spanish.extraLogline,
            contact: null
        }, extraFiles);
        grid.appendChild(extraCard);
    }
    applyFilter();
}

function createProjectCard(proj, files) {
    const translations = language === 'en' ? ENGLISH : spanish;
    const translatedProject = language === 'en' ? ENGLISH.projects[proj.id] : null;
    const logline = translatedProject && translatedProject.logline || proj.logline;
    const contact = translatedProject && translatedProject.contact || proj.contact;
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.category = proj.category;

    const linksHtml = Array.isArray(proj.links) && proj.links.length > 0
        ? `<div class="action-row" style="margin-bottom:0;">
            ${proj.links.map(l => {
                if (l.disabled) {
                    return `<span class="btn btn-disabled" title="${escapeHtml(translations.availableAfterBeta)}">${escapeHtml(translateLabel(l.label))}</span>`;
                }
                const variantClass = l.variant ? `btn-${l.variant}` : (l.primary ? 'btn-secondary' : 'btn-ghost');
                return `<a class="btn ${variantClass}" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(translateLabel(l.label))}</a>`;
            }).join('')}
           </div>`
        : '';

    const installersHtml = Array.isArray(proj.installers) && proj.installers.length > 0
        ? `<div class="downloads-row">
            <span class="downloads-label">${escapeHtml(translations.downloads)}</span>
            ${proj.installers.map(inst => `
                <a class="btn btn-sm btn-ghost" href="${inst.url}" target="_blank" rel="noopener">${escapeHtml(translateLabel(inst.label))}</a>
            `).join('')}
           </div>`
        : '';

    const filesHtml = files.length > 0
        ? `<div class="files-list">
            ${files.map(f => `
                <a class="file-link" href="${f.url}" target="_blank" rel="noopener">
                    <span>📄 ${escapeHtml(f.name)}</span>
                    <span class="file-size">${formatBytes(f.size)}</span>
                </a>
            `).join('')}
           </div>`
        : ((linksHtml || installersHtml) ? '' : `<div class="empty-badge">${escapeHtml(translations.emptyFiles)}</div>`);

    card.innerHTML = `
        <span class="card-tag">${escapeHtml(translateLabel(proj.categoryLabel))}</span>
        <h3>${escapeHtml(proj.title)}</h3>
        ${logline ? `<p class="logline">${escapeHtml(logline)}</p>` : ''}
        ${linksHtml}
        ${installersHtml}
        ${filesHtml}
        ${contact ? `<div class="contact-note">${contact}</div>` : ''}
    `;

    return card;
}

function formatBytes(bytes) {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}
