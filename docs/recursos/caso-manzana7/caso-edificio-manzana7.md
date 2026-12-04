# Caso — Edificio Manzana 7

> **Caso ficticio.** El edificio, la entidad, los contratos, las personas y las cifras de este
> expediente son inventados. Están construidos para ser verosímiles y para que los ejercicios del
> Módulo 13 tengan material real que manipular, pero **no corresponden a ningún proyecto ni a
> ninguna entidad existente**. Cualquier parecido con un proyecto en curso es de estructura, no de
> contenido.

---

## 1. Por qué existe este caso

El Módulo 13 usa **un solo proyecto** a lo largo de sus seis unidades. No se cambia de ejemplo:
cada unidad vuelve al mismo edificio y le hace una pregunta distinta, y el cuaderno de una unidad
usa lo que dejó la anterior.

El caso está armado alrededor de un **modelo estructural en Revit**: es el único modelo que se
muestra en pantalla durante el módulo, y **los elementos del expediente salen de él** (ver la
sección 5). Por eso el expediente habla de columnas, vigas, losas,
muros de contención y zapatas, y por eso el dato obligatorio que atraviesa todo el caso es la
**resistencia del concreto** de cada elemento.

---

## 2. El proyecto

| | |
|---|---|
| **Nombre** | Edificio Manzana 7 |
| **Ubicación** | Lote de 1.850 m² en el plan parcial de renovación urbana *Estación Central*, junto a una estación de transporte masivo en construcción (ficticios) |
| **Uso** | Mixto: parqueadero en sótano, comercio en el primer piso, oficinas de la entidad en el segundo y vivienda en los tres niveles superiores |
| **Área construida** | 9.600 m² |
| **Niveles** | Un sótano de parqueadero (*Parking*, −16'-11") con foso de ascensor y cabezas de cimentación (*Elevator Pit*, *Top of Footing*); el nivel 1 en tres cotas (*L1_35_Low*, *L1_37_Med*, *L1_43_High* = ±0); un mezanine (*M1*); niveles 2 a 5; cubierta (*R2*) y parapeto. Los nombres son los del modelo |
| **Sistema estructural** | Mixto. Sótano en concreto: columnas de 24" × 24", muros de contención de 10" a 24", vigas de concreto bajo el nivel 1 y losa maciza. Superestructura en acero: columnas W, vigas W y viguetas de celosía sobre losa de concreto en lámina colaborante; cubierta en lámina metálica. Cimentación profunda: pilotes de 24" y 30" con dados, zapatas corridas bajo los muros y losas de cimentación bajo el foso |
| **Presupuesto estimado** | $38.500 millones COP |
| **Plazo contractual** | 18 meses |
| **Estado a la fecha del curso** | Diseños estructurales entregados por la consultoría, en revisión de interventoría. El constructor aún no se contrata |

### Alcance del modelo estructural

- Ejes **A a E**, con un eje intermedio **B.1**, en un sentido y **1 a 9** en el otro.
- Columnas de concreto `CC24x24` (24" × 24") del sótano al nivel 1, 13 en total. Columnas de
  acero `W14x109`, `W10x49`, `W18x119`, `W8x31` y una `HSS6x6x5/8` del nivel 1 a la cubierta.
- Vigas de concreto rectangulares bajo el nivel 1; vigas `W` y viguetas `16K6`/`20K6` en los
  niveles superiores.
- Losas: `Concrete 6` en el parqueadero, `Concrete 10` y `Concrete 12"` en el nivel 1, concreto
  sobre lámina colaborante arriba, lámina metálica en cubierta.
- Muros de contención `Concrete 10"` a `Concrete 24"`, 58 tramos.
- Cimentación: 64 pilotes, 13 dados, 9 zapatas corridas y 4 losas de cimentación.
- **Unidades imperiales**: el modelo está en pies y pulgadas, y el anexo exige milímetros.
- Sin marcas: ningún elemento tiene `Marca`. Los identificadores del expediente son los del
  modelo (`ElementId`) y cada elemento trae su `IfcGUID`.

### Cifras del inventario estructural

| Elemento | Cantidad |
|---|---|
| Columnas (13 de concreto en el sótano, 41 de acero) | 54 |
| "Columnas" que no lo son: familia `SC_Reference Column`, sin volumen, en el parapeto | 20 |
| Vigas y viguetas (35 de concreto bajo el nivel 1, el resto en acero) | 942 |
| Losas de entrepiso y cubierta | 27 |
| Tramos de muro de contención | 58 |
| Cimentaciones (64 pilotes, 13 dados, 9 zapatas corridas, 4 losas) | 90 |
| Foso de ascensor | 1 |

---

## 3. Los actores

| Actor | Rol en el caso |
|---|---|
| **ADEP** — Agencia Distrital de Edificaciones Públicas *(ficticia)* | Entidad contratante. Recibe, revisa y custodia la información del proyecto. Es quien va a tener que responder preguntas sobre este edificio durante los próximos 50 años. |
| **Consorcio Páramo** | Consultoría de estudios y diseños. Entrega el modelo federado (estructura, arquitectura e instalaciones) y el paquete documental. El modelo estructural es el que se usa en el módulo. |
| **Interventoría Cóndor** | Revisa entregables, levanta observaciones, aprueba o devuelve. |
| **Constructor** *(fase siguiente)* | Aún no contratado. Va a recibir la información que hoy se está produciendo. |

### Personas del caso

Aparecen en las actas y en los ejercicios. Son ficticias.

- **Paula Cifuentes** — profesional de la Dirección Técnica de la ADEP. Es quien hace la pregunta
  que abre la unidad 1, y más adelante la Gestora de Información del proyecto.
- **Julián Mora** — coordinador BIM del Consorcio Páramo.
- **Rocío Ávila** — directora de la Interventoría Cóndor.

---

## 4. Qué hay en el expediente

| Archivo | Qué contiene | Se usa en |
|---|---|---|
| `caso-edificio-manzana7.md` | Este brief. | Todas |
| `elementos-manzana7.csv` | Export del modelo estructural para la entrega parcial del **sótano y el nivel 1**: 238 registros, las 44 columnas de esos niveles (13 de concreto, 31 de acero), 58 muros, 90 cimentaciones, 10 losas y 35 vigas de concreto. **Los elementos son los del modelo** (identificador, familia, tipo, nivel, eje, material, código, longitud, área, volumen, marca de tipo, comentarios); la resistencia está plantada **a propósito**, con vacíos, `N/D` y `PENDIENTE`, más una fila repetida y la categoría escrita de tres formas. Trae solo las columnas que el módulo usa, **con el mismo nombre que tienen en Revit**. | 1, 3, 4, 5, 6 |
| `pliego-anexo-tecnico-fragmento.md` | Fragmento del Anexo Técnico 7 del contrato, en lenguaje de pliego. Capítulo 4 (requisitos de entrega) y capítulo 5 (coordinación e interferencias). Contiene requisitos extraíbles. | 2, 4 |
| `actas-comite-fragmento.md` | Tres actas de comité de seguimiento (14, 15 y 16). Entre ellas y el anexo hay una contradicción. | 2, 3, 6 |
| `interferencias-manzana7.csv` | Export del informe de coordinación del modelo federado. 31 incidencias, con defectos deliberados. | 4 |
| `cde-listado-manzana7.csv` | Export del contenido del entorno común de datos al 31 de julio de 2025: 22 registros, contenedores y sus revisiones, en los cuatro estados, con concepto de Interventoría y aprobación de publicación. Tiene defectos deliberados. | 3, 5, 6 |
| `historico-costos-edificaciones.csv` | 40 edificaciones públicas anteriores de la entidad, con presupuesto y ejecución real. | 5 |
| `catalogo-reglas-calidad.md` | Catálogo de reglas de calidad sobre el inventario y el informe de interferencias, con la regla de prioridad. Versión 1.0: **no trae la regla de cierre contra la versión vigente**, que se agrega en el giro de la unidad 4. | 4, 6 |
| `anexo-tecnico-7-fragmento.docx` · `actas-comite-14-15-16.docx` · `catalogo-reglas-calidad.docx` | Los tres documentos anteriores en Word, generados desde los `.md`. Son los que se adjuntan a una IA o se cargan en un asistente. | 2, 4, 6 |
| `elementos-manzana7.xlsx` · `interferencias-manzana7.xlsx` · `cde-listado-manzana7.xlsx` · `historico-costos-edificaciones.xlsx` | Los cuatro exports en Excel, con los mismos registros y los mismos defectos que los CSV. | 1, 3, 4, 5, 6 |
| `presentacion-comite-16-entrega-h2.pptx` | Presentación del Consorcio Páramo al comité 16 sobre la entrega parcial H-2, seis láminas. Afirma dos cosas que el export desmiente. | 1, 4 |

**Los defectos de los datos son el material didáctico.** El CSV no está sucio por descuido:
está sucio porque así llegan los exports reales, y porque la mitad de lo que hay que enseñar
es qué le pasa a una IA cuando recibe datos así.

**Los `.md` y los `.csv` son la fuente** y lo que se ve en `doc.html`. Los `.docx`, `.xlsx` y
`.pptx` son copias que produce el mismo script (`generar-expediente.js`, con `ooxml.js`), para que
el expediente se parezca a lo que una persona tiene en su computador: nadie recibe un pliego en
Markdown. Si se corrige un `.md`, hay que volver a generar para que la copia cambie.

---

## 5. Defectos plantados — no corregir

> Esta sección existe para que nadie "limpie" el expediente en un commit de mantenimiento. Cada
> defecto de abajo sostiene una lección concreta. Si se corrigen, la unidad que los usa se queda
> sin material. Los archivos se generan con un script y las cifras del deck salen de ellos.

### Qué es real y qué está plantado

Los exports crudos del modelo están en `revit/` (`pilares.csv`, `muros.csv`, `cimentaciones.csv`,
`suelos.csv`, `vigas.csv`), sacados con el servidor MCP de Revit sobre `Ejemplo estructura
2025.rvt`. De ahí salen, **sin tocar**: el identificador, la familia, el tipo, el nivel, la marca de
ubicación de pilar (que Revit calcula con los dos ejes más cercanos), el material
estructural, el código de clasificación (Uniformat, `Código de montaje`), la longitud, el área y el
volumen en pies y pulgadas, y los campos `Marca de tipo` y `Comentarios`, vacíos salvo la marca de
tipo de los muros. El export del expediente trae **solo esas columnas, con el nombre exacto del parámetro en Revit**
(`Nivel` es la restricción de base en los muros y el nivel de referencia en las vigas): se depuró en la unidad 2,
cuando se vio qué le sirve a una IA de una tabla, y así queda para el resto de las unidades; los
exports crudos de `revit/` conservan todo lo que salió del modelo. Son reales, y son defectos
reales, estos tres: las cuatro losas de cimentación
`FNDN-36` no tienen código; las 31 columnas de acero, los 64 pilotes, los 13 dados y las 35 vigas
de concreto no tienen material estructural asignado (143 elementos); y todo está en unidades
imperiales cuando el anexo exige milímetros.

Está **plantado** por el generador: la columna `Resistencia del concreto` (el modelo no tiene ese
parámetro: el contratista lo agregó como parámetro de proyecto, en MPa), la fila repetida y las
grafías de `Categoría`.

### En `elementos-manzana7.csv`

La propiedad que **no se puede romper**: la pregunta *¿cuántas columnas del sótano y el nivel 1
no tienen resistencia de concreto declarada?* tiene que dar **6, 9, 10 y 37** según el criterio:
solo celdas vacías en las columnas de concreto, contadas por identificador (6); vacíos, `N/D` y
`PENDIENTE` (9); lo mismo contando la fila repetida (10); y sin filtrar por material (37), porque
las 31 columnas de acero no tienen resistencia de concreto que declarar. La lámina de la
instrucción estructurada afirma esos cuatro números.

| Defecto | Dónde | Para qué |
|---|---|---|
| Resistencia ausente en tres codificaciones (vacío, `N/D`, `PENDIENTE`) | 9 columnas de concreto: vacías `606606` (B.1-2), `606596` (B.1-3), `606584` (B.1-4), `606331` (D-8), `711731` (A-6), `607456` (D-2); `N/D` en `606163` (D-5) y `711730` (A-7); `PENDIENTE` en `606268` (D-7). Además dos muros (`587034`, `600852`), dos vigas de concreto (`606873`, `606877`) y una zapata corrida en `N/D` (`671013`) | Obliga a fijar criterio antes de contar |
| 31 columnas de acero con la resistencia vacía | Todas las `W` y la `HSS` del nivel 1 | No es un defecto: es el criterio de material, que sin escribirse da 37 |
| `606163` repetida, fila idéntica | 2 filas | El conteo cambia según se desduplique o no |
| `Categoría` en cuatro formas (`Pilares estructurales`, `PILARES ESTRUCTURALES`, con espacio final, en minúsculas) | 4 filas | Rompe cualquier agrupación sin normalizar |
| Losas de cimentación sin código de clasificación | 4 filas, real | Materializa la observación 2.3 del Acta 16 |
| Material estructural vacío | 143 filas, real | Un export puede parecer completo y no serlo |
| Longitud, área y volumen en pies y pulgadas | Todas las filas, real | El numeral 4.2.2 exige milímetros |

`606596`, eje B.1-3 del sótano, es además la columna de la interferencia `INT-019` y la del giro
de la unidad 6: tiene la resistencia vacía porque esperaba una decisión de reubicación por la
rampa vehicular. El export no dice por qué está vacía: eso solo está en el Acta 16, numeral 2.4.

### En `interferencias-manzana7.csv`

La propiedad que **no se puede romper**: las interferencias de severidad alta o crítica, abiertas,
sobre la versión vigente del modelo y sin repetidos son **exactamente 13**. Con la regla de cierre
escrita, `INT-019` deja de contar como cerrada y el número pasa a **14**. El giro de la unidad 4
afirma esos dos números.

| Defecto | Dónde | Para qué |
|---|---|---|
| `INT-013` repetida, fila idéntica | 2 filas | Sin desduplicar, el conteo da 14 en vez de 13 |
| `version_modelo` mezcla `MOD-FED-v3` y `MOD-FED-v4` | 8 filas en v3 | `INT-014` es una interferencia abierta de severidad alta **sobre un modelo viejo**: sin filtrar por versión vigente el conteo da 14. Es el incumplimiento del numeral 5.6 |
| `INT-019` cerrada sobre `MOD-FED-v3` | 1 fila | `606596` contra la rampa vehicular, severidad alta. El cierre no cumple el numeral 5.5.2: ni contra la versión vigente ni con verificación de la Interventoría |
| `severidad` en tres formas (`Alta`, `ALTA`, `Critica`) | 4 filas | Un filtro por igualdad exacta devuelve 11, no 13. Es el incumplimiento del numeral 4.4.3 |
| `606099` no existe en `elementos-manzana7.csv` | `INT-026` | Referencia huérfana: el export perdió la relación. `INT-017`, `INT-027` e `INT-029` apuntan a elementos del nivel 2, que no entran en la parcial: la regla C-06 solo mira columnas del sótano y el nivel 1 |
| `holgura_mm` vacía en dos incidencias de severidad alta | `INT-021`, `INT-024` | Falta el dato que justifica la severidad |
| `estado` vacío, `Por revisar`, `Cerrado ` con espacio final | `INT-022`, `INT-023`, `INT-025` | Los filtros fallan en silencio |

> La columna `observacion` de este archivo **no delata** los defectos.

### En `cde-listado-manzana7.csv`

La propiedad que **no se puede romper**: la única revisión **publicada** del modelo federado es
`MOD-FED-v4`. Existe una `MOD-FED-v5` más reciente en *Trabajo en curso*. La unidad 3 depende de
que "la más reciente" y "la vigente" sean distintas.

| Defecto | Dónde | Para qué |
|---|---|---|
| Revisión más reciente del modelo en *Trabajo en curso* | `M7-FED-MOD-0001`, `MOD-FED-v5` | Un agente que toma "la última" responde con lo que nadie verificó |
| Dos revisiones del informe de interferencias en *Compartido*, una devuelta y otra pendiente | `M7-COO-INF-0001`, `R01` y `R02` | Ninguna es utilizable como oficial; `R01` es el informe sin versión declarada del Acta 15 |
| Plano publicado sin concepto ni aprobación | `M7-EST-PLN-0012`, `P02` | La aprobación de pasillo: publicado sin firma |
| Archivo sin identificador ni nomenclatura | `Planta sotano final v3 (2).dwg` | El archivo que nadie encuentra |
| Informe cargado por una cuenta de servicio, sin concepto | `M7-GEN-ICM-0002`, `svc-integracion` | El cuarto actor: el compromiso 15-1 sigue abierto |
| El listado del compromiso 16-1 sigue en *Trabajo en curso* | `M7-EST-LST-0001` | Su plazo era de cinco días hábiles desde el 16 de julio |
| El plan de entregas publicado dice 30 de septiembre para H-2 | `M7-GEN-MID-0001`, versión 1.0 | El Acta 16 movió la fecha al 24 de octubre y el plan no se actualizó |
| **Ausencia:** no hay ningún documento del compromiso 15-1 | — | Lo que un agente tiene que poder decir que **no está** |

### En `historico-costos-edificaciones.csv`

Las propiedades que sostienen la unidad 5, calculadas sobre los 37 proyectos terminados:

| Propiedad | Valor |
|---|---|
| Terminados que superaron su presupuesto | 37 de 37 |
| Sobrecosto medio con sótano, frente a sin sótano | 22 % frente a 12 % |
| Correlación entre número de otrosíes y sobrecosto | 0,99 (la fuga de información) |
| Correlación entre área construida y sobrecosto | 0,2 (casi ninguna) |
| Comparables del Manzana 7: con sótano y área de 7.680 a 11.520 m² (±20 % de 9.600) | 7 proyectos (sobrecosto de 17,1 % a 30,2 %) |
| Banda: con 7 casos no se recorta, se toma el rango completo | Entre $45.100 y $50.100 millones sobre un presupuesto de $38.500, y 23 a 26 meses sobre 18 |

Si se rehace el análisis, las cifras del deck tienen que volver a cuadrar con este archivo.

### En `presentacion-comite-16-entrega-h2.pptx`

La presentación dice lo que el contratista quería que el comité oyera. Tres cifras no resisten
el export, y la unidad 1 las usa para mostrar que una IA repite lo que el documento afirma.

| Afirmación | Lámina | Lo que dice el export |
|---|---|---|
| Resistencia del concreto declarada en el 100 % de los elementos principales | 3 | 11 columnas sin resistencia. Es la contradicción que la Interventoría levanta en el Acta 16 |
| 11 interferencias de severidad alta abiertas | 4 | Es el filtro exacto por `Alta` y `Abierta`: deja fuera `ALTA`, `Critica` y la versión del modelo. Con criterio son 13, y 14 con la regla de cierre |
| 45 columnas en el export | 2 | Son filas, no identificadores: `606163` está repetida. Son 44, y solo 13 de concreto |
