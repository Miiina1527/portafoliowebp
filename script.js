const PROJECTS = [
    {
        id: 'kotoba-cat',
        category: 'apps',
        categoryLabel: 'App · Fase de pruebas',
        title: 'Kotoba CAT',
        matchFolder: 'kotoba',
        logline: 'Herramienta de traducción asistida por computadora (CAT) open-source para traducir manga, cómics y libros. Actualmente en fase de pruebas.',
        links: [
            { label: 'Unirse a pruebas / Descargar', url: 'REEMPLAZAR_LINK_KOTOBA_PRUEBAS', primary: true },
            { label: 'Repositorio en GitHub', url: 'REEMPLAZAR_LINK_KOTOBA_GITHUB', primary: false }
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
    }
];

document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    initTheme();
    initTabs();

    const files = await loadFiles();
    renderProjects(files);
});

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
            const filter = tab.dataset.filter;
            document.querySelectorAll('.project-card').forEach(card => {
                const show = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !show);
            });
        });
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
            return rel.includes(proj.matchFolder);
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
            title: 'Archivos disponibles',
            logline: 'Recursos y descargas adicionales.',
            contact: null
        }, extraFiles);
        grid.appendChild(extraCard);
    }
}

function createProjectCard(proj, files) {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.category = proj.category;

    const linksHtml = Array.isArray(proj.links) && proj.links.length > 0
        ? `<div class="action-row" style="margin-bottom:0;">
            ${proj.links.map(l => `
                <a class="btn ${l.primary ? 'btn-secondary' : 'btn-ghost'}" href="${l.url}" target="_blank" rel="noopener">
                    ${escapeHtml(l.label)}
                </a>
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
        : (linksHtml ? '' : `<div class="empty-badge">Archivos públicos próximamente</div>`);

    card.innerHTML = `
        <span class="card-tag">${escapeHtml(proj.categoryLabel)}</span>
        <h3>${escapeHtml(proj.title)}</h3>
        ${proj.logline ? `<p class="logline">${escapeHtml(proj.logline)}</p>` : ''}
        ${linksHtml}
        ${filesHtml}
        ${proj.contact ? `<div class="contact-note">${proj.contact}</div>` : ''}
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
