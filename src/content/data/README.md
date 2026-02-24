# Contenido Editable (migrable)

## Dónde editar precios y textos

- `src/content/data/menu-del-dia.es.json`
  - Precio: `meta.priceEUR`
  - Texto del bloque: `meta.label`, `meta.availabilityNote`, `meta.includes`, `meta.aside`
  - Secciones e items: `sections[*].title` y `sections[*].items[*].label`
  - Activar/desactivar lo visible: `active.sections` y `active.items`

- `src/content/data/site.es.json`
  - Dirección visible: `address.full` y `address.lines` (actualmente con `Albayzín`)
  - Teléfono: `phoneTel` (link `tel:`) y `phoneDisplay` (texto visible)
  - CTA llamada: `label` (ej. `Llamar`)
  - Horarios: `hours`
  - Reseñas destacadas: `reviewsFeatured`

## Roles futuros (qué tocará cada uno)

- `trabajador`
  - `menu-del-dia.es.json`: activar items del día y editar textos del menú del día
  - `site.es.json`: horarios excepcionales / teléfono visible (si cambia)

- `admin`
  - Todo lo del trabajador
  - `site.es.json`: reseñas destacadas, CTA (`label`), dirección visible
  - Otros JSON de `src/content/data/` (carta, vinos, textos operativos)

- `admin total`
  - Todo lo anterior
  - Estructura de JSON (`ids`, secciones nuevas, campos nuevos)
  - Loaders / validación / futura integración API o base de datos

## Migración futura (swap loader a API/DB)

- Mantener componentes como están (renderizan datos ya normalizados).
- Cambiar solo loaders:
  - `getDayMenu()` en `src/content/loaders.ts`
  - `getSiteOperationalES()` / `buildEsContactOverrides()` en `src/content/loaders.ts`
- Sustituir `import ...json` por fetch a API o consulta DB.
- Conservar el shape normalizado de salida (`DayMenuJSON`, `ContactPlaceholder`, `ReviewPlaceholder`) para evitar cambios en UI.
