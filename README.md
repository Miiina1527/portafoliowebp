# Portafolio — servidor simple


Este repositorio implementa una galería pública (museo digital) y un servidor Node/Express que lista y sirve archivos públicos.

Estructura:
- `index.html`, `script.js`, `style.css` — frontend orientado a mostrar archivos públicos
- `uploads/` — coloca aquí las carpetas y archivos que quieras publicar
- `server.js` — servidor Express que expone `/api/downloads` y sirve archivos en `/files/*`

Las descargas de XP & Initiative Tracker y Kotoba enlazan a la página de
GitHub Releases de cada repositorio. Los archivos solo serán visibles después
de publicar una release con sus correspondientes archivos adjuntos; los
borradores no son públicos. En Kotoba, el flujo de release crea un borrador
que debe publicarse manualmente.

El portafolio está disponible en español e inglés mediante el selector del
encabezado; la elección se guarda en el navegador. Los enlaces a las dos
versiones de la historia en Wattpad aparecen en «Otros recursos».
