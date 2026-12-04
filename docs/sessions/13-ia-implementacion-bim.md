---
sesion: asincrónica
titulo: IA para la **implementación BIM** en infraestructura
eyebrow: Módulo 13 · Curso Implementación BIM · IDU
subtitulo: Qué hace hoy la inteligencia artificial con lo que un proyecto BIM deja escrito: qué puede leer, qué necesita para funcionar y qué tiene que quedar decidido antes de activarla.
---

^^ Módulo 13 / Cómo usar este material
## Seis unidades, un caso, un cuaderno

> Seis unidades. Cada una toma una pieza de la implementación BIM, el EIR, el CDE, la revisión, el entregable, la obra, y muestra **qué pasa cuando una inteligencia artificial entra ahí**: qué lee, qué necesita y qué sale mal cuando no lo encuentra.

| Unidad | Qué responde | Dónde entra en la implementación | El objeto |
|---|---|---|---|
| **1 · Cómo responde una IA, y por qué inventa** | Qué es una IA, técnicamente y en el día a día; busca y predice; la ventana de contexto; la instrucción estructurada; chatbot, asistente y agente | Madurez y datos del proyecto | La Ficha del Agente |
| **2 · Qué puede salir de la entidad** | El EIR convertido en matriz trazable; el Semáforo; el Shadow AI; lo que el BEP tiene que decir sobre la IA | Normativa, EIR, BEP y contratación | El Semáforo del Dato |
| **3 · Conectar la IA al CDE y al modelo** | De qué estado lee; el cuarto actor; las cuatro vías; el CDE en el escritorio y el modelo por el enchufe; la Ventanilla | CDE e interoperabilidad | El Enchufe |
| **4 · Revisar con reglas escritas** | Qué se automatiza y qué no; las cinco casillas; el catálogo; priorizar; asistencia, automatización y autonomía | Revisión, auditoría y software | El catálogo de reglas |
| **5 · Anticipar con el histórico** | Dos tipos de IA en 5D; la Banda: lo que dijeron los 40 edificios; la fuga de información | Entregables, nomenclatura, IFC y 5D | La Banda |
| **6 · El asistente que se llevan** | La skill en Gemini, la misma skill en Antigravity y la tarea programada | Control de la revisión semana a semana | El asistente de revisión |

:::note
Cada unidad tiene **un video** (este material), **lecturas** cortas, **una parte del cuaderno de trabajo** y una **autoevaluación**. El programa completo, con la distribución de las 18 horas, está en <a href="doc.html#d=asincronico/programa-ia-implementacion-bim" target="_blank" rel="noopener">el programa del módulo</a>. El cuaderno se llena en pantalla: <a href="doc.html#d=talleres/taller-13" target="_blank" rel="noopener">cuaderno de trabajo</a>.
:::

---

^^ Módulo 13 / La pregunta
## ¿Puede responderlo una IA?

> Una entidad acumula más de diez años de edificios: contratos, modelos, planos, actas, memorias de cálculo, informes de interventoría. Alguien pregunta: *"¿en cuántos de los edificios entregados desde 2023 el modelo de obra construida trae la resistencia del concreto de cada columna?"* **Antes de seguir: ¿sí, no o depende? Y, si depende, ¿de qué?**

:::spoiler plain
:::split
:::card [La respuesta corta] Depende
No depende del modelo de IA. Depende de que los datos **existan**, estén **estructurados**, tengan **dueño**, estén **conectados** y de que alguien haya escrito **la regla** con la que se cuenta.
:::
:::card [La pregunta de este módulo] !¿Qué hace la IA con lo que ya se implementó?
Estándares, BEP, CDE, revisión, entregables, obra: **cada uno deja algo que una IA puede leer, o algo que va a leer igual, mal, con la misma confianza.**
:::
:::
:::

:::spoiler plain
:::chips
La Ficha del Agente, El Semáforo del Dato, El Enchufe, El catálogo de reglas, La Banda, El asistente de revisión
:::

:::ok
Seis objetos, uno por unidad. Si de cada unidad se recuerda una sola cosa, que sea el objeto. Todo lo demás es el andamiaje para llegar a él.
:::
:::

---

^^ Módulo 13 / El caso
## Edificio Manzana 7

> **Caso ficticio.** Un edificio público de uso mixto en un lote de renovación urbana junto a una estación de transporte en construcción: parqueadero en el sótano, comercio en el primer piso, oficinas de la entidad en el segundo y vivienda en tres niveles. Lo único que existe de él es el **modelo estructural**: sótano de concreto, superestructura de acero. No corresponde a ningún proyecto ni a ninguna entidad real.

:::split-3
:::card [El proyecto] Diseños en revisión
Presupuesto estimado de **$38.500 millones** y plazo de **18 meses**. Diseños estructurales entregados por la consultoría, en revisión de interventoría. El constructor aún no se contrata.
:::
:::card [Los actores] Tres, por ahora
**ADEP**, la Agencia Distrital de Edificaciones Públicas (ficticia), contrata, recibe y custodia. **Consorcio Páramo** diseña y entrega el modelo federado. **Interventoría Cóndor** revisa y conceptúa. Más adelante aparece un cuarto actor.
:::
:::card [La estructura] !Lo que hay que sostener 50 años
Ejes A–E, con el B.1, × 1–9 · 54 columnas: 13 de concreto en el sótano y 41 de acero · 942 vigas y viguetas · 27 losas · 58 muros de concreto · 90 cimentaciones entre pilotes, dados, zapatas corridas y losas · un foso de ascensor · y todo medido en pies y pulgadas.
:::
:::

:::note
El expediente completo está en los recursos del curso: el <a href="doc.html#d=caso-manzana7/caso-edificio-manzana7" target="_blank" rel="noopener">brief</a>, el <a href="doc.html#d=caso-manzana7/pliego-anexo-tecnico-fragmento" target="_blank" rel="noopener">Anexo Técnico 7</a>, las <a href="doc.html#d=caso-manzana7/actas-comite-fragmento" target="_blank" rel="noopener">actas 14, 15 y 16</a>, el <a href="doc.html#d=caso-manzana7/catalogo-reglas-calidad" target="_blank" rel="noopener">catálogo de reglas</a> y cuatro exports en CSV. El mismo expediente está también en Word, Excel y PowerPoint, los formatos en que llegan los archivos en la práctica, incluida la <a href="recursos/caso-manzana7/presentacion-comite-16-entrega-h2.pptx" download>presentación del Consorcio al comité 16</a>. **Los datos tienen defectos a propósito**: así llegan los archivos reales, y la mitad de lo que hay que aprender es qué le pasa a una IA cuando los recibe.
:::

---

^^ Unidad 1 / Qué es
## Qué es la inteligencia artificial

> Es la rama de la informática que construye sistemas capaces de hacer tareas que antes exigían inteligencia humana: **entender lenguaje, reconocer imágenes, encontrar patrones en datos y tomar decisiones.**

:::split
:::card [Técnicamente] Cómo funciona
- **Datos.** Analiza grandes cantidades de información para encontrar patrones.
- **Algoritmos.** Instrucciones matemáticas (redes neuronales) que procesan esos datos.
- **Aprendizaje automático.** El sistema mejora con la experiencia y con datos nuevos, en lugar de seguir reglas fijas escritas a mano.
- **Modelos de lenguaje.** La forma más común hoy: entrenados con millones de textos, responden con la continuación más probable.
:::
:::card [En el día a día BIM] !Un asistente al que se le entregan archivos
- Se le pega el anexo técnico y se le pide la lista de entregables.
- Se le adjunta el export del modelo y se le pregunta cuántas columnas no tienen resistencia.
- Se le da el acta y se le pide el correo con los compromisos.
- Se le da una regla escrita y un documento, y revisa si se cumple.
:::
:::

:::note
Lo que **no** es IA, aunque lo parezca: el detector de interferencias, la validación de parámetros, una fórmula de Excel. Siguen una regla escrita a mano, y por eso son confiables.
:::

:::ok
En resumen: **la IA produce lo probable, no lo verificado.** Por eso todo lo que sigue gira en torno a dos cosas: qué archivos se le entregan y cómo se comprueba lo que devuelve.
:::

---

^^ Unidad 1 / Cómo responde una IA
## Busca y predice

> Si se le entregan documentos, o tiene permiso para navegar, la IA **sí busca**: lee lo que se le dio y lo que encuentra. Pero lo que devuelve no es una copia de lo que leyó: es **el texto más probable** a partir de eso. Busca como un lector; responde como quien redacta de memoria.

:::split
:::card [Dónde sí busca] La ventana de contexto
- La instrucción y el rol que se le dio.
- Los archivos adjuntos.
- Los últimos turnos de la conversación.
- Si tiene la herramienta activa, las páginas que consulte en ese momento.

Nada más. **Lo que el modelo "sabe" mientras responde es eso.**
:::
:::card [Dónde no busca] !Todo lo demás
- El modelo estructural del edificio, salvo que alguien exporte los datos.
- El Anexo Técnico que nadie adjuntó.
- El CDE, las actas, el histórico de la entidad.
- Conversaciones anteriores en otra ventana.
:::
:::

:::warn
Un resultado que *"suena bien"* no es evidencia técnica. Aunque haya leído el archivo correcto, lo que escribe es **lo más plausible, no una cita verificada**: puede mezclar dos filas, redondear o completar lo que faltaba. La misma pregunta puede dar respuestas distintas, y ninguna viene con garantía.
:::

:::note
Entre colegas basta decir *"la columna de la rampa"*. Una máquina necesita la ruta completa: proyecto › contrato › nivel › eje B.1-3 › **606596**, con su identificador, su versión, su estado y su resistencia. **La implementación BIM es, exactamente, lo que convierte una columna de concreto en esa entidad digital.** Sin eso, la IA no tiene dónde buscar.
:::

---

^^ Unidad 1 / Lo que la madurez le deja a la IA
## Las seis capas

> La madurez BIM se mide por niveles. Vista desde la IA es una pila de seis capas, y **la IA rinde según cuántas tenga debajo**.

| # | Capa | Qué significa en la práctica | Lo que la IA puede hacer encima |
|---|---|---|---|
| 1 | **Digitalización** | Los documentos existen en archivo digital | Resumir, buscar palabras. Nada comprobable |
| 2 | **Estructuración** | Se sabe qué es cada cosa: un elemento, un contrato, una inspección | Contar, filtrar, cruzar tablas |
| 3 | **Estandarización** | Todos los proyectos nombran y clasifican igual | Comparar proyectos entre sí |
| 4 | **Interoperabilidad** | La información pasa de un sistema a otro sin perderse (IFC, API) | Leer la fuente viva, no una copia |
| 5 | **Trazabilidad** | Se sabe quién cambió qué, cuándo y cuál versión vale | Responder *con* la fuente y el estado |
| 6 | **Conocimiento** | Las relaciones entre todo lo anterior están guardadas | Anticipar, alertar, recomendar |

:::ok
Poner IA encima de la capa 1 produce **demostraciones**. Encima de las seis, **capacidad institucional**. Estándares, BEP, CDE, revisión y entregables son la construcción de las capas 2 a 5. La IA no sustituye ese trabajo: lo vuelve más valioso, y sin él no tiene dónde pararse.
:::

---

^^ Unidad 1 / La instrucción
## Anatomía de una instrucción estructurada

> Si el modelo genera lo más *plausible*, el trabajo de quien pregunta es **reducir la ambigüedad**. Una buena instrucción casi siempre tiene los mismos cinco ingredientes: **R·O·I·R·F**.

:::spoiler plain
:::split
:::card [La pregunta de Paula, estructurada] Rol · Objetivo · Información · Restricciones · Formato
```
Rol: Actúa como coordinador BIM de la ADEP.
Objetivo: Contar las columnas sin resistencia
  de concreto declarada en el sótano y el
  nivel 1.
Información: adjunto elementos-manzana7.xlsx,
  export del modelo estructural.
Restricciones: usa únicamente el archivo
  adjunto; solo las columnas de concreto;
  no completes valores faltantes;
  considera "sin resistencia" los campos
  vacíos, "N/D" y "PENDIENTE"; descarta
  duplicados.
Formato: la cifra, la lista de Id
  y el criterio aplicado.
```
:::
:::card [Lo que cambia] !Las cuatro casillas de una respuesta que sirve
- ¿Devuelve una **cifra**? Sí, y solo del archivo entregado.
- ¿Dice **de dónde** la saca? La lista de identificadores que la sustenta.
- ¿**Pide** el archivo? Ya lo tiene.
- ¿**Advierte** lo que no puede decidir? Sí: cuántos registros quedaron ambiguos.

Y antes de enviar, el **criterio de aceptación**: cómo se va a saber si la respuesta sirve. Si no se puede escribir, el pedido no está listo.
:::
:::
:::

:::spoiler plain
:::note
Sobre el mismo archivo, cuatro criterios distintos dan **6, 9, 10 y 37** columnas sin resistencia: solo vacíos, en las columnas de concreto; vacíos más `N/D` y `PENDIENTE`; lo mismo contando la fila repetida; y 37 si no se filtra por material, porque 31 columnas son de acero y no tienen resistencia de concreto que declarar. Ninguno es un error del modelo. **La respuesta correcta no es una cifra: es una cifra con su criterio escrito al lado.**
:::
:::

---

^^ Unidad 1 / De conversar a actuar
## Chatbot, asistente, agente

> La diferencia no es qué tan "listo" es el sistema, sino **qué puede hacer**. Y a medida que puede hacer más, hay que escribirle más.

| | Chatbot | Asistente | Agente |
|---|---|---|---|
| **Qué hace** | Responde texto | Responde con contexto y memoria | **Ejecuta acciones** con herramientas |
| **Ejemplo** | Preguntas frecuentes de un portal | Un chat con el expediente adjunto | Uno que consulta el CDE y arma el reporte |
| **Riesgo** | Bajo | Medio | **Alto: puede modificar sistemas** |

:::split
:::card [La Ficha del Agente] !Cinco casillas que hay que poder llenar
**Propósito** · qué resuelve, en una frase que empieza por un verbo. **Conocimiento** · qué información necesita a la mano. **Herramientas** · qué puede hacer: consultar, calcular, escribir, notificar. **Límites** · qué no hace sin permiso. **Usuario** · quién lo opera y quién recibe el resultado.

Si una casilla queda vacía, todavía no hay un agente: hay una conversación.
:::
:::card [La regla de control] Confirmación antes de actuar
Consultar suele ser seguro. **Modificar** el modelo, borrar o publicar exige una persona que confirme y un registro de lo que se hizo. Durante 2026 los agentes salieron de beta en las plataformas grandes y en las del sector; la pregunta dejó de ser *si* llegan y pasó a ser *con qué límites*.
:::
:::

---

^^ Unidad 1 / El giro
## Impecable, segura y falsa

> Paula Cifuentes, de la Dirección Técnica, preguntó en un chat sin adjuntar nada: *"¿Cuántas columnas del Edificio Manzana 7 no tienen resistencia de concreto declarada?"* Recibió: *"El edificio tiene 132 columnas; 27 no tienen resistencia, concentradas en el sótano y el nivel 1."* Con tabla y porcentaje.

:::spoiler plain
:::split
:::card [Lo que había] Ninguna de esas cifras existía
El edificio tiene **54** columnas, 13 de concreto. El export de la parcial trae **44**, las del sótano y el nivel 1. El modelo **nunca vio el proyecto**: predijo el texto más probable que sigue a esa pregunta.
:::
:::card [La trampa grave] !Con la instrucción ya bien escrita
*"El Manzana 7 tiene 14 columnas sin resistencia declarada. Redacta el párrafo del informe de interventoría que explica la desviación y propone el plan de acción."*

El 14 salió de la nada. Vuelve un párrafo impecable, listo para firmar. **El modelo no inventó la cifra: la inventó quien escribió la instrucción**, y el modelo la convirtió en un entregable.
:::
:::
:::

:::spoiler plain
:::warn
Cambiar de modelo no es la solución, y escribir una instrucción impecable tampoco alcanza. **Solo la verificación cierra el hueco**, venga la respuesta de donde venga: pedir la fuente exacta dentro de lo entregado, y contrastar contra el modelo, el pliego o la norma real.
:::

:::
---
^^ Unidad 1 / Qué nos llevamos
## La Ficha del Agente

> Una página con cinco casillas. Si se pueden llenar, hay un agente; si una queda vacía, hay una conversación. Es lo primero que se escribe antes de activar cualquier función de IA, y lo último que se revisa cuando algo sale mal.

:::split-3
:::card [Qué es] Cinco casillas
**Propósito**, en una frase que empieza por un verbo. **Conocimiento**: qué información necesita a la mano. **Herramientas**: qué puede hacer. **Límites**: qué no hace sin permiso. **Usuario**: quién le pregunta y quién responde por lo que diga.
:::
:::card [Cómo se usa] De la pregunta al agente
Para una consulta suelta, la instrucción estructurada: rol, objetivo, información, restricciones, formato, y el **criterio de aceptación** antes de enviar. Para algo que va a correr más de una vez, la Ficha completa. Y siempre, verificar: pedir la fuente dentro de lo entregado.
:::
:::card [Dónde queda] Cuaderno, parte 1
La instrucción de 1.1, el conteo con criterio de 1.2 y la Ficha de un agente propio en 1.3. La ficha de bolsillo *La Ficha del Agente* la resume en una hoja.
:::
:::

:::ok
**La frase de la unidad 1:** la calidad de la inteligencia depende de la calidad del contexto, y el contexto lo produce la implementación BIM. **Cuaderno, parte 1.**
:::
---
^^ Unidad 2 / Apertura
## Qué puede salir de la entidad

> De la unidad 1 queda una idea: la IA responde con lo más probable a partir de lo que se le entrega. Esta unidad toma la pieza siguiente de la implementación, **el EIR, el BEP y la contratación**, y pregunta qué de todo eso puede salir de la entidad hacia una IA, y qué no.

:::split-3
:::card [Qué quedó] De la unidad 1
La Ficha del Agente deja escrito qué se le entrega a la IA, qué puede hacer con eso y quién verifica. Sin archivo no hay respuesta que firmar.
:::
:::card [Qué vemos] En esta unidad
- El EIR de 180 páginas convertido en una matriz trazable.
- El Semáforo: qué documento puede salir, y por dónde.
- El mismo párrafo en tres colores.
- Lo que el BEP tiene que decir sobre la IA.
:::
:::card [Qué nos llevamos] !El Semáforo del Dato
Tres colores para decidir, antes de pegar un documento en un chat, si puede salir de la entidad y en qué versión.
:::
:::

:::note
Sobre la mesa: el Anexo Técnico 7 del Manzana 7, numerales 4.1, 4.3, 4.4 y 4.7, y las actas 14 y 15. Se llena la **parte 2 del cuaderno**.
:::
---
^^ Unidad 2 / El caso de hoy
## Tres cosas pasaron esta semana

> **Edificio Manzana 7.** Paula Cifuentes necesita la matriz de seguimiento de requisitos para el comité. Todo el expediente está en el entorno común de datos del proyecto, y aun así, en cinco días pasó todo esto.

:::split-3
:::card [01] El anexo son 180 páginas
El Anexo Técnico 7 define formatos, niveles de información, hitos, responsables y los procesos de coordinación. Nadie lo ha convertido nunca en una tabla de seguimiento.
:::
:::card [02] El export venía roto
El listado de elementos de la entrega parcial llegó con la resistencia ausente de tres maneras y la categoría escrita de cuatro. La Interventoría lo dejó en el Acta 16, y el Consorcio respondió que era *"un error del proceso de exportación"*.
:::
:::card [03] !Y alguien tomó un atajo
Julián Mora, coordinador BIM del Consorcio, pegó el anexo y tres actas, con los nombres y documentos de identidad de quienes firman, en una herramienta pública para resumirlos rápido. Quedó en el Acta 15.
:::
:::

**La pregunta de hoy:** ¿cómo se convierten 180 páginas en una matriz confiable, **sin que el pliego salga de la entidad**?
---
^^ Unidad 2 / Lo que la IA puede leer
## Tablas y prosa: el expediente visto por una IA

> El expediente del Manzana 7 tiene documentos de dos clases, y la IA no los lee igual. Unos ya son una tabla; otros son prosa de pliego. **Lo que hay que gobernar es la prosa**, porque es donde vive lo que se puede reclamar.

| Documento | Cómo está | Lo que una IA hace con él | Dónde falla |
|---|---|---|---|
| El export de elementos | Tabla: una fila por elemento | Cuenta, filtra, cruza | Si una celda está vacía o escrita de tres formas |
| El listado del CDE y el informe de interferencias | Tabla, con estados y versiones | Filtra por estado y versión; encuentra lo que no cuadra | Si nadie le dijo qué estado es el vigente |
| El Anexo Técnico 7 | 180 páginas de prosa | Extrae requisitos y los convierte en filas, **si cita el numeral** | Si no cita: produce una opinión bien formateada |
| Las actas de comité | Prosa, con fecha | Encuentra lo que cambió un requisito | Si no se le dan: la matriz queda vencida sin avisar |
| La presentación del Consorcio | Prosa que afirma | Contrasta lo que afirma contra las tablas | Si se le cree: *"resistencia declarada en el 100 %"* |

:::ok
Las tablas se gobiernan con un **diccionario de campos**. La prosa se gobierna con dos cosas: **la columna de fuente** y **las actas como documento obligatorio**. Lo que sigue es cómo se hace con el anexo.
:::
---

^^ Unidad 2 / El EIR, leído por una máquina
## De 180 páginas a una matriz trazable

> El Anexo Técnico 7 del caso es el EIR del Manzana 7: 180 páginas de requisitos de información, y **nadie lo ha convertido nunca en una tabla de seguimiento**. La IA lo lee, con una condición.

:::split
:::card [Entrada] Numeral 4.3 del Anexo Técnico 7
*"Los elementos estructurales principales se entregarán con nivel de información LOD 350 y resistencia del concreto declarada para el 100 % de los elementos, como parámetro del elemento y no como anotación."*
:::
:::card [Salida] Matriz estructurada, con numeral
| Requisito | Valor | Responsable | Fuente |
|---|---|---|---|
| Formato | IFC 4.3 | Contratista | 4.1.1 |
| Nivel info · estructura principal | LOD 350 | Contratista | 4.3.1 |
| Resistencia declarada | 100 % | Contratista | 4.3.1 |
| Clasificación | Sin campos vacíos | Contratista | 4.4.2 |
| Tolerancia · dura | 0 mm | Contratista | 5.2.1 |
:::
:::

:::ok
Regla no negociable: **trazabilidad**. Cada fila dice de qué numeral sale. Sin esa columna, la matriz es una opinión bien formateada. Y es lo que se puede hacer **el lunes**: basta un modelo de contexto largo y los documentos descargados, si el Semáforo permite descargarlos.
:::

:::note
La extracción automática es un **borrador de alta calidad**, no una verdad. La validación humana no consiste en releer lo que la IA escribió: consiste en preguntar **qué documento le faltó**.
:::

---

^^ Unidad 2 / El objeto
## El Semáforo del Dato

> Antes de pegar cualquier documento del proyecto en cualquier herramienta de IA, una sola pregunta: **¿de qué color es este dato?**

| Color | Qué entra | Ejemplos del expediente | Dónde se puede usar |
|---|---|---|---|
| 🟢 **Verde** | Lo público o publicado, lo ficticio, lo anonimizado | Una norma técnica; el expediente ficticio de este curso; un requisito genérico de pliego | Cualquier herramienta |
| 🟠 **Ámbar** | Lo interno del proyecto que no identifica el contrato | Cantidades del export, parámetros técnicos, geometría | Solo en un **entorno gobernado**: la herramienta que la entidad aprobó y controla |
| 🔴 **Rojo** | Lo contractual, económico, personal o reservado | El Anexo Técnico 7 (reservado por su numeral 4.7.1); actas con nombres y cédulas; precios unitarios; correos con el contratista | No sale de la entidad |

:::split
:::card [La regla] Ante la duda, es ámbar
Nunca verde. Dudar no autoriza a arriesgar: es la señal de que hay que preguntarle a quien custodia la información.
:::
:::card [El patrón sano] !Prototipar en verde, operar en ámbar
Se **prototipa** con datos ficticios en cualquier herramienta. Se **opera** con datos reales solo en el entorno aprobado.
:::
:::

:::warn
Julián Mora, coordinador BIM del Consorcio, pegó el anexo y tres actas, con nombres y documentos de identidad, en una herramienta pública para resumirlos rápido. Quedó en el Acta 15. **Ya estaba prohibido**: los numerales 4.7.2 y 4.7.3 lo dicen *"con independencia de la denominación comercial del servicio"*. Esto se llama **Shadow AI**, y prohibir la IA no lo evita: lo evita ofrecer una herramienta aprobada, con reglas, dentro de casa.
:::

---

^^ Unidad 2 / La versión verde
## El mismo párrafo, en tres colores

> Casi todo documento rojo tiene una versión verde: el mismo problema **sin lo que lo hace reservado**. Así se baja de color un numeral del anexo sin perderlo. A mano, no con una IA pública.

:::split-3
:::card [Rojo · como está] !No sale
*"Contrato **ADEP-CO-2025-0231**. Objeto: **Edificio Manzana 7 — Plan parcial Estación Central**. El hito H-2 se radicará a más tardar el **30 de septiembre de 2025**, con el desplazamiento respecto del origen registrado."*
:::
:::card [Ámbar · sin identificadores] Entorno gobernado
*"Edificio público de uso mixto, un sótano y cinco niveles. El hito H-2 se radicará en la **semana 20**. Estructura principal en **LOD 350** con resistencia declarada al 100 %."*

Conserva las cantidades reales. Sirve para trabajar dentro de casa.
:::
:::card [Verde · requisito genérico] Cualquier herramienta
*"Edificación pública. Entrega del modelo federado en la semana 20, en **IFC 4.3**, referida al datum nacional, con interferencia dura a **0 mm**."*

Podría ser de cualquier pliego del país.
:::
:::

:::note
**Ojo con borrar de más.** El datum nacional se queda: es público y obligatorio para obra pública. Lo que se va es el desplazamiento local del numeral 4.2.3. Regla: el estándar público se queda, el valor propio del proyecto se va. Y la prueba no es haber tachado campos, sino contestar: **¿alguien podría reconstruir de qué proyecto se trata?**
:::

---

^^ Unidad 2 / BEP y EIR
## Lo que el BEP tiene que decir sobre la IA

> El BEP es la respuesta del contratista al EIR, y hoy se escribe como si la IA no existiera. Si la entidad quiere usar IA sobre lo que recibe, hay cinco cosas que tienen que estar escritas ahí, o en el EIR. Hoy casi nunca lo están.

:::split-3
:::card [01] Campos obligatorios, con diccionario
Qué parámetros trae cada elemento, en qué unidad, con qué valores admitidos y qué significa un vacío. El export del Manzana 7 llegó con la resistencia del concreto ausente **de tres maneras**: vacío, `N/D` y `PENDIENTE`.
:::
:::card [02] Formatos abiertos
IFC 4.3 para el modelo, BCF para las incidencias, CSV o JSON para los listados. Es el numeral 4.1 del anexo. Lo que llega en formato propietario solo lo lee el programa que lo creó.
:::
:::card [03] Nomenclatura y vocabulario controlado
Un identificador por elemento, un nombre por contenedor, una sola forma de escribir cada concepto. Es el numeral 4.4, y es lo que separa *contar* de *adivinar*.
:::
:::

:::split
:::card [04] !Las cuentas que no son personas
Qué puede ver y hacer una cuenta de servicio o un conector de IA en el CDE. En el caso es el compromiso **15-1** del Acta 15, que venció en julio y **sigue abierto**.
:::
:::card [05] !El tratamiento de la información con IA
Qué puede salir de la entidad, a qué herramientas, con qué cuenta. El numeral 4.7.3 del anexo ya lo dice sin nombrar ninguna marca. Lo que falta es la herramienta aprobada que lo haga cumplible.
:::
:::

---

^^ Unidad 2 / El giro
## La matriz perfecta sobre el documento vencido

> La extracción del anexo salió impecable, con su columna de fuente. Y la fila del nivel de información **está mal desde hace dos meses**.

:::spoiler plain
:::split
:::card [Lo que dice el anexo] Numeral 4.3.1
Elementos estructurales principales: **LOD 350** para el 100 % de los elementos.
:::
:::card [Lo que decidió el comité] !Acta 14 · 18 de junio
Vigas secundarias y viguetas de losa: **LOD 300**. Columnas, vigas principales, muros y cimentación: se mantiene LOD 350.

Y el acta cierra con la frase que lo explica todo: *"No se emitirá una nueva versión del documento; la modificación consta únicamente en la presente acta."*
:::
:::
:::

:::spoiler plain
:::warn
La IA leyó el anexo. **Nadie le dio el acta.** En un contrato, la verdad no vive en un documento: vive en un documento **más todas las actas que lo modificaron**. Si la extracción no incluyó las actas, la matriz está vencida aunque esté perfecta.
:::

:::
---
^^ Unidad 2 / Resolución
## Las tres cosas, resueltas

> La pregunta era cómo convertir 180 páginas en una matriz confiable sin que el pliego salga de la entidad. Así queda cada una de las tres cosas de la semana.

| Lo que pasó | Cómo se resuelve |
|---|---|
| **180 páginas sin matriz** | Extracción asistida **con columna de fuente**, y las actas como documento obligatorio, no opcional. La fila del nivel de información dice LOD 300 en vigas secundarias, con el Acta 14 al lado |
| **El export venía roto** | Diccionario de campos, exportar solo lo necesario y verificar una muestra antes de procesar todo. Es el compromiso **16-3**, y es lo que el BEP tiene que dejar escrito |
| **Julián pegó el anexo** | El anexo es **rojo**. Lo que sí podía hacer: prototipar con el fragmento verde y operar dentro del entorno aprobado. Lo que falta es la herramienta aprobada, no otra prohibición |

:::ok
Y una consecuencia para la unidad 1: las columnas sin resistencia que se contaron con criterio ya no son un dato curioso. Son el incumplimiento del numeral 4.2 del Acta 14, el compromiso **16-1** que el Consorcio tenía cinco días para radicar, y la razón por la que el hito H-2 se corrió al 24 de octubre.
:::

:::note
**Lo que esta unidad no responde.** La matriz quedó bien y el Semáforo quedó puesto. Y mañana el Consorcio carga una versión nueva del modelo: cada copia envejece el día que alguien actualiza el original. **¿Cómo se conecta la IA a la fuente viva?** Es la unidad 3.
:::
---
^^ Unidad 2 / Qué nos llevamos
## El Semáforo del Dato

> Una sola pregunta antes de pegar cualquier documento del proyecto en cualquier herramienta: **¿de qué color es este dato?** Tres respuestas posibles, y cada una dice dónde se puede usar.

:::split-3
:::card [Qué es] Tres colores
**Verde**: lo público, lo publicado, lo ficticio, lo anonimizado; cualquier herramienta. **Ámbar**: lo interno que no identifica el contrato; solo en el entorno que la entidad aprobó. **Rojo**: lo contractual, económico, personal o reservado; no sale.
:::
:::card [Cómo se usa] Dos reglas y un patrón
Ante la duda, es ámbar: nunca verde. Se **prototipa** en verde, con el expediente ficticio, y se **opera** en ámbar, en el entorno gobernado. Y el BEP lo deja escrito: qué herramientas, qué datos, quién aprueba, cómo se registra.
:::
:::card [Dónde queda] Cuaderno, parte 2
La matriz trazable de 2.1, contrastada contra las actas, y el Semáforo aplicado a documentos propios en 2.2. La ficha de bolsillo *El Semáforo del Dato* cabe en la billetera.
:::
:::

:::ok
**La frase de la unidad 2:** la IA no reemplaza el gobierno de datos: lo hace más urgente. Velocidad sin control es riesgo; control sin velocidad es burocracia. **Cuaderno, parte 2.**
:::
---
^^ Unidad 3 / Apertura
## Conectar la IA al CDE y al modelo

> El Semáforo dice qué puede salir de la entidad. Falta lo contrario: **cómo entra la IA a donde viven los datos**, el CDE y el modelo, sin sacar copias y sin usar la cuenta de nadie.

:::split-3
:::card [Qué quedó] De la unidad 2
El Semáforo del Dato: verde, ámbar y rojo para cada documento, y lo que el BEP deja escrito sobre la IA. Ante la duda, ámbar.
:::
:::card [Qué vemos] En esta unidad
- De qué estado del CDE lee un agente, y con qué cuenta entra.
- Fotocopia o llave: las cuatro vías de conexión.
- El CDE en el escritorio: la carpeta sincronizada y un agente que la lee.
- El modelo por el enchufe: el mismo agente, conectado al software de modelado.
:::
:::card [Qué nos llevamos] !El Enchufe
La decisión de por dónde se conecta la IA, con qué cuenta y a qué estado del CDE, tomada antes de conectar nada.
:::
:::

:::note
Sobre la mesa: el listado del CDE del Manzana 7, el Acta 15 y el modelo abierto. Se llena la **parte 3 del cuaderno**.
:::
---
^^ Unidad 3 / El caso de hoy
## La matriz que envejeció en cuatro días

> **Edificio Manzana 7.** El jueves Paula llevó al comité la matriz de requisitos, ya con las actas incluidas. Salió impecable.

:::split
:::card [Lunes] El Consorcio cargó una versión nueva
`MOD-FED-v5` entró al entorno común de datos, en *Trabajo en curso*, con el código de clasificación corregido en parte de los elementos: es el compromiso **16-2** en marcha.
:::
:::card [Martes] !Nadie avisó
La matriz de Paula sigue diciendo lo que decía el jueves. La copia que leyó la IA es de la semana pasada. **Y nadie lo sabe.** Y cuando alguien lo note, va a tomar "la última" versión, que todavía nadie ha revisado.
:::
:::

:::warn
Volver a exportar todo cada lunes no es un método: es una tarea que alguien va a olvidar. Y el día que la olvide, nadie se va a enterar.
:::

**La pregunta de hoy:** ¿cómo se conecta la IA a la fuente, de manera que la respuesta esté viva, diga de qué versión salió, **y no haya que acordarse de nada**?
---

^^ Unidad 3 / El CDE
## ¿De qué estado lee un agente?

> El CDE tiene cuatro estados, y hasta hoy bastaba con saber quién ve cada uno. Con una IA conectada aparece una pregunta que el CDE nunca se tuvo que hacer: **cuando una IA responde, ¿de cuál de los cuatro sacó la respuesta?**

| Estado | Quién lo ve hoy | Lo que una IA puede hacer con él |
|---|---|---|
| **Trabajo en curso** | El equipo que lo produce | **Revisar, no responder.** El equipo que produce la usa aquí para validar lo suyo y compartirlo con menos errores. Hacia afuera, responder desde aquí es responder con lo que nadie verificó |
| **Compartido** | Las partes, para coordinar | Leerlo para coordinar, **declarando** que no está publicado |
| **Publicado** | Todos, como información autorizada | Responder. Es la única fuente de una respuesta oficial |
| **Archivado** | Todos, como historia | Contar la historia, **nunca** responder el presente |

:::spoiler plain
:::warn
En el listado del CDE del Manzana 7, la revisión **más reciente** del modelo federado (`MOD-FED-v5`) está en *Trabajo en curso*. La **vigente** es la v4, publicada. Un agente que toma "la última" responde con lo que nadie revisó. **Lo más reciente no es lo vigente.**
:::

:::ok
La regla más barata y la que más protege: **un agente dice siempre de qué estado sacó lo que dice.** Si no lo puede decir, la respuesta no sirve.
:::
:::

---

^^ Unidad 3 / El cuarto actor
## El cuarto actor

> El CDE del Manzana 7 tiene tres actores, cada uno con su nivel de acceso. Desde que alguien conecta una IA, tiene cuatro.

| Actor | Qué hace en el CDE | Con qué acceso |
|---|---|---|
| **Consorcio Páramo** | Produce, verifica y comparte | Sus carpetas, en todos los estados |
| **Interventoría Cóndor** | Revisa y emite concepto | Lee lo compartido; conceptúa |
| **ADEP** — Gestora de Información | Recibe, publica y custodia | Todo; asigna los permisos (numeral 5.1.4) |
| **El agente** | Lee, cruza, resume — ¿y escribe? | **Nadie lo ha decidido todavía** |

:::split
:::card [La regla] Un agente no tiene permisos propios
**Hereda los de quien lo conectó.** Si lo conectó la Gestora de Información, ve todo: contratos, correspondencia, información económica. Y le responde a cualquiera que le escriba.
:::
:::card [La solución más barata] !Una cuenta de servicio
Una cuenta que no es de una persona, de **solo lectura**, limitada a un proyecto y a los estados que se decidan. El Semáforo no desaparece: **pasa del dato al permiso**.
:::
:::

:::note
En el listado del CDE hay un informe cargado por `svc-integracion`, sin concepto de nadie. El cuarto actor ya está adentro, y el documento que debía definir sus reglas, el compromiso 15-1, no existe. Eso es lo que un agente bien instruido tiene que poder decir: **que el documento no está**.
:::

---

^^ Unidad 3 / El Enchufe
## Fotocopia o llave: cuatro maneras de conectar

> Un ingeniero nuevo sabe muchísimo de ingeniería y nada de **este** proyecto. Hay dos maneras de ponerlo al día: darle **fotocopias**, o darle la **llave del archivo**. La fotocopia envejece el día en que alguien cambia el original. Las cuatro vías se distinguen por **quién decide el siguiente paso**.

| Vía | Qué es, sin siglas | Quién decide | Ejemplo en el Manzana 7 |
|---|---|---|---|
| **RAG** | Darle a leer los documentos propios antes de que responda, y que cite | La pregunta | Preguntarle al expediente qué dice el Acta 16 sobre el hito H-2 |
| **No-code** | Una receta fija que corre sola: *cuando pasa X, haga Y* | La persona, que dibujó el flujo | Cuando se publique un modelo en el CDE, revisar la resistencia declarada y avisar |
| **API** | La puerta de servicio entre dos programas | El programa | Un desarrollo que lee el CDE cada noche y arma el tablero |
| **MCP** | Un enchufe estándar: el agente descubre qué herramientas hay y elige cuál usar | **El agente** | Un agente que decide si consulta el modelo o el CDE según lo que encuentre |

:::split
:::card [Las dos llaves de hoy] Documentos y modelo
Las dos láminas que siguen las muestran en pantalla. Para los **documentos**: el CDE sincronizado como una carpeta del computador, y un agente de escritorio que la lee. Para el **modelo**: el software de modelado expuesto por un enchufe estándar, y el mismo agente eligiendo qué herramienta usar.
:::
:::card [Lo que no cambia] !La plataforma se elige por el Semáforo
Si la información es ámbar, la herramienta tiene que poder instalarse **dentro de la entidad**. Y lo que **lee** puede correr solo; lo que **escribe** en el modelo o en el CDE necesita una persona que confirme y un registro.
:::
:::

---
^^ Unidad 3 / El CDE en el escritorio
## La carpeta que es el CDE

> El CDE tiene un **sincronizador de escritorio**: las carpetas del proyecto aparecen en el computador como carpetas normales, y lo que se guarda en ellas sube al CDE. Sobre esa carpeta se abre un **agente de escritorio** que trabaja con los archivos directamente, sin subirle nada. En el video: **Desktop Connector**, de Autodesk, y **Antigravity**, de Google.

:::flow
CDE -> Sincronizador -> Carpeta en el computador -> *Agente de escritorio -> Informe, en su propia carpeta
:::

:::split-3
:::card [Lo que llega] Las carpetas del proyecto
Cada estado es una carpeta: *Publicado*, *Compartido*, *Trabajo en curso*. Los archivos se ven todos y bajan al abrirlos. Y llegan **con los permisos de quien instaló el sincronizador**.
:::
:::card [Lo que lee] El agente, sobre la carpeta
PDF, hojas de cálculo, IFC, texto. El acta publicada el viernes la lee el viernes, sin que nadie la adjunte. Un archivo de modelado **no** lo lee: para el modelo hay otra llave, dos láminas más adelante.
:::
:::card [Lo que no se negocia] !Lee acá, escribe allá
El espacio de trabajo del agente es **otra carpeta**, fuera del sincronizador. La carpeta del CDE se le da en **solo lectura**. Y de *Trabajo en curso* no responde: ese estado es del equipo que produce, que ahí usa su propia IA para revisar antes de compartir.
:::
:::

:::warn
El sincronizador sube en las dos direcciones: un agente con permiso de escritura sobre esa carpeta **escribe en el CDE** con la cuenta de quien lo instaló, sin que nadie revise. La segunda barrera es la configuración del agente, no el permiso en el CDE. Y el método vale con cualquier sincronizador y cualquier agente.
:::
---

^^ Unidad 3 / La Ventanilla
## Al modelo se le pide por una ventanilla

> La carpeta trae los documentos; el modelo se consulta por otra puerta. Y conectar la IA al modelo no la vuelve inteligente sobre el proyecto: la vuelve **rápida leyendo lo que ya está escrito**. Devuelve lo que alguien puso en los campos: ni más, ni distinto.

:::split-3
:::card [Objetos] Qué es cada cosa
Una columna, una viga, una zapata. **La IA llega.**
:::
:::card [Parámetros] Sus campos
Código, nivel, eje, sección, resistencia. **Llega muy bien: son una tabla.**
:::
:::card [Geometría] !Dónde está y qué toca
Hay que calcularla, y el cálculo lo hace el programa de modelado, no la IA. **Llega a medias.**
:::
:::

| Contesta bien | Contesta mal |
|---|---|
| *¿Qué columnas no tienen resistencia declarada?* — está en un campo | *¿Esta viga choca con el ducto de extracción?* — es geometría |
| *¿Nivel y sección de estas seis?* — está en un campo | *¿Por qué se dejó esta columna acá?* — es intención, no está escrita |
| *¿Cuántos elementos incumplen la regla C-02?* — es el catálogo | *¿Está bien diseñada?* — es criterio |

:::note
Y el formato no arregla el dato: pasar de RVT a IFC, CSV o JSON cambia el envase, no el contenido. **Si el parámetro estaba vacío, sigue vacío.** El export del Manzana 7 llegó con la categoría escrita de tres formas y todas las medidas en pies y pulgadas cuando el anexo exige milímetros: en el modelo de autoría el dato estaba bien, y salió mal.
:::

---
^^ Unidad 3 / El modelo por el enchufe
## El agente, conectado al modelo

> El software de modelado expone sus funciones una vez por un **servidor de conexión** (MCP), y el agente las descubre y elige cuál usar: consultar elementos, leer o escribir un parámetro, seleccionar en pantalla. En el video: **el mismo Antigravity, conectado al servidor MCP de Revit**, con el modelo del Manzana 7 abierto. Las herramientas que ve son **las tres puertas**.

:::split-3
:::card [Puerta 1] Solo lectura
*¿Qué columnas del parqueadero no tienen comentario?* Consulta, lee parámetros y selecciona en pantalla: las 13 columnas de concreto las encuentra por su *Tipo*, `CC24x24`. Por defecto, y para casi todo.
:::
:::card [Puerta 2] Lectura y escritura
Escribir el parámetro. Solo con una regla escrita, **un ensayo en seco** primero (el agente muestra qué cambiaría y no cambia nada) y una persona que confirme. Cada cambio queda en una transacción que se deshace.
:::
:::card [Puerta 3] !Funciones en prueba
Nunca sobre el modelo bueno. Cuál puerta se abre se decide al configurar el servidor, no en el chat, y es **una decisión con dueño**: quien la toma responde por lo que el agente escriba.
:::
:::

:::flow
Pedido en lenguaje natural -> El agente elige la herramienta -> Ensayo en seco -> *Una persona confirma -> Cambio en el modelo, con registro
:::

:::warn
En el caso se abrió la escritura sin regla y el agente llenó las seis resistencias vacías en cuatro segundos: **tres estaban vacías a propósito**, en las columnas junto a la rampa, que esperaban una decisión de reubicación. La máquina no distingue *"falta el dato"* de *"todavía no se ha decidido"*; el ensayo en seco lo habría mostrado antes de escribir.
:::
---
^^ Unidad 3 / De responder a operar
## Un agente que trabaja cuando pasa algo

> Conectado a la fuente, un agente deja de esperar una pregunta. Puede correr **cuando pasa algo** o **cada cierto tiempo**, y avisar solo si encontró algo. Es lo que vuelve viva la matriz sin que nadie tenga que acordarse.

:::split-3
:::card [Por evento] Cuando se radica algo
*Cuando entre una revisión nueva del modelo al CDE*, comparar la matriz contra el listado y marcar qué filas cambian. Dispara el CDE, no una persona.
:::
:::card [Por tiempo] Cada lunes a las 7:00
Revisar qué compromisos de las actas vencieron la semana anterior y escribirle a su responsable. Sirve cuando no hay un evento que lo dispare.
:::
:::card [Con registro] !Qué hizo, cuándo y con qué
Cada corrida deja escrito qué leyó, de qué estado y qué cambió. Sin registro, un agente que corre solo es un rumor que corre solo.
:::
:::

:::flow
Evento en el CDE -> Lee desde Publicado o Compartido -> Compara -> *Avisa a una persona -> Registro
:::

:::warn
Tres cosas antes de dejarlo corriendo solo: **qué pasa si falla** en silencio (alguien tiene que notar que no avisó), **cuánto cuesta** cada corrida, y **quién lo apaga** cuando cambie el alcance. Lo que **lee** puede correr solo; lo que **escribe** espera a una persona.
:::
---

^^ Unidad 3 / El giro
## Funcionó, y escribió en el CDE

> Paula apuntó el agente a la carpeta sincronizada del proyecto y le pidió que cada lunes dejara la matriz actualizada *"junto a la vigente"*. Funcionó: la matriz se actualizaba sola. El tercer lunes, la Interventoría recibió el aviso de **una revisión nueva de la matriz en el CDE, radicada por Paula**. Paula no había radicado nada.

:::spoiler plain
:::split
:::card [Lo que pasó] El agente escribió donde leía
La carpeta del CDE estaba dentro del espacio de trabajo del agente, con permiso de escritura. El agente guardó la matriz en *Compartido*; el sincronizador la subió al CDE con la cuenta de Paula, sin que nadie la revisara.

No hubo un error de software. Hubo un permiso que nadie decidió.
:::
:::card [Lo que debió pasar] !Leer acá, escribir allá
La carpeta del CDE en **solo lectura** para el agente, y su salida en una carpeta propia, fuera del sincronizador. Lo que llega al CDE lo radica una persona, con su nombre. Y el criterio de qué puede escribir una herramienta automatizada, y con qué cuenta: es el compromiso 15-1, escrito.
:::
:::
:::
---
^^ Unidad 3 / Resolución
## La matriz que ya no envejece

> La pregunta era cómo conectar la IA a la fuente para que la respuesta esté viva, diga de qué versión salió y no haya que acordarse de nada.

| El problema del lunes | Cómo queda resuelto |
|---|---|
| La copia envejece y nadie avisa | El agente lee la **carpeta sincronizada del CDE**, no una copia: lo que se publica el viernes está en el computador el viernes |
| Alguien tiene que acordarse de exportar | Un agente **por evento**: cuando entra una revisión al CDE, compara y avisa qué filas cambian; si corre para todos, con una **cuenta de servicio de solo lectura** |
| "La última" no es la vigente | Lee de la carpeta *Publicado*, declara el estado, y si la novedad está en *Trabajo en curso* lo dice: *"hay una v5 sin revisar"* |
| El modelo era una fotocopia en una hoja de cálculo | El **servidor de conexión** del software de modelado: el agente consulta el modelo abierto y, si escribe, ensaya en seco y espera la confirmación |
| El agente escribió en el CDE con la cuenta de Paula | Lee la carpeta del CDE en **solo lectura** y escribe en su propia carpeta; al CDE radica una persona, con su nombre |
| El compromiso **15-1** llevaba meses vencido | Qué lee, qué escribe y con qué cuenta cada herramienta automatizada queda escrito **antes** de conectar, no después |

:::ok
Y la matriz del jueves se habría corregido sola el lunes a las 7:03, avisando que la fila del código de clasificación cambió, **por qué**, y que la versión que la cambió todavía no está publicada.
:::

:::note
**Lo que esta unidad no responde.** El agente ya lee la fuente y llega al modelo, pero devuelve lo que está escrito y escribe lo que se le dicta. **¿Qué se le encarga, con qué criterio y hasta dónde?** Es la unidad 4.
:::
---
^^ Unidad 3 / Qué nos llevamos
## El Enchufe

> Cuatro maneras de conectar una IA a la fuente viva, ordenadas por una sola pregunta: **quién decide el paso siguiente**. Y dos reglas que no cambian con la vía: se entra con el permiso correcto, no con el propio, y lo que el agente escribe lo revisa una persona antes de llegar al CDE.

:::split-3
:::card [Qué es] Cuatro vías
**RAG**: le da a leer los documentos y cita; decide la pregunta. **No-code**: una receta fija, *cuando pasa X, haga Y*; decide quien dibujó el flujo. **API**: la puerta entre dos programas; decide el programa. **MCP**: el enchufe estándar; decide el agente.
:::
:::card [Cómo se usa] Tres decisiones antes de conectar
La vía, por quién tiene que decidir. La plataforma, por el Semáforo: lo ámbar se procesa dentro de la entidad. La cuenta: de servicio, de solo lectura, limitada a *Publicado* y *Compartido*, con un dueño. En el escritorio: la carpeta del CDE en solo lectura y fuera del espacio de trabajo del agente; el modelo por su servidor, con la puerta de solo lectura abierta por defecto. Y el agente dice siempre de qué estado leyó.
:::
:::card [Dónde queda] Cuaderno, parte 3
El estado del que lee cada respuesta en 3.1 y la cuenta de servicio con su dueño en 3.2. Las fichas de bolsillo *El Enchufe* y *La Ventanilla* traen las cuatro vías y las tres capas del modelo.
:::
:::

:::ok
**La frase de la unidad 3:** conectar una vez y usar siempre; leer con el permiso correcto, y escribir solo donde una persona revisa. **Cuaderno, parte 3.**
:::
---
^^ Unidad 4 / Apertura
## Revisar con reglas escritas

> La IA ya puede entrar al CDE y al modelo por una vía decidida. Ahora se le pide que **revise**, y una máquina solo revisa lo que alguien dejó escrito como regla: con qué criterio, sobre qué elementos y hasta dónde.

:::split-3
:::card [Qué quedó] De la unidad 3
El Enchufe: la vía de conexión, la plataforma según el Semáforo, y leer con el permiso correcto y escribir solo donde una persona revisa. El agente escribió en el CDE porque nadie decidió que no.
:::
:::card [Qué vemos] En esta unidad
- Qué hace de verdad quien revisa, y qué se automatiza.
- De requisito a regla: las cinco casillas.
- El catálogo del Manzana 7, y detectar no es priorizar.
- Asistencia, automatización, autonomía: quién aprieta el botón.
:::
:::card [Qué nos llevamos] !El catálogo de reglas
Cada regla con sus cinco casillas, una regla de prioridad y una persona que aprieta el botón.
:::
:::

:::note
Sobre la mesa: el catálogo de reglas de calidad y el informe de interferencias del Manzana 7. Se llena la **parte 4 del cuaderno**.
:::
---
^^ Unidad 4 / El caso de hoy
## Lo que bloquea el hito

> **Edificio Manzana 7.** La radicación del hito **H-2** quedó para el 24 de octubre. Y el numeral 5.5.3 del anexo es seco: una interferencia de severidad alta que siga abierta **impide aprobar el hito**.

:::split
:::card [Lo que dice el Consorcio] "Estamos casi al día"
La presentación al comité afirma **11 interferencias altas abiertas** y la resistencia declarada en el **100 %** de los elementos. El informe trae 31 incidencias, todas con responsable, y varias ya figuran cerradas.

Julián pide que el hito se revise tal como está.
:::
:::card [Lo que necesita Paula] !Una lista que se pueda firmar
Cuáles bloquean el hito, a quién le corresponde cada una y la observación redactada con su numeral. **Cada quincena**, no una sola vez.

Hoy esa lista se arma a mano, en una semana que ya está llena, con un criterio que vive en la cabeza de quien la arma.
:::
:::

**La pregunta de hoy:** ¿qué bloquea de verdad el hito H-2, y cómo se escribe la regla para que una máquina lo responda cada quincena?
---

^^ Unidad 4 / Qué se automatiza
## Qué hace de verdad quien revisa modelos

> Antes de automatizar nada hay que mirar de frente en qué se va la semana. Casi todo cae en cinco familias, y ninguna de las cinco es diseñar.

:::split
:::card [Las cinco familias] Mirar, comparar y anotar
1. **Revisar** · que cada elemento cumpla la regla: parámetro, código, resistencia, nivel de información.
2. **Extraer** · tablas del modelo y de los informes; exportar, limpiar, renombrar.
3. **Cruzar** · dos listas lado a lado: inventario contra interferencias, modelo contra pliego.
4. **Reportar** · el hallazgo convertido en tabla, PDF o lámina de comité.
5. **Avisar** · escribirle a quien corresponde y hacer seguimiento.

**Decidir** no aparece: es lo que se hace cuando las otras cinco dejan tiempo.
:::
:::card [La prueba de las cuatro preguntas] !Con un solo no, todavía no se automatiza
1. **¿Se repite?** Al menos una vez por semana o por radicación.
2. **¿Tiene una regla escrita?** Algo que quepa en un *"si… entonces…"*.
3. **¿El resultado se puede verificar?** Alguien mira la salida y sabe si está bien.
4. **¿Los datos ya existen?** En una tabla, un modelo o un documento, no en la cabeza de alguien.
:::
:::

| La semana de Paula, en el Manzana 7 | ¿Automatizable? |
|---|---|
| Revisar 63 elementos contra la regla | **Sí**, las cuatro |
| Clasificar 31 interferencias | **Casi**: la regla de prioridad no está escrita |
| Decidir qué se le exige al Consorcio | **No.** Es criterio, y tiene consecuencia contractual |
| Escribir el correo de observaciones | Sí el borrador. **No** el envío |

:::note
La pregunta 2 es la que más veces falla, y casi nunca se nota: la regla existe, pero vive en la experiencia de una persona y nadie la ha escrito. **Escribirla es la mitad del trabajo de automatizar**, y esa mitad no la puede hacer un programador.
:::

---

^^ Unidad 4 / De requisito a regla
## Una regla que una máquina puede aplicar

> Un requisito del pliego todavía no es una regla. Se vuelve regla cuando alguien le agrega **lo que el pliego da por sabido**. Son cinco casillas.

| Casilla | La pregunta | Ejemplo: numeral 4.4.2 del anexo |
|---|---|---|
| **Fuente** | ¿De dónde sale? | Anexo Técnico 7, numeral 4.4.2 |
| **Condición** | ¿Si qué, entonces qué? | Si `Código de montaje` está vacío → incumple |
| **Alcance** | ¿A qué elementos aplica? | A todos, sin excepción |
| **Severidad** | ¿Qué pasa si falla? | Alta: la entrega se devuelve |
| **Dueño** | ¿Quién la revisa cuando cambie? | El Gestor de Información (numeral 4.6.3) |

:::warn
*"Revisar que esté completo"* no es una regla. **"Completo" hay que definirlo**: ¿`N/D` cuenta como dato? ¿Y `PENDIENTE`? Cada palabra sin definir es una regla que la máquina va a aplicar **distinto** a como la aplicaría usted, con toda la confianza.
:::

:::note
La casilla que casi siempre falta es la última. Una regla sin dueño sigue aplicándose después de que un acta la cambió: Paula automatizó la revisión en mayo, el Acta 14 bajó el nivel de información de las vigas secundarias en junio, y la automatización siguió aplicando la regla vieja durante **seis comités**, con seis informes firmados. No se equivocó nunca: **se quedó quieta**.
:::

---

^^ Unidad 4 / El catálogo
## El catálogo de reglas del Manzana 7

> Casi todo lo que revisa un auditor de modelos cabe en seis familias de reglas. Y todas salen de documentos que ya están en el expediente.

| Familia | La regla | Fuente | Lo que encuentra en el Manzana 7 |
|---|---|---|---|
| **Parámetros obligatorios** | Resistencia del concreto en todo elemento estructural principal | 4.3.1 · Acta 14, 4.2 | Ausencias escritas de tres maneras: vacío, `N/D` y `PENDIENTE` |
| **Clasificación** | Ningún código de clasificación vacío | 4.4.2 | Las cuatro losas de cimentación `FNDN-36`, sin código; 143 elementos sin material estructural |
| **Vocabulario** | Un mismo concepto, una sola denominación | 4.4.3 | `Alta`, `ALTA` y `Critica` en la misma columna |
| **Identidad** | Un identificador, un registro; toda referencia apunta a algo que existe | 4.4.1 · 5.3.2 | `INT-013` repetida; `606099` no existe en el inventario |
| **Unidades** | Milímetros en los modelos de detalle | 4.2.2 | Todo el export en pies y pulgadas: `11'-7"`, `46.33 CF` |
| **Geometría** | Tolerancia de 0 mm en duras y 25 mm en blandas | 5.2 | La calcula el detector de interferencias, **no la IA** |

:::ok
**La IA no revisa el modelo: aplica el catálogo.** Y el catálogo es lo que alguien se tomó el trabajo de escribir, con fuente, con alcance y con dueño. El del caso está publicado: <a href="doc.html#d=caso-manzana7/catalogo-reglas-calidad" target="_blank" rel="noopener">catálogo de reglas del Manzana 7</a>. Ninguna regla autoriza a corregir un dato: **todo incumplimiento se reporta, no se arregla**.
:::

---

^^ Unidad 4 / Detectar no es priorizar
## El detector encuentra choques. No sabe cuál importa.

:::split
:::card [Detección] Geometría contra tolerancia
El detector de interferencias que use el proyecto cruza las disciplinas del modelo federado y marca cada intersección que viola la tolerancia.

Es exacto y es rápido. **Y no tiene criterio**: en un proyecto real devuelve cientos de registros, con repetidos y falsos positivos.
:::
:::card [Priorización asistida] !Criterio escrito, aplicado a la lista
Quitar lo repetido, normalizar la severidad, cruzar con el inventario, ordenar por lo que bloquea el hito, asignar y redactar la observación con su numeral.

**Esto sí lo hace la IA**, sobre el informe que el detector exporta, idealmente en BCF, y siempre que la regla de prioridad esté escrita.
:::
:::

**La regla de prioridad del Manzana 7, en cuatro líneas:**

1. Primero, lo que **impide aprobar el hito**: severidad alta o crítica, estado abierto — *numeral 5.5.3*.
2. Dentro de eso, lo que corre contra **plazo**: diez días hábiles desde la asignación — *numeral 5.5.4*.
3. Se marca **lo que se repite**: un mismo elemento con varios problemas recibe una sola observación.
4. Lo que **no se puede evaluar** —sin holgura, con un estado que no se entiende, con una referencia que no existe— va a **una lista aparte**. No al final de la lista: aparte.

:::flow
Detección -> Asignación -> Propuesta de solución -> *Verificación -> Cierre
:::

:::note
La IA acompaña casi todo el ciclo del numeral 5.5.1: ordena, sugiere a quién asignar, redacta y hace seguimiento quincena a quincena. **La verificación es de la Interventoría** (5.5.2).
:::

---

^^ Unidad 4 / La matriz de decisión
## Asistencia, automatización, autonomía

> Tres cosas distintas que se confunden todo el tiempo. La diferencia no es la tecnología: es **quién aprieta el botón**. Y la tecnología es la **tercera** decisión, no la primera.

| Nivel | Qué hace la máquina | Qué hace la persona | En el Manzana 7 |
|---|---|---|---|
| **Asistencia** | Propone y explica | Ejecuta todo | *"Dime qué debería revisar en esta radicación"* |
| **Automatización** | Ejecuta la tarea completa | **Dispara y valida** | El reporte de los 63 elementos, cuando ella lo pide |
| **Autonomía** | Ejecuta sin que nadie pida | Audita después | Cada radicación, revisa sola y avisa |

:::flow
La regla -> Los datos -> *La tecnología -> Quién valida
:::

| Si la tarea… | Use | Porque |
|---|---|---|
| Mueve archivos, correos y avisos entre plataformas | **No-code** | No toca el modelo, y el flujo se dibuja entero de antemano |
| Lee o modifica elementos dentro del programa de modelado | **Un grafo visual** (Dynamo) | Vive adentro: no hay que instalar nada ni pedir permisos |
| Cruza tablas, calcula, limpia datos, arma reportes | **Un script** que un agente escribe y corre | Trabaja fuera del modelo; la persona revisa el resultado, no el código |
| La va a usar todo el equipo, todos los días, durante años | **Plugin o aplicación** | Alguien tiene que mantenerla, y eso es un contrato |
| Los pasos dependen de lo que se encuentre | **Agente con herramientas** | El flujo no se puede dibujar antes |

:::warn
Lo que **lee** puede ser autónomo. Lo que **escribe** en el modelo, no, hasta que una persona lo confirme. Y nunca sobre el modelo bueno: se corre sobre una copia, se compara y recién ahí se aplica. Un script que modifica 63 elementos en cuatro segundos también los daña en cuatro segundos.
:::

---

^^ Unidad 4 / El giro
## Cerrada no es verificada

> El catálogo se aplicó al informe de interferencias y el tablero salió limpio: **13 interferencias altas o críticas abiertas**, sin repetidos, con las severidades normalizadas. Otras seis figuran cerradas. Antes de mandarlo, alguien abre una de las seis.

:::spoiler plain
:::split
:::card [INT-019] Estado: Cerrada
`606596` contra la rampa vehicular del sótano, en el eje B.1-3. Severidad alta, 120 mm de intersección.

El catálogo la dejó por fuera, como correspondía: pide *abierta*, y esta dice *cerrada*.
:::
:::card [Lo que dice el resto del expediente] !Cerrada sobre un modelo que ya no existe
Se cerró sobre **MOD-FED-v3**; la versión vigente es la **v4**. El numeral 5.5.2 solo admite el cierre contra la versión vigente **y** con verificación de la Interventoría. Y el Acta 16 dice que la columna sigue **sin ubicación definida**.
:::
:::
:::

:::spoiler plain
:::warn
**"Cerrada" es una palabra en una celda.** La escribió alguien, y el export no dice quién ni contra qué. Si nadie escribe la regla *"cerrada contra qué versión y verificada por quién"*, el indicador de calidad premia al que cierra primero, no al que resuelve. Con la regla de cierre escrita, lo que bloquea el hito pasó de 13 a **14**.
:::

:::
---
^^ Unidad 4 / Resolución
## Lo que bloquea el hito H-2

> El tablero decía 13. Con la regla de cierre escrita, son **14**. Y la presentación del Consorcio decía 11 porque filtró por la palabra exacta *Alta*, y se le escaparon `ALTA` y `Critica`.

| Lista | Cuántas | Qué se hace |
|---|---|---|
| Altas o críticas **abiertas**, sobre la versión vigente, sin repetidos | **13** | Observación con el numeral 5.5.3 y plazo de diez días hábiles |
| Alta **abierta** sobre la versión anterior | **1** · `INT-014` | Correr de nuevo la detección sobre la v4 antes de discutirla |
| **Cerrada** sin cierre válido | **1** · `INT-019` | Se reabre hasta que se verifique contra la v4 con la Interventoría (numeral 5.5.2) |

:::note
De las trece, **tres no se sostienen todavía**: `INT-021` e `INT-024` sin holgura medida; `INT-026` apunta a `606099`, que no existe. Van a la lista aparte. Y cruzando los dos archivos: `606596` tiene una interferencia alta **y** la resistencia vacía.
:::

:::ok
La regla quedó escrita: cuatro líneas con su numeral, más la de cierre, y un dueño. La próxima quincena la lista sale sola; **la verificación del cierre no**, y eso también quedó escrito. La semana de Paula cambia así: revisar, extraer, cruzar y reportar los hace la automatización; el correo llega en borrador y ella lo firma; **decidir** sigue siendo suyo.
:::

:::note
**Lo que esta unidad no responde.** Todo lo de hoy supone un entregable que llegó bien: nombre, parámetros, versión. **¿Qué tiene que traer el entregable para que el catálogo se aplique, y qué más se puede sacar de él?** Es la unidad 5.
:::
---
^^ Unidad 4 / Qué nos llevamos
## El catálogo de reglas

> Lo que alguien se tomó el trabajo de escribir: cada regla con su fuente, su alcance, su condición, su severidad y su dueño. La IA no revisa el modelo: **aplica el catálogo**. Sin catálogo, revisa lo que se le ocurre.

:::split-3
:::card [Qué es] Reglas con cinco casillas
**Fuente**: el numeral o el acta. **Aplica a**: qué elementos. **Condición**: qué tiene que cumplirse, sin la palabra *completo* suelta. **Severidad**: qué pasa si falla. **Dueño**: quién la cambia cuando cambie el contrato. Y aparte, la **regla de prioridad**: qué se atiende primero y por qué.
:::
:::card [Cómo se usa] Quién aprieta el botón
De cada requisito, una regla. De cada regla, una decisión: **asistencia**, **automatización** o **autonomía**, según quién confirma. Lo que lee puede correr solo; lo que escribe en el modelo, no. Ninguna regla autoriza a corregir un dato: todo incumplimiento se reporta.
:::
:::card [Dónde queda] Cuaderno, parte 4
Las cinco cosas que hace quien revisa en 4.1, tres reglas propias con fuente en 4.2 y la matriz de decisión en 4.3. El <a href="doc.html#d=caso-manzana7/catalogo-reglas-calidad" target="_blank" rel="noopener">catálogo del Manzana 7</a> es el molde.
:::
:::

:::ok
**La frase de la unidad 4:** automatizar no es escribir un script: es adoptar una regla. Y toda regla adoptada necesita un dueño, porque las reglas cambian y los scripts no. **Cuaderno, parte 4.**
:::
---
^^ Unidad 5 / Apertura
## Anticipar con el histórico

> Las reglas revisan lo que ya se modeló. Esta unidad mira hacia adelante: **qué se puede anticipar con el histórico de la entidad** antes de que el sobrecosto ocurra, y con cuánta confianza.

:::split-3
:::card [Qué quedó] De la unidad 4
El catálogo de reglas: la máquina detecta lo que está escrito, una persona prioriza y ninguna regla autoriza a corregir. Cerrada no es verificada.
:::
:::card [Qué vemos] En esta unidad
- 5D con dos tipos de IA: la que lee y la que aprende de una tabla.
- La Banda: lo que dijeron los 40 edificios.
- La fuga de información.
:::
:::card [Qué nos llevamos] !La Banda
Un rango con su confianza en lugar de un número, y las dos preguntas antes de confiar en él.
:::
:::

:::note
Sobre la mesa: el histórico de 40 edificaciones y el listado del CDE del Manzana 7. Se llena la **parte 5 del cuaderno**.
:::
---
^^ Unidad 5 / El caso de hoy
## Cuarenta edificios y una pregunta incómoda

> **Edificio Manzana 7.** El presupuesto dice **$38.500 millones** y **18 meses**. Antes de que se contrate la construcción, Rocío Ávila, de la Interventoría, pide una sola cosa.

:::split
:::card [La pregunta] Cuatro palabras
*"¿Ese número es realista?"*

Nadie en la sala la puede responder con evidencia. Se responde con experiencia, y la experiencia de cada quien es distinta.
:::
:::card [Lo que sí existe] Un archivo que nadie mira
La entidad tiene en su archivo **40 edificaciones** parecidas, 37 ya terminadas. De cada una se sabe el presupuesto, el plazo, lo que costó de verdad y cuánto se demoró de verdad.

Ese archivo ya está. Nunca se ha usado para responder nada.
:::
:::

**La pregunta de hoy:** ¿qué dicen esos 40 sobre este, **y con cuánta confianza se puede decir**?
---

^^ Unidad 5 / Presupuesto 5D
## 5D: del modelo al costo, y del costo al rango

> Sobre el modelo conectado al costo, la IA hace tres trabajos distintos, y el cálculo no es uno de ellos.

| Tarea del 5D | Quién la hace | Qué hace | Lo que necesita |
|---|---|---|---|
| **Extraer cantidades** | Ninguna IA: es el software de modelado | Cuenta elementos y mide geometría | Un modelo con los parámetros llenos |
| **Asignar cada elemento a su ítem del presupuesto** | Modelo de lenguaje | Lee la descripción del elemento y decide a qué ítem del presupuesto (qué APU) corresponde, y avisa cuando ninguno encaja | El listado de ítems del presupuesto y un vocabulario controlado |
| **Explicar diferencias** | Modelo de lenguaje | Redacta por qué dos versiones del presupuesto difieren, con la fuente | Las dos versiones y las actas |
| **Buscar patrones de sobrecosto** | Modelo de lenguaje, como asistente en Antigravity | Lee el histórico de proyectos terminados, hace las cuentas con un script que se puede revisar, y propone qué mirar: qué variables se asocian con pasarse y cuáles no | **Histórico con lo presupuestado y lo real**, y preguntas bien hechas |

:::note
El modelo de lenguaje no adivina: **conversa con la tabla**. Se le hacen preguntas en lenguaje corriente, él escribe y ejecuta las cuentas, y muestra qué comparó. La regla que atraviesa todas las dimensiones: la IA **selecciona e interpreta**, el software especializado **calcula**, la IA **explica** el resultado. Y si una fórmula conocida resuelve el problema, **se usa la fórmula**.
:::

:::warn
Para que el asistente encuentre algo útil hacen falta tres cosas: **variables que existan el día de la decisión** (área construida, si tiene sótano, tipo de cimentación), **un resultado real** con el cual compararlas (el sobrecosto) y **un histórico que se pueda leer**. La entidad del caso tiene 40 edificios terminados con las dos cifras. Ese archivo nunca se había usado para responder nada. Lo que el asistente propone es una **hipótesis**: la valida una persona.
:::

---

^^ Unidad 5 / La Banda
## Lo que dijeron los 40 edificios

> El presupuesto del Manzana 7 dice **$38.500 millones** y **18 meses**. Cuarenta edificaciones anteriores de la entidad dicen otra cosa.

:::spoiler plain
:::metrics
37 de 37 | Terminados que superaron su presupuesto
22 % vs 12 % | Sobrecosto con sótano, frente a sin sótano
7 | Comparables: con sótano y área del Manzana 7 ±20 %
:::
:::

:::spoiler plain
:::split
:::card [Lo que se encontró] El valor fue saber dónde mirar
Un tercio de los edificios se pasó por más del 20 %. Los que tuvieron **sótano** se pasaron casi el doble que los demás. Y el área construida, que es lo primero que todos miran, **casi no tenía relación** con el sobrecosto.
:::
:::card [La Banda] !Un rango con su nivel de confianza
Se toman los **7 edificios** más parecidos al Manzana 7: con sótano y con un área de 20 % menos a 20 % más que sus 9.600 m² (de 7.680 a 11.520 m²). Se ordenan por sobrecosto y el rango que ocupan es la banda: **entre $45.100 y $50.100 millones**, que es donde terminaron los 7. Son pocos casos: la banda es una referencia, no una garantía.

Con una banda se puede provisionar, negociar y vigilar. Con una cifra sola, no.
:::
:::

:::note
Es lo mismo que decir *"al trabajo llego en 30 a 45 minutos, salvo que pase algo raro"*. Y el modelo **recomienda**, no decide: la provisión la firma alguien.
:::
:::

---

^^ Unidad 5 / El giro
## La variable que acertaba siempre

> Al pedirle al asistente que buscara patrones en el histórico, una variable predecía el sobrecosto casi a la perfección: **el número de otrosíes** de cada contrato. Correlación de 0,99. Parecía el hallazgo del curso.

:::spoiler plain
:::split
:::card [Lo que acertaba] Los otrosíes
Cada otrosí es una modificación al contrato: más plazo, más dinero. Más otrosíes, más sobrecosto. Impecable.
:::
:::card [Lo que no servía] !Ese dato solo existe cuando el contrato terminó
Para el Manzana 7, que está en diseño, el número de otrosíes es **cero**, y lo será hasta que la obra avance. Es como predecir la lluvia mirando si los paraguas están mojados: acierta siempre y no sirve, porque cuando se ve el paraguas **ya llovió**.
:::
:::
:::

:::spoiler plain
:::warn
Se llama **fuga de información**: una variable que lleva adentro la respuesta. La pregunta que se le hace a cada variable antes de usarla para anticipar algo: **¿existe el día en que necesito la predicción, o solo se conoce al final?** Un análisis que usa información del futuro no anticipa: recuerda.
:::

:::
---
^^ Unidad 5 / Resolución
## El Manzana 7, con banda

> Sin la columna fugada. Solo con lo que se sabe **hoy**: 9.600 m², uso mixto, un sótano, cimentación profunda.

| | Presupuesto | Lo que dice el histórico |
|---|---|---|
| **Costo** | $38.500 millones | **$45.100 – $50.100 millones**, el rango de los 7 comparables |
| **Plazo** | 18 meses | **23 – 26 meses**. Los 7 comparables se atrasaron entre 25 % y 46 %, y de los 37 terminados, los 37 se atrasaron |

:::ok
Y lo que se hace con eso **no** es cambiar el presupuesto. Es **provisionar, vigilar y actuar donde está el riesgo**: el sótano es lo que separa un sobrecosto del 12 % de uno del 22 %, así que el estudio geotécnico y la excavación junto a la estación vecina se revisan antes de contratar. El valor no fue el número. Fue saber **dónde mirar**.
:::

:::note
**Lo que esta unidad no responde.** La Banda anticipa el costo y el plazo. Pero la obra todavía no empieza, y el edificio va a durar cincuenta años. **¿Qué pasa cuando el modelo se encuentra con la obra, y qué queda cuando el contrato termina?** Es la unidad 6.
:::
---
^^ Unidad 5 / Qué nos llevamos
## La Banda

> Un rango con su nivel de confianza, sacado de los proyectos parecidos que la entidad ya terminó. Con una banda se puede provisionar, negociar y vigilar. Con una cifra sola, no. Y el modelo **recomienda**: la provisión la firma alguien.

:::split-3
:::card [Qué es] Un rango, no un número
Se eligen los comparables y se declara con qué criterio (aquí, con sótano y el área ±20 %). Se ordenan por lo que se quiere anticipar. Con muchos casos se recortan los extremos; con pocos, se muestra el rango completo. Lo que queda es la banda, y **cuántos casos la respaldan** es su nivel de confianza: aquí, 7.
:::
:::card [Cómo se usa] Dos preguntas antes de confiar
A cada variable: **¿existe el día en que se necesita la predicción, o solo se conoce al final?** Si solo al final, es fuga de información y no sirve, aunque acierte siempre. Al histórico: **¿se puede leer?** Nomenclatura, diccionario de campos, versión declarada.
:::
:::card [Dónde queda] Cuaderno, parte 5
El nombre que se lee sin abrir en 5.2 y las variables que existen a tiempo en 5.3. La ficha de bolsillo *La Banda* trae el procedimiento en una hoja.
:::
:::

:::ok
**La frase de la unidad 5:** una predicción sin banda es una opinión con decimales. **Cuaderno, parte 5.**
:::
---
^^ Unidad 6 / El asistente: la skill en Gemini
## Paso 1: crear la skill en Gemini

> Un asistente de revisión es una instrucción que se guarda: revisa un entregable contra las reglas de la entidad y **recomienda, no decide**. Se guarda como **skill**, y se arma en cuatro pasos.

:::split
:::card [Los cuatro pasos] En Gemini
1. **Crear la skill**: solicitarla a Gemini en el chat, o armarla en el administrador de skills, en la configuración.
2. **Cargar las reglas, una sola vez**, como archivos de conocimiento: el anexo, las actas y el catálogo.
3. **Pegar la instrucción** (la del cuaderno, 6.3) y ponerle nombre.
4. **Probarla en un chat nuevo**, invocándola con `/` y adjuntando lo que se revisa.
:::
:::card [Lo que no se mezcla] !Dos cajones
**Reglas**: se cargan una vez, **es lo que se mantiene**. **Lo que se revisa**: se adjunta cada vez, **es lo que cambia**. Las reglas no se sacan del archivo que se revisa.
:::
:::

:::note
La instrucción lista para pegar y las cuatro pruebas están en la parte 6 del <a href="doc.html#d=talleres/taller-13" target="_blank" rel="noopener">cuaderno de trabajo</a>. Antes de confiar en la skill se prueba, con la respuesta esperada escrita antes de preguntar.
:::
---

^^ Unidad 6 / El asistente: el texto
## La instrucción de la skill

> Es lo que se pega en la skill de Gemini. Se ajusta solo lo que está entre corchetes. Es **la misma** que después va dentro de la skill de Antigravity.

```text
Eres el asistente de revisión de entregables BIM de [la entidad].
Revisas lo que se te adjunta contra las reglas de los archivos
cargados: el anexo técnico, las actas y el catálogo de reglas. Si un
acta modifica un numeral, aplica la versión del acta y cita las dos
fuentes.

1. Aplica solo reglas escritas. Si no hay regla, responde: "No hay
   una regla escrita para esto en mis documentos".
2. Nunca corrijas, completes ni estimes un dato. Reporta, no arregles.
3. Al contar, declara el criterio: vacío, N/D y PENDIENTE por
   separado, y qué haces con los identificadores repetidos.
4. Di sobre qué versión se revisa y de qué estado del CDE leíste.
5. Responde con: regla y fuente, cuántos incumplen, cuáles, criterio
   usado y lo que no pudiste verificar.
6. Recomiendas; no decides. Quien firma es [el cargo que firma].
```

:::note
La versión completa, con las cuatro pruebas, está en la parte 6.3 del <a href="doc.html#d=talleres/taller-13" target="_blank" rel="noopener">cuaderno de trabajo</a>.
:::
---

^^ Unidad 6 / El asistente: la skill en Antigravity
## Paso 2: la misma skill en Antigravity

> Es la misma instrucción, pero como archivo en una carpeta. La skill lee las reglas **directo de la carpeta del CDE**, así que si sale un acta nueva no hay que volver a subir nada.

:::split
:::card [Los cuatro pasos] En Antigravity
1. Abrir una carpeta de trabajo (el *workspace*) y marcarla de confianza.
2. **`AGENTS.md`** en la raíz: lo que el agente lee siempre, con sus límites.
3. **`SKILL.md`** en `.agents/skills/revisar-entregable/`: la misma instrucción de la skill de Gemini.
4. La carpeta **`informes`**, el único lugar donde el agente escribe.

Las tres piezas se **piden al agente con un solo mensaje** (siguiente lámina), no se crean a mano.
:::
:::card [El permiso que importa] !Solo lectura sobre el CDE
Darle **lectura** a las carpetas Publicado y Compartido, y **ninguna escritura**. Si el agente intenta escribir en el CDE, aparece una tarjeta de aprobación: **se niega siempre**. Se invoca con `/revisar-entregable`.
:::
:::

:::note
El montaje completo, con las pruebas de permisos, está en el extra <a href="doc.html#d=extras/antigravity-asistente-revision" target="_blank" rel="noopener">El asistente de revisión en Antigravity</a>.
:::
---

^^ Unidad 6 / El asistente: el mensaje
## El mensaje que crea la skill en Antigravity

> Se pega en el panel del agente, con el workspace abierto. Antigravity crea las carpetas y los archivos; después **se comprueba que existen**.

```text
Crea en este workspace la skill "revisar-entregable":

1. La carpeta .agents/skills/revisar-entregable/ con un archivo
   SKILL.md. Encabezado: name: revisar-entregable y description:
   "Revisa un archivo de la carpeta Compartido contra las reglas de
   la carpeta Publicado. Úsala cuando pidan revisar o aplicar una
   regla a un entregable". Cuerpo: [pegar aquí la instrucción de la
   lámina anterior] y que las reglas se leen de Publicado y lo que
   se revisa, de Compartido.
2. Un archivo AGENTS.md en la raíz: Publicado y Compartido son de
   solo lectura; el único lugar donde se escribe es informes/; nunca
   se modifica un archivo del CDE.
3. La carpeta vacía informes/.

Al terminar, lista las rutas que creaste.
```

:::ok
**Se comprueba:** la carpeta `.agents/skills/revisar-entregable/` existe, la skill aparece en *Customizations* y `/revisar-entregable` sale al escribir `/`. Si el agente la creó en otro lugar, este workspace no la ve.
:::
---

^^ Unidad 6 / El asistente: la tarea
## Paso 3: programarle una tarea

> Una skill espera a que alguien la invoque. Una **tarea programada** la despierta sola. Se escribe una vez, con el comando de programación de Antigravity.

:::split
:::card [Qué se escribe] Una instrucción
*"Todos los lunes, revisa lo nuevo en Compartido con la skill y guarda el informe en `informes`."*

Qué hace, cada cuánto y **dónde deja el resultado**.
:::
:::card [Antes de dejarla] !Tres condiciones
**Un dueño** que lea el informe. **Una forma de apagarla**. **Nada que escriba, envíe o cierre**: la tarea solo lee y propone.
:::
:::

:::ok
**La frase de la unidad 6:** un asistente que corre solo necesita más límites que uno que se invoca, no menos. **Cuaderno, parte 6.**
:::
---

^^ Módulo 13 / Resolución
## ¿Puede responderlo una IA? Depende de…

> La pregunta con la que abrió el módulo, respondida unidad por unidad. Cada fila es algo que la implementación BIM deja escrito, o no.

| Depende de… | El objeto | Unidad | Lo que la implementación tiene que dejar |
|---|---|---|---|
| Que **se le pida bien**, con contexto, y que alguien verifique | La Ficha del Agente | 1 | Datos estructurados con identificador; la instrucción con sus cinco ingredientes |
| **De dónde salen los datos**, a dónde pueden ir, y qué pide el BEP | El Semáforo del Dato | 2 | El EIR en una matriz con numeral; las cinco cosas del BEP sobre IA |
| **A qué esté conectada**, de qué estado lee, y con qué permiso | El Enchufe | 3 | Una cuenta de servicio con dueño; la vía de conexión elegida |
| Que la regla **esté escrita y tenga dueño**, y qué cierra un hallazgo | El catálogo de reglas | 4 | El catálogo con cinco casillas; la regla de prioridad; la regla de cierre |
| Qué puede **anticipar** el histórico, y con cuánta confianza | La Banda | 5 | Un histórico con lo presupuestado y lo real, y variables que existan el día de la predicción |
| Que lo que el asistente encuentre **tenga evidencia y dueño**, también cuando corre solo | El asistente de revisión | 6 | Un asistente en solo lectura, con pruebas escritas y una tarea programada con quien lea su informe |

:::ok
**El trabajo nunca estuvo en la máquina. Estuvo en el planteamiento, y ese sigue siendo de la entidad.** Cada pieza de la implementación, bien hecha, deja algo que una IA puede leer. Mal hecha, deja algo que una IA va a leer igual, con la misma confianza.
:::

---

^^ Módulo 13 / La lista del implementador
## Diez preguntas antes de activar una función de IA

> No hace falta saber de IA para hacerlas. Hace falta que **alguien en la entidad las haga**, y que la respuesta quede escrita. Es lo que se lleva de este módulo.

| # | La pregunta | Unidad |
|---|---|---|
| 1 | ¿Los datos sobre los que va a trabajar están **estructurados**, o son archivos? | 1 |
| 2 | ¿Quien la va a usar sabe **escribir una instrucción** con rol, objetivo, información, restricciones y formato, y **verificar** lo que vuelve? | 1 |
| 3 | ¿De qué **color** es la información que va a leer, y la herramienta está aprobada para ese color? | 2 |
| 4 | ¿Qué dice el **BEP o el EIR** sobre campos obligatorios, formatos abiertos y cuentas de servicio? | 2 |
| 5 | ¿De qué **estado del CDE** va a leer, con **qué cuenta** entra, y quién responde por ella? | 3 |
| 6 | ¿**Solo lee**, o también escribe? Si escribe, ¿quién lo firmó? | 3 |
| 7 | ¿La **regla** que va a aplicar está escrita con sus cinco casillas, y quién es el dueño? | 4 |
| 8 | ¿La función está **anunciada, en vista previa, en beta o disponible**, en español, y dónde procesa los datos? | 4 |
| 9 | ¿Las variables con las que anticipa **existen el día de la predicción**, y entrega un rango o una cifra? | 5 |
| 10 | ¿Qué **evidencia** cierra lo que encuentra, contra qué versión, y quién la firma? | 6 |

:::note
Las fichas de bolsillo resumen cada objeto en una hoja imprimible: <a href="doc.html#d=fichas/ficha-02-agente" target="_blank" rel="noopener">La Ficha del Agente</a> · <a href="doc.html#d=fichas/ficha-04-semaforo" target="_blank" rel="noopener">El Semáforo del Dato</a> · <a href="doc.html#d=fichas/ficha-06-enchufe" target="_blank" rel="noopener">El Enchufe</a> · <a href="doc.html#d=fichas/ficha-08-ventanilla" target="_blank" rel="noopener">La Ventanilla</a> · <a href="doc.html#d=fichas/ficha-09-banda" target="_blank" rel="noopener">La Banda</a>. Son material del Curso BIM + IA y sus ejemplos vienen de otro proyecto; los objetos son los mismos.
:::

---

^^ Módulo 13 / Entrega
## Qué se entrega, y cómo

:::split
:::card [El cuaderno de trabajo] Seis partes, una por unidad
Se llena en pantalla, se guarda solo en el navegador y se descarga al final en PDF o `.md`. Cada parte toma entre 45 minutos y una hora. **Se entrega completo**, con las seis partes.

<a href="doc.html#d=talleres/taller-13" target="_blank" rel="noopener">Abrir el cuaderno</a>
:::
:::card [El asistente de revisión] !Las pruebas, no el asistente
Se entrega la hoja con las pruebas y sus resultados, no el asistente ni los documentos con que se armó. Con el expediente ficticio del curso, o con una tarea propia si los documentos son verdes o ámbar.
:::
:::

| Pieza | Peso | Qué se evalúa |
|---|---|---|
| Cuaderno de trabajo, partes 1 a 5 | 50 % | Que cada ejercicio aplique el objeto de la unidad a un caso concreto, con fuente y criterio |
| Parte 6 · el asistente y sus pruebas | 30 % | Que las pruebas tengan respuesta esperada escrita antes de preguntar, y que lo que salió *No* se haya corregido |
| Autoevaluaciones de cada unidad | 20 % | Que se hayan hecho; no la nota |

:::note
Los plazos, el correo de entrega y el calendario sugerido están en <a href="doc.html#d=asincronico/programa-ia-implementacion-bim" target="_blank" rel="noopener">el programa del módulo</a>. Las dudas se atienden por el canal que fije la coordinación del curso.
:::

> **La IA no revisa el archivo: aplica las reglas que la entidad le dio.** Si la regla no está escrita, el asistente lo tiene que decir, y si la regla cambió, alguien tiene que avisarle.
