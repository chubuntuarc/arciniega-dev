---
name: validar-desarrollo
description: Retro de la sesión — audita cómo se trabajó (skills, agentes, tokens, GitHub, DRY, design, MCPs, QA) y reporta qué mejorar. Use cuando el usuario corre /validar-desarrollo o pide una retro de la sesión antes de cerrar/loguear.
---

# Validar desarrollo

Auto-auditoría de **la sesión actual**. No cambia código: revisa cómo se trabajó
y devuelve un reporte accionable de qué mejorar. Corre esto al cerrar una tarea
o antes de `/log-and-push`.

Basa el análisis en lo que **realmente pasó en esta sesión** (tools usados,
archivos tocados, decisiones, commits). No inventes hallazgos genéricos: si una
dimensión no aplicó en la sesión, márcala `— n/a` en una línea y sigue.

## Reglas de output

- Español, tuteo, bullets cortos (caveman). Sin preámbulo ni relleno.
- Cada dimensión: **veredicto** (`✅ bien` / `⚠️ mejorable` / `❌ falló` / `— n/a`)
  + 1 línea de evidencia concreta de la sesión + 1 línea de acción si aplica.
- Nada de teoría: cita el archivo, el comando o el momento real.
- Cierra con **TOP 3 acciones** priorizadas para la próxima sesión.

## Dimensiones a auditar

**Proceso / herramientas**
- **Skills y agentes** — ¿se invocó la skill/agente correcto para cada tarea
  (`shopify-expert`, `Explore`, `/code-review`, `ponytail-review`) o se hizo a mano
  algo que una skill cubría? Cita solo agentes y skills que existan en la sesión.
- **Caveman** — ¿se respetó el modo (español, bullets, sin narrar opciones
  descartadas, sin repetir)? ¿Hubo prosa de relleno?
- **Ponytail** (minimalismo / laziness ladder: ¿se necesita? → ¿ya existe? →
  stdlib → nativo → dep instalada → one-liner → recién ahí código mínimo) —
  ¿el código escrito fue el mínimo o se sobre-ingenió (deps/abstracciones/verbosidad
  evitables)? Verifica primero que el plugin esté **activo en esta máquina**
  (`~/.claude/.ponytail-active` con nivel, hooks con path válido); si los hooks
  apuntan a otra ruta/OS, márcalo `❌` — no está corriendo.
- **Tokens** — ¿se leyó de más (archivos enteros vs rangos), se re-derivó lo ya
  sabido, faltó `/compact` al 60% o antes de subagentes? ¿Búsquedas redundantes?
- **GitHub** — commits (Conventional Commits en inglés: si existe `AGENTS.md`, síguelo;
  si no, exige el prefijo `feat:`, `fix:` o `chore:`), tamaño del diff,
  branch correcto (no `main` directo), PRs, y solo si el proyecto tiene un
  directorio `assets/` que el build regenera: `git add assets/` completo tras build
  (si no aplica, `— n/a`).
- **Camino que no debiste tomar** — pasos en falso, retrabajos, rabbit holes,
  soluciones abandonadas. Qué señal temprana los habría evitado.

**Código**
- **Variables no declaradas** — refs a vars/símbolos inexistentes o no inicializados
  en lo tocado esta sesión.
- **Código duplicado** — bloques copiados en vez de reusar. Cita ubicaciones.
- **DRY** — lógica repetida que pedía extracción; ¿se buscó código existente antes
  de crear (reuse-first)?

**Diseño**
- **Emil Kowalski skill** — ¿se aplicó criterio de motion/interacción cuando hubo UI
  (`:active`, transiciones específicas no `all`, `prefers-reduced-motion`)?
- **Impeccable skill** — polish de detalle: estados, foco, bordes, spacing.
- **Taste skill** — criterio estético coherente con el proyecto.
- **Dirección visual** — si NO estaba decidida, ¿se acordó ANTES de escribir CSS?
- **Design System** — ¿se leyeron las secciones vecinas para igualar lenguaje?
  ¿se reusaron tokens/componentes en vez de improvisar estilos?

**MCP / integraciones**
- **Brain** (`~/brain/bin/brain`, no es un MCP) — ¿`brief`/`search` antes de auditar o
  decidir? ¿se guardó la decisión (`add` o `update --append`) al cerrar?
- **Basecamp** — ¿se sincronizó la tarjeta (comentario/estado/columna) con lo hecho?
- **Fulfil MCP** — si se tocó data de negocio (SKU, inventario, órdenes), ¿se validó
  contra Fulfil (`list_models`/`discover_tables` primero)?
- **Shopify AI toolkit** — ¿se usó para dudas de API/Liquid/theme en vez de adivinar?

**Trazabilidad / QA**
- **Registro de archivos tocados** — ¿hay lista clara de archivos modificados para
  que QA sepa qué probar? Incluye cambios committed, staged y unstaged desde el
  inicio de la sesión, no solo el `git status` actual.

## Cómo recolectar evidencia

```bash
git status --short                    # cambios sin commit
git diff --stat                       # diff unstaged
git diff --cached --stat              # diff staged
git log --oneline -5                  # commits recientes
git branch --show-current             # branch (¿no es main?)
```

Si la sesión ya hizo commits, toma la revisión de inicio de sesión (el commit
base de la rama, o el que el hilo marque como inicio) y lista todos los archivos
cambiados desde ahí:

```bash
git diff --name-only <inicio-de-sesion>...HEAD
git diff --name-only
git diff --cached --name-only
```

- Para skills/agentes/MCP/tokens: revisa el hilo de la sesión (qué tools se
  llamaron, en qué orden, qué se hizo a mano).
- Para diseño: revisa los archivos `.css`/`.liquid`/`.tsx` tocados vs sus vecinos.

## Formato del reporte

```
🔍 Validación de desarrollo — <fecha>

PROCESO
- Skills/agentes: <veredicto> — <evidencia> · <acción>
- Caveman: ...
- Ponytail: ...
- Tokens: ...
- GitHub: ...
- Camino equivocado: ...

CÓDIGO
- Vars no declaradas: ...
- Duplicado: ...
- DRY: ...

DISEÑO
- Emil: ... · Impeccable: ... · Taste: ... · Dirección visual: ... · Design System: ...

MCP
- Brain: ... · Basecamp: ... · Fulfil: ... · Shopify toolkit: ...

QA / TRAZA
- Archivos tocados: ...

🎯 TOP 3 acciones próxima sesión
1. ...
2. ...
3. ...
```
