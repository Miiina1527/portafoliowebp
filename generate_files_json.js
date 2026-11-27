const fs = require('fs').promises;
const path = require('path');

async function walk(dir, base = '') {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    let results = [];
    for (const ent of entries) {
        if (ent.name.startsWith('.')) continue; // Ignora .gitkeep, .DS_Store, etc.
        const full = path.join(dir, ent.name);
        const rel = base ? path.join(base, ent.name) : ent.name;
        if (ent.isDirectory()) {
            results = results.concat(await walk(full, rel));
        } else if (ent.isFile()) {
            const stat = await fs.stat(full);
            const parts = rel.split(path.sep).map(encodeURIComponent).join('/');
            results.push({
                name: ent.name,
                relPath: rel.replace(/\\/g, '/'),
                size: stat.size,
                url: `uploads/${parts}`
            });
        }
    }
    return results;
}

(async () => {
    try {
        const UP = path.join(__dirname, 'uploads');
        const files = await walk(UP);
        await fs.writeFile(path.join(__dirname, 'files.json'), JSON.stringify(files, null, 2), 'utf8');
        console.log(`files.json actualizado con ${files.length} archivos.`);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
})();
