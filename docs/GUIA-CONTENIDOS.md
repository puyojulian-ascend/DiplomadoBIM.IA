# Cómo crear el contenido de una sesión

Esta es la guía para armar las presentaciones del **Diplomado BIM + IA**.
Todo el contenido vive en archivos de texto (`docs/sessions/NN-nombre.md`).
**No hay que tocar código** (nada de HTML, CSS ni JavaScript): el diseño y la
navegación ya están hechos y son iguales para todas las sesiones.

Elegí tu camino según tu perfil:

- 🟢 **[Vía rápida](#-vía-rápida--para-cualquier-persona)** — si no sos técnico. Con saber escribir en Word alcanza.
- 🔵 **[Vía avanzada](#-vía-avanzada--para-desarrolladores-y-usuarios-avanzados)** — si querés el máximo control visual.

> **La regla de oro:** con solo escribir texto normal, la presentación **ya se ve
> bien**. Todo lo "avanzado" es opcional; sirve para densificar el diseño cuando lo
> necesitás.

---

## 🟢 Vía rápida — para cualquier persona

Cuatro pasos. Si sabés copiar un archivo y escribir una lista, ya podés.

### Paso 1 — Copiá la plantilla
Duplicá el archivo `docs/sessions/_plantilla.md` y renombrá la copia con el número y
el nombre de tu sesión, por ejemplo `05-visual-presentaciones.md`.
*(El nombre solo puede tener minúsculas, números y guiones.)*

### Paso 2 — Completá el encabezado
Arriba del archivo, entre las dos líneas `---`, cambiá los datos:

```
---
sesion: 5
titulo: IA para comunicación visual
docente: Daniel Saavedra
fecha: 02/09/2026
subtitulo: Una línea que resuma la sesión.
---
```

La **portada se genera sola** con esos datos. No tenés que diseñarla.

### Paso 3 — Escribí tus diapositivas
Debajo del encabezado van las diapositivas. **Cada diapositiva se separa con una
línea de tres guiones** (`---`). Dentro usás texto normal:

```markdown
## Título de la diapositiva

> Una frase que quede destacada bajo el título.

- Primer punto
- Segundo punto con **algo importante** en negrita
- Tercer punto

---

## La siguiente diapositiva

Otro contenido...
```

Con eso ya tenés una presentación completa y con buen diseño.

### Paso 4 — Publicá tu sesión
Abrí `docs/sessions/manifest.json`, buscá tu sesión y cambiá `"estado": "stub"`
por `"estado": "listo"`. Eso la habilita en la portada del curso.

### Lo único que necesitás recordar

| Escribís… | Y aparece… |
|---|---|
| `## Texto` | El **título** de la diapositiva |
| `> Texto` | Una **frase destacada** (bajada) |
| `- Texto` | Una **viñeta** de lista |
| `**Texto**` | Texto en **negrita** |
| `---` (línea sola) | Una **nueva diapositiva** |
| `^^ Texto` | Una **etiqueta pequeña** arriba del título |

> 💡 **Consejo:** una idea por diapositiva. Si una diapositiva tiene mucho texto,
> partila en dos.

---

## 🔵 Vía avanzada — para desarrolladores y usuarios avanzados

Todo lo de la vía rápida **sigue valiendo**. Además tenés estos recursos para lograr
el diseño "de revista" (tarjetas de vidrio, columnas, métricas, diagramas).

### Bloques de diseño (directivas `:::`)

Se abren con `:::nombre` y se cierran con `:::` en una línea sola. Se pueden anidar
(por ejemplo, tarjetas dentro de columnas).

#### Columnas
```markdown
:::split          ← 2 columnas  (:::split-3 para 3, :::stack para apilar)
:::card [Etiqueta] Título de la tarjeta
Contenido en Markdown normal.
:::
:::card [Otra] Segunda tarjeta
Más contenido.
:::
:::
```
- La `[Etiqueta]` y el `Título` son **opcionales**.
- Un `!` al inicio del título resalta el borde: `:::card [Riesgo] !Cuidado con esto`.

#### Avisos (callouts)
```markdown
:::note
Información complementaria (borde cian).
:::

:::warn
Advertencia o riesgo (borde rojo).
:::

:::ok
Idea clave o conclusión (borde verde).
:::
```

#### Revelado con el → (spoiler)
```markdown
:::spoiler ok
Este aviso no se muestra al entrar a la diapositiva: aparece con el primer →.
:::

:::spoiler plain
:::split
:::card [Respuesta] También se pueden esconder tarjetas o columnas
Sin recuadro alrededor. El → siguiente las revela; el que sigue, recién avanza.
:::
:::
:::
```
- `:::spoiler` solo, o con `note`/`warn`/`ok`, esconde un aviso de ese color.
- `:::spoiler plain` esconde **cualquier bloque** sin recuadro. Sirve cuando la diapositiva hace una
  pregunta y la respuesta tiene que esperar a que avances. Si hay varios, se revelan en orden, uno
  por →; la tecla `s` revela todos los pendientes.

#### Métricas, etiquetas y flujos
```markdown
:::metrics
0.815 | F1 del modelo
+17 pts | Sobre la referencia
:::

:::chips
Revit, Dynamo, n8n, MCP
:::

:::flow
Objetivo -> *Planifica -> Ejecuta -> Resultado
:::
```
- `:::metrics` → cada línea es `valor | etiqueta`.
- `:::chips` → etiquetas separadas por coma.
- `:::flow` → cajas unidas por flechas; un `*` antes de una caja la **resalta**.

### Elementos Markdown enriquecidos

- **Tablas** — Markdown normal, se estilizan solas:
  ```markdown
  | Modelo | Tipo | F1 |
  |---|---|---|
  | BETO | Español | 0.96 |
  ```
- **Código** — bloque con tres acentos graves (```) . Ideal para mostrar prompts o snippets.
- **Diagramas (Mermaid)** — bloque de código con lenguaje `mermaid`; se dibuja solo:
  ````markdown
  ```mermaid
  flowchart LR
      A[Solicitud] --> B{¿Crítica?}
      B -- Sí --> C[Pide aprobación]
      B -- No --> D[Ejecuta]
  ```
  ````
- **Imágenes** — `![texto alternativo](ruta-o-URL)`. Se ajustan solas al ancho
  (responsivas, con bordes redondeados). Funcionan también dentro de tarjetas.

### Imágenes: dónde van los archivos

Tenés dos opciones:

1. **Archivo local (recomendado):** guardá la imagen en `docs/assets/img/` y
   referenciala con ruta relativa desde la raíz del sitio:
   ```markdown
   ![Diagrama del proceso](assets/img/mi-diagrama.png)
   ```
   Podés agrupar por sesión: `assets/img/05/portada.png`.
2. **URL externa:** pegá un enlace directo a la imagen:
   ```markdown
   ![Render de referencia](https://ejemplo.com/render.jpg)
   ```

Consejos: nombres en minúsculas sin espacios ni tildes (`diagrama-flujo.png`),
peso idealmente menor a 500 KB, y siempre completá el *texto alternativo* (lo de
entre `[ ]`) para accesibilidad. Ver también `docs/assets/img/README.md`.

### Detalles finos

- **Etiqueta superior por diapositiva:** empezá la diapositiva con `^^ Bloque 1 / Tema`.
  Lo que va antes de la `/` se atenúa automáticamente.
- **Resaltar palabras en el título de la portada:** en `titulo:` (encabezado),
  `**palabra**` sale en naranja.
- **Resaltar en un título de diapositiva:** usá HTML en línea, por ejemplo
  `## Diseño <span class="accent-c">generativo</span>` (cian).

### Control de acceso: qué ven los estudiantes

El campo `"estado"` de cada sesión en `manifest.json` decide el acceso:

| `estado` | En la portada | ¿La abren los estudiantes? |
|---|---|---|
| `"listo"` | Clickeable · **Disponible** | Sí |
| `"stub"` (u otro) | Bloqueada · **🔒 Próximamente** | No |

**Previsualizar un borrador bloqueado** (solo docentes): agregá `&preview=1` al final
de la URL, por ejemplo `deck.html#s=05-visual-presentaciones&preview=1`.

**Un deck que no está en `manifest.json`** se abre igual por URL directa, pero no aparece
en la portada ni la bloquea nadie. Es la forma de tener material de otro curso dentro del
mismo sitio; así vive el Módulo 13 (ver la sección siguiente).

### Cuadernos rellenables (`"editable": true`)

Un recurso de `recursos/manifest.json` con `"editable": true` pasa por `fill.js`, que
convierte partes del Markdown en campos para que el estudiante escriba, sin que marques nada
especial en el archivo:

| Escribís… | Y aparece… |
|---|---|
| Bloque de código (tres acentos graves) **sin lenguaje** | Un área de escritura |
| Bloque de código **con lenguaje** (p. ej. `text`) | Código para copiar, no un campo |
| Celda de tabla **vacía** | Un campo de una línea |
| `- [ ] Texto` | Una casilla marcable |

Las respuestas se guardan en el navegador y se descargan reinyectadas en el Markdown. Si
querés mostrar una instrucción o un prompt que el estudiante deba copiar, ponele lenguaje al
bloque; si lo dejás sin lenguaje, se vuelve un campo vacío.

### Material fuera de las 12 sesiones: el Módulo 13

El **Módulo 13** (`deck.html#s=13-ia-implementacion-bim`) es la clase asincrónica de IA para
el curso de implementación BIM del IDU. No pertenece al arco del diplomado, pero vive en el
mismo sitio y usa el mismo motor. Lo que hay que saber antes de tocarlo:

- **No está en `sessions/manifest.json` a propósito.** Se abre solo por URL. Su encabezado usa
  `sesion: asincrónica`: el campo `sesion:` admite texto y la portada y la barra lo muestran
  tal cual.
- **Sus recursos van con `"sesion": 13`** en `recursos/manifest.json`. Como esa sesión no
  existe en el manifiesto de sesiones, `doc.html` los muestra abiertos. Son dos grupos:
  "Módulo 13 · IA para la implementación BIM" (programa, versión de lectura y cuaderno
  `talleres/taller-13.md`, editable) y "Expediente del caso · Edificio Manzana 7".
- **La versión de lectura se genera, no se escribe.** `recursos/asincronico/modulo-13-lectura.md`
  sale del deck con `node docs/recursos/asincronico/deck-a-lectura.js`. No la corrijas a mano:
  la próxima corrida la pisa. El verificador de abajo la regenera.
- **Tiene su propio caso: el Edificio Manzana 7**, en `recursos/caso-manzana7/`. Es un edificio
  ficticio de uso mixto armado alrededor del único modelo disponible para grabar (un `.rvt`
  solo de estructura). Los elementos del expediente son los del modelo: los exports crudos están en
  `caso-manzana7/revit/`, sacados con el servidor MCP de Revit, y `generar-expediente.js` les
  planta los defectos didácticos y produce los CSV de forma determinista, junto con sus copias en Word, Excel y PowerPoint (las arma `ooxml.js`, sin
  dependencias), y el script imprime las cifras que el deck y el cuaderno citan (criterios sin
  resistencia, interferencias abiertas, banda de costos). Si una cifra tiene que cambiar, cambiá
  el script, volvé a generar y revisá deck, cuaderno, programa y notas. Las columnas de
  `elementos-manzana7` son solo las que el módulo usa y llevan **el nombre exacto del parámetro en
  Revit** (`Marca de ubicación de pilar`, `Código de montaje`...): si agregás una, nombrala como Revit
  y citala igual en el catálogo de reglas, el deck y el cuaderno. **Nada del Módulo 13
  menciona el Corredor Av. Guayacanes**: ni cifras, ni nombres, ni talleres del diplomado.
- **Registro: español neutro, sin voseo, y *usted* en las instrucciones**, igual que las
  sesiones 02–09 (`HILO-NARRATIVO.md` §8). Aplica al deck, la lectura, el programa, el cuaderno
  y el expediente. Las notas del docente (`notas/13-ia-implementacion-bim.md`) sí van en voseo.
- **Nada real.** El módulo es grabado y ficticio: no cita planes, normas ni productos con nombre y
  fecha, ni nombra entidades reales en el contenido (el IDU aparece solo como identidad del curso).
  Con que se parezca a la realidad, alcanza; así no hay nada que verificar antes de grabar.
- **Todo el paquete se revisa junto.** Deck, lectura, programa, cuaderno, expediente, manifiesto
  y notas están acoplados: una lámina nueva corre la numeración de las notas, una cifra del caso
  vive en cuatro archivos. Después de cualquier cambio, `node docs/recursos/asincronico/verificar-modulo-13.js`
  tiene que dar cero fallas (ver la pregunta frecuente de abajo).
- **Nada de texto "meta".** Ninguna lámina ni material del estudiante dice "esto ya se vio",
  "este módulo no repite" o "los doce contenidos del curso". El puente con lo que el curso ya
  enseñó se dice en el video, y vive en las notas del docente, no en lo que se proyecta o se lee.
  Cada lámina tiene que aportar algo por sí sola, no justificar por qué está ahí.

### Cambiar los colores de todo el sitio

Editá el bloque `:root` al inicio de `docs/assets/deck.css`. Cambiando `--accent-1`,
`--accent-2` y `--accent-3` se re-tematiza **todo** el diplomado de una vez.

### Ver y publicar

```bash
cd docs
npx serve        # abrí la dirección que indique (p. ej. http://localhost:3000)
```
Al hacer `git push` a `main`, GitHub Pages republica el sitio solo.

---

## 📋 Chuleta rápida (todo en una tabla)

| Necesito… | Escribo… |
|---|---|
| Nueva diapositiva | Línea sola con `---` |
| Título | `## Título` |
| Frase destacada | `> Frase` |
| Etiqueta superior | `^^ Bloque 1 / Tema` |
| Negrita | `**texto**` |
| Viñetas | `- item` |
| 2 / 3 columnas | `:::split` / `:::split-3` … `:::` |
| Tarjeta de vidrio | `:::card [Etiqueta] Título` … `:::` |
| Aviso | `:::note` / `:::warn` / `:::ok` … `:::` |
| Esconder hasta el → | `:::spoiler ok` o `:::spoiler plain` … `:::` |
| Métricas | `:::metrics` con `valor \| etiqueta` … `:::` |
| Etiquetas | `:::chips` con comas … `:::` |
| Flujo con flechas | `:::flow` con `A -> *B -> C` … `:::` |
| Tabla | `\| col \| col \|` |
| Diagrama | bloque ` ```mermaid ` |
| Publicar la sesión | `manifest.json`: `"estado": "listo"` |

---

## ❓ Preguntas frecuentes

**¿Cómo agrego una sesión que no existe?**
Creá el `.md` en `docs/sessions/` y añadí una entrada al arreglo `sesiones` de
`manifest.json` con el mismo `slug` (el nombre del archivo sin `.md`).

**Se me descuadró el diseño de una diapositiva.**
Casi siempre es un bloque `:::` sin cerrar. Cada `:::nombre` que abrís necesita un
`:::` que lo cierre. Contá que estén parejos.

**¿Puedo ver la plantilla funcionando?**
Sí: con el sitio servido, entrá a `deck.html#s=_plantilla`.

**¿Se pierde algo si NO uso los bloques `:::`?**
No. El texto normal se ve bien igual. Los bloques solo suben la densidad visual.

**Edité algo del Módulo 13. ¿Qué más tengo que tocar?**
Todo el paquete se revisa junto, siempre. Corré desde la raíz del repo
`node docs/recursos/asincronico/verificar-modulo-13.js`: regenera el expediente (CSV, Word,
Excel, PowerPoint) y la versión de lectura, y verifica cifras, enlaces, registro, texto meta,
caso viejo, entidades reales, manifiesto y la correspondencia entre las notas y el deck (rangos
por unidad, lámina del giro, demos). Tiene que dar cero fallas antes de dar el cambio por hecho.
Si agregás una pieza nueva al paquete, agregale su chequeo al script.

**¿Cómo navego una presentación?**
Flechas ← →, barra espaciadora, los puntos de abajo, o deslizando en el celular.
