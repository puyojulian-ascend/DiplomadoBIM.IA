# Catálogo de reglas de calidad — Edificio Manzana 7

> **Documento ficticio.** Redactado para el Módulo 13 como molde de catálogo de reglas. Se aplica
> sobre el expediente del caso y no corresponde a ningún proceso de ninguna entidad.

**Proyecto:** Edificio Manzana 7 · Contrato ADEP-CO-2025-0231 *(caso ficticio del curso)*
**Alcance:** `elementos-manzana7.csv` e `interferencias-manzana7.csv`, entrega parcial del sótano y el nivel 1.
**Versión:** 1.0 · 20/10/2026
**Dueño del catálogo:** Gestor de Información de la entidad (Anexo Técnico 7, numeral 4.6.3).

> Cada regla dice de dónde sale, qué revisa, a qué aplica, qué tan grave es y qué se hace si
> falla. **Ninguna regla autoriza a corregir un dato**: todo incumplimiento se reporta, no se
> arregla.

---

## Reglas sobre el inventario de elementos

### C-01 · Resistencia del concreto en los elementos estructurales principales

- **Fuente:** Anexo Técnico 7, numeral 4.3.1 · Acta N.º 14, numeral 4.2.
- **Aplica a:** elementos **de concreto**: familias `Concrete-Rectangular-Column`,
  `Concrete-Rectangular Beam`, `Muro básico`, `Cimentación de muro`, `Losa de cimentación`,
  pilotes y dados `SFD_*` y suelos de concreto, sin distinguir mayúsculas ni espacios en
  `Categoría`. Las columnas y vigas de acero quedan fuera: no tienen resistencia de concreto que
  declarar.
- **Condición:** `Resistencia del concreto` debe tener un valor numérico en megapascales.
- **Incumple:** la celda vacía, `N/D` o `PENDIENTE`. **Se reportan en tres grupos separados**,
  porque no significan lo mismo: vacío puede ser un olvido o una decisión pendiente; `N/D` y
  `PENDIENTE` los escribió alguien a propósito.
- **Severidad:** alta — la entrega del hito se devuelve.

### C-02 · Código de clasificación

- **Fuente:** Anexo Técnico 7, numeral 4.4.2.
- **Aplica a:** todos los elementos.
- **Condición:** `Código de montaje` no puede estar vacío. Y, por el numeral 4.3.1, tampoco
  `Material estructural`: un elemento sin material no se puede evaluar.
- **Se reporta por separado:** sin código y sin material son dos listas.
- **Severidad:** alta.

### C-03 · Un identificador, un registro

- **Fuente:** Anexo Técnico 7, numeral 4.4.1.
- **Aplica a:** `Id` en el inventario e `id_interferencia` en el informe.
- **Condición:** ningún identificador aparece más de una vez.
- **Incumple:** todo identificador repetido. Se reporta cuántas veces aparece y **se cuenta una
  sola vez** en cualquier otra regla.
- **Severidad:** media.

### C-04 · Unidades

- **Fuente:** Anexo Técnico 7, numeral 4.2.2.
- **Aplica a:** `Longitud`, `Área` y `Volumen` de todos los elementos.
- **Condición:** el valor está en milímetros y metros cúbicos. Un valor con comillas de pies o
  pulgadas (`11'-7"`), o en pies cúbicos (`CF`), se registró en otra unidad.
- **Cómo se reporta:** como un solo incumplimiento del export, no uno por fila, con la cantidad de
  filas afectadas.
- **Severidad:** media.

### C-05 · Vocabulario controlado

- **Fuente:** Anexo Técnico 7, numeral 4.4.3.
- **Aplica a:** `Categoría` en el inventario; `severidad` y `estado` en el informe.
- **Condición:** cada concepto se escribe de una sola manera.
  - `severidad`: `Baja`, `Media` o `Alta`.
  - `estado`: `Abierta`, `En revision` o `Cerrada`.
- **Incumple:** toda variante — mayúsculas, espacios, valores fuera de la lista o celdas vacías.
- **Cómo se trata para priorizar:** `ALTA` y `Critica` se leen como `Alta`; `Cerrado ` se lee
  como `Cerrada`. Un estado vacío o fuera de la lista **no se interpreta**: va a la lista aparte.
- **Severidad:** media.

---

## Reglas sobre el informe de interferencias

### C-06 · Toda interferencia apunta a un elemento que existe

- **Fuente:** Anexo Técnico 7, numeral 5.3.2.
- **Aplica a:** `id_elemento_a` cuando el nivel de la interferencia es el sótano (`Parking`,
  `Top of Footing`, `Elevator Pit`) o el nivel 1 (`L1_*`), que es lo que cubre la entrega parcial.
  Las interferencias del nivel 2 no se evalúan con este inventario.
- **Condición:** el identificador existe en `elementos-manzana7.csv`.
- **Severidad:** alta — una interferencia sin elemento no se puede asignar ni cerrar.

### C-07 · Holgura medida

- **Fuente:** Anexo Técnico 7, numerales 5.2 y 5.3.2.
- **Aplica a:** todas las interferencias.
- **Condición:** `holgura_mm` tiene un valor. Sin holgura no hay con qué sostener la severidad.
- **Severidad:** media.

---

## Regla de prioridad

Se aplica **después** de las reglas C-01 a C-07, sobre el informe sin repetidos.

1. **Bloquean el hito** las interferencias de severidad alta que están abiertas — numeral 5.5.3.
   Van primero.
2. **Plazo:** diez días hábiles desde la asignación para severidad alta y veinte para media —
   numeral 5.5.4. El informe no trae fecha de asignación: se usa `fecha_deteccion` y **se declara
   que se usó**. Si el plazo empata, va primero la holgura más negativa.
3. **Recurrente:** se marca la interferencia cuyo elemento además incumple otra regla del
   catálogo. Se redacta **una sola observación** por elemento, con todos sus incumplimientos.
4. **Lista aparte:** todo registro que incumple C-05 en el estado, C-06 o C-07 no se ordena con
   los demás. Se lista por separado, con lo que le falta para poder evaluarlo.

---

## Cómo se reporta

**Por cada regla:** cuántos registros la incumplen, cuáles son y qué columna se consultó.

**Para la lista priorizada:** una tabla con `id_interferencia`, elemento, nivel y eje, severidad
normalizada, holgura, estado, versión del modelo, la marca de recurrente y la regla que la ubica
en esa posición.

**Si algo no se puede verificar** con los dos archivos, se declara así de forma explícita. No se
estima, no se supone y no se completa ningún dato.
