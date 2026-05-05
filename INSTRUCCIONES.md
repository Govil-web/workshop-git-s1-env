# Ejercicio: Resolviendo tu primer conflicto de merge

## Contexto

Dos desarrolladores trabajaron en paralelo sobre `auth.js`.
Cada uno modificó la misma línea (`timeout`) con valores distintos.
Tu trabajo es mergear ambas ramas y resolver el conflicto.

## Ramas disponibles

```bash
git branch -a
```

Verás:
- `main` — rama base con auth.js original
- `feature/login` — ajusta timeout para el flujo de login
- `feature/dashboard` — ajusta timeout para el dashboard

## Pasos del ejercicio

### Paso 1 — Mergear la primera rama (sin conflicto)

```bash
git checkout main
git merge feature/login
```

Este merge debería aplicarse sin conflicto.

### Paso 2 — Mergear la segunda rama (aquí aparece el conflicto)

```bash
git merge feature/dashboard
```

Git detectará un conflicto en `auth.js`. Verás algo así:

```
<<<<<<< HEAD
  timeout: 3000,        // login: sesión corta
=======
  timeout: 5000,        // dashboard: más tiempo
>>>>>>> feature/dashboard
```

### Paso 3 — Resolver el conflicto

Abre `auth.js` y decide qué valor usar.
Elimina los marcadores `<<<<<<<`, `=======`, `>>>>>>>`.

Por ejemplo, si decides usar 5000 para el dashboard:
```js
  timeout: 5000,        // dashboard: más tiempo
```

### Paso 4 — Confirmar la resolución

```bash
git add auth.js
git commit -m "fix: resolver conflicto de timeout entre login y dashboard"
```

### Paso 5 — Verificar el historial

```bash
git log --oneline --graph --all
```

## Preguntas para reflexionar

- ¿Por qué ocurrió el conflicto?
- ¿Qué pasa si las dos ramas modifican líneas distintas del mismo archivo?
- ¿Cómo evitar este tipo de conflictos en un equipo real?
