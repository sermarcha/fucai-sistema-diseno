# Instantáneas de compatibilidad

Cada archivo `tokens-vX.Y.Z.json` es la foto de **todos los tokens ya resueltos**
(clave → valor final) de una versión publicada. No se editan a mano.

Sirven para una sola cosa, y es mecánica:

> **Toda clave que existía debe seguir existiendo y resolver al mismo valor.**

Es la prueba de las dos reglas que gobiernan los cambios del sistema:

- **Compatibilidad hacia atrás** — no se renombra ni se borra un token. Si un
  nombre nuevo reemplaza a uno viejo, el viejo queda como alias (`{ref}`) marcado
  como deprecado en su `$description`. Añadir es **MINOR**; cambiar o quitar, **MAJOR**.
- **Los documentos impresos no cambian** — las escalas en `pt` se quedan como
  están. Lo nuevo para pantalla nace en px/rem y en grupos separados.

## Uso

```bash
npm run tokens:compat    # verifica contra todas las instantáneas (corre también dentro de tokens:check y en CI)
npm run tokens:snapshot  # escribe la instantánea de la versión actual de $meta.version
```

Las **claves nuevas no son un error**: el script las lista como información. Solo
falla si una clave previa desapareció o cambió de valor.

## Cuándo se crea una instantánea

Al publicar una versión MINOR o MAJOR, después de subir `$meta.version` en
`tokens.json` y la versión en `package.json`. La instantánea se commitea junto
con la entrada del `CHANGELOG.md`.
