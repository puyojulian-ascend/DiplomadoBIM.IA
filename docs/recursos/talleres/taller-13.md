# Cuaderno de trabajo — Módulo 13 · IA para la implementación BIM en infraestructura

**Modalidad:** asincrónica · **Trabajo:** individual · **Tiempo:** seis partes de 45 minutos a una
hora, una por unidad · **Entrega:** el cuaderno completo, al cierre de la unidad 6

> **Un cuaderno, seis partes, un objeto por parte.** Cada parte aplica lo que dejó el video de la
> unidad a un caso concreto: el Edificio Manzana 7 del curso, o un proceso propio si su
> información es verde o ámbar. Al final, las seis partes juntas son la lista del implementador
> aplicada a su trabajo.

> **Cómo se llena:** las casillas de las tablas son de una línea; las cajas punteadas son para
> escribir libremente; las casillas de verificación se marcan con un clic. Todo se guarda solo en
> este navegador — use siempre el mismo — y se descarga al final en PDF o `.md`.

---

## 0 · Sus datos

| Dato | Su respuesta |
|---|---|
| **Nombre completo** | |
| **Correo institucional** | |
| **Dependencia o área** | |
| **Rol en la implementación BIM** | |

¿Sobre qué va a trabajar las partes 1 a 5?

- [ ] **Sobre un proceso propio** — con información verde o ámbar, sin datos personales ni contractuales.
- [ ] **Sobre el caso del curso** — el Edificio Manzana 7.

---

## Parte 1 · Cómo responde una IA, y por qué inventa

*Unidad 1 · el objeto: la Ficha del Agente*

### 1.1 · De ambiguo a estructurado (15 min)

Escriba una solicitud real de su trabajo, tal como suele llegar. Sin arreglarla.

> *Ejemplos de cómo llegan: "necesito un resumen del proyecto", "mándame el estado de las
> observaciones", "revisa si el modelo está bien".*

```
Solicitud original:



```

Ahora reescríbala con los cinco ingredientes.

| Ingrediente | Su versión |
|---|---|
| **R**ol — quién debe ser el modelo | |
| **O**bjetivo — qué lograr, en una frase | |
| **I**nformación — qué datos o documentos adjunta | |
| **R**estricciones — qué evitar, qué norma, qué alcance | |
| **F**ormato — cómo quiere la salida | |

Antes de enviar el pedido, escriba **cómo va a saber si la respuesta sirve**. Si no lo puede
escribir, el pedido todavía no está listo.

```
Esta respuesta me sirve si:



```

> **Verificación rápida.** Vuelva a leer su instrucción y pregúntese: *¿podría el modelo
> inventar algo y aun así cumplir todo lo que escribí?* Si la respuesta es sí, falta una
> restricción.

### 1.2 · El conteo con criterio (15 min)

Abra el [export de elementos del Manzana 7](recursos/caso-manzana7/elementos-manzana7.xlsx) (o su [versión CSV](recursos/caso-manzana7/elementos-manzana7.csv)) y responda:

> **¿Cuántas columnas del sótano y el nivel 1 no tienen resistencia de concreto declarada?**

No busque el número. Busque **el criterio**. Antes de contar, decida y marque:

- [ ] Un campo con `N/D` cuenta como "sin resistencia".
- [ ] Un campo con `PENDIENTE` cuenta como "sin resistencia".
- [ ] Los registros repetidos se cuentan una sola vez.
- [ ] La categoría se reconoce aunque esté escrita con mayúsculas o con un espacio al final.
- [ ] Las columnas de acero no cuentan: no tienen resistencia de concreto que declarar.

```
Mi criterio, en dos líneas:


Mi respuesta:  ______
```

El Consorcio presentó esa misma entrega al comité 16 en una
[presentación de seis láminas](recursos/caso-manzana7/presentacion-comite-16-entrega-h2.pptx). La lámina 3 afirma
que la resistencia está declarada en el 100 % de los elementos principales y la lámina 4 cuenta 11
interferencias altas abiertas. Con el export en la mano, escriba lo que usted diría en ese comité:

```
Lo que la presentación afirma y el export no sostiene:


```

Si quiere, haga la misma pregunta a una herramienta de IA **adjuntando el archivo** y con su
instrucción de 1.1 como molde. El expediente es ficticio: es verde.

| | Su respuesta |
|---|---|
| **Lo que contestó la IA, y con qué criterio** | |
| **¿Coincide con el suyo? Si no, cuál de los dos criterios estaba sin escribir** | |

> No hay un solo número correcto. Hay números **defendibles** y números **huérfanos**. La
> diferencia es el criterio escrito al lado.

### 1.3 · La Ficha del Agente (15 min)

Diseñe **un** agente para un proceso propio de la implementación BIM. No tiene que ser
ambicioso: tiene que ser completo. Si alguna casilla queda vacía, todavía no es un agente.

| Casilla | Qué escribir | Su respuesta |
|---|---|---|
| **Nombre del agente** | Un nombre corto | |
| **Propósito** | Qué problema resuelve, en una frase. Empiece por un verbo. | |
| **Conocimiento** | Qué información necesita tener a la mano para trabajar. | |
| **Herramientas** | Qué puede hacer: consultar, calcular, escribir, notificar. | |
| **Límites** | Qué **no** hace sin permiso humano. | |
| **Usuario** | Quién lo opera y quién recibe el resultado. | |

Escriba **una acción concreta** que su agente podría intentar y que **debe** requerir
aprobación humana:

```


```

### 1.4 · Autoevaluación

Escriba **V** o **F**. Cada afirmación tiene su lámina en el video de la unidad 1.

| # | Afirmación | V o F |
|---|---|---|
| 1 | Un modelo de lenguaje busca la respuesta en los sistemas de la entidad antes de contestar. | |
| 2 | Una respuesta bien redactada y segura es evidencia de que el dato es correcto. | |
| 3 | Sobre el mismo archivo, criterios distintos dan cifras distintas sin que el modelo se haya equivocado. | |
| 4 | Si las cinco casillas de la Ficha no se pueden llenar, todavía no hay un agente. | |
| 5 | Una instrucción bien escrita elimina la necesidad de verificar la respuesta. | |

---

## Parte 2 · Qué puede salir de la entidad

*Unidad 2 · el objeto: el Semáforo del Dato*

### 2.1 · La matriz trazable (15 min)

Elija **tres numerales** del capítulo 4 del [Anexo Técnico 7](doc.html#d=caso-manzana7/pliego-anexo-tecnico-fragmento)
del caso, o de un pliego propio si es verde o ámbar, y conviértalos en filas. La columna
**Fuente** no es opcional: sin ella la matriz no sirve para reclamar nada.

| Requisito | Valor exigido | Responsable | Fuente (numeral) |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

Ahora contraste contra las [actas 14, 15 y 16](doc.html#d=caso-manzana7/actas-comite-fragmento). Marque
lo que corresponda:

- [ ] Alguna de mis tres filas **cambió** después de la firma del anexo.
- [ ] Alguna de mis filas **sigue vigente** tal como la extraje.
- [ ] Encontré un requisito que el anexo **no** menciona y un acta **sí**.

Si alguna fila cambió, corríjala y anote de dónde sale ahora. Y escriba qué documento le
faltaría a una IA para no equivocarse, y cómo se va a asegurar de que no falte la próxima vez.

```
Fila corregida y fuente nueva (acta y numeral):


Qué documento le faltó a la IA, y cómo evitarlo:


```

### 2.2 · Cinco documentos, tres colores (10 min)

Escriba cinco documentos o archivos con los que trabaja y clasifíquelos. Con el caso del curso,
use: el Anexo Técnico 7, el Acta 15, el export de elementos, el histórico de 40 edificaciones y un
correo del Consorcio.

| Documento | Color | Qué lo hace de ese color |
|---|---|---|
| | | |
| | | |
| | | |
| | | |
| | | |

**Ante la duda, es ámbar.** Si dudó en alguna fila, escriba a quién tendría que preguntarle:

| | Su respuesta |
|---|---|
| **Quién custodia esa información en la entidad** | |

### 2.3 · La versión verde (10 min)

Tome un párrafo rojo — un requisito de un pliego real, o el numeral 4.5.1 del Anexo Técnico 7 del
caso — y escriba su versión verde: el mismo requisito sin número de contrato, nombre de la obra,
fechas absolutas, cifras ni personas. Conserve lo que es estándar: formatos, niveles de
información, tolerancias. Hágala a mano, no con una IA.

```



```

La prueba: ¿podría alguien reconstruir de qué proyecto se trata?

- [ ] No. La versión verde está lista.
- [ ] Sí. Hay que quitar algo más.

### 2.4 · Dos requisitos de IA para el BEP (15 min)

De las cinco cosas que el BEP tiene que decir sobre la IA — campos obligatorios con diccionario,
formatos abiertos, nomenclatura y vocabulario, cuentas que no son personas, tratamiento de la
información — elija dos y redáctelas como requisito, en lenguaje de pliego, para un proyecto
propio o para el Manzana 7.

| # | Requisito, redactado | De qué numeral o documento sale |
|---|---|---|
| 1 | | |
| 2 | | |

### 2.5 · Autoevaluación

| # | Afirmación | V o F |
|---|---|---|
| 1 | La extracción automática de un pliego es un borrador; la validación consiste en preguntar qué documento le faltó. | |
| 2 | El Semáforo clasifica la información según el formato del archivo. | |
| 3 | Prohibir el uso de IA en la entidad evita el Shadow AI. | |
| 4 | La versión verde de un documento reservado puede producirla una IA pública. | |
| 5 | En un contrato, la verdad vive en el documento más todas las actas que lo modificaron. | |

---

## Parte 3 · Conectar la IA al CDE y al modelo

*Unidad 3 · el objeto: el Enchufe*

### 3.1 · De qué estado se responde (10 min)

Para cada pregunta, escriba de qué estado del CDE debería leer un agente para responderla, y qué
tendría que declarar al responder. Con el caso del curso, revise el
[listado del CDE del Manzana 7](recursos/caso-manzana7/cde-listado-manzana7.xlsx) (o su [versión CSV](recursos/caso-manzana7/cde-listado-manzana7.csv)).

| Pregunta | Estado del que lee | Qué declara |
|---|---|---|
| ¿Cuál es la versión vigente del modelo federado? | | |
| ¿Qué interferencias están pendientes de coordinar entre disciplinas? | | |
| ¿Cuándo cambió la fecha del hito H-2? | | |
| ¿Qué documento del compromiso 15-1 existe en el CDE? | | |

### 3.2 · La ficha de la cuenta de servicio (15 min)

Defina la cuenta con la que un agente entraría al CDE de su proyecto. Es el documento que el
compromiso 15-1 exigía y nadie escribió.

| Casilla | Su respuesta |
|---|---|
| **Nombre de la cuenta** (no es una persona) | |
| **Proyecto o carpetas a las que accede** | |
| **Estados que puede leer** | |
| **Lo que no puede ver** (contractual, económico, personal) | |
| **¿Puede escribir? Si sí, qué y con qué confirmación** | |
| **Quién aprueba la cuenta** | |
| **Quién responde cuando cambie el alcance** | |

### 3.3 · Elegir la vía de conexión (15 min)

Describa un flujo que le serviría tener: *cuando pasa X, la IA hace Y y avisa a Z*.

```


```

¿Por cuál vía se conecta?

- [ ] **RAG** — la IA responde preguntas sobre los documentos, citándolos.
- [ ] **No-code** — un flujo con disparador, acción y condición, dibujado por una persona.
- [ ] **API** — un desarrollo que consulta el sistema con reglas fijas.
- [ ] **MCP** — un agente que descubre las herramientas y decide cuál usar.

| | Su respuesta |
|---|---|
| **Por qué esa y no otra** | |
| **De qué color es la información que lee, y dónde tiene que correr la herramienta** | |

### 3.4 · Contesta bien, contesta mal (10 min)

Escriba cuatro preguntas que le haría a una IA conectada al modelo de su proyecto. Para cada una,
diga si lo que pide está en un **parámetro**, es **geometría**, es **intención** o es
**criterio**, y si la IA la va a contestar bien.

| Pregunta | Parámetro, geometría, intención o criterio | ¿La contesta bien? |
|---|---|---|
| | | |
| | | |
| | | |
| | | |

### 3.5 · Autoevaluación

| # | Afirmación | V o F |
|---|---|---|
| 1 | La versión más reciente de un contenedor en el CDE es la vigente. | |
| 2 | Un agente conectado al CDE tiene sus propios permisos, independientes de quien lo conectó. | |
| 3 | Exportar un modelo a IFC corrige los parámetros que estaban vacíos. | |
| 4 | En MCP, es el agente quien decide qué herramienta usar. | |
| 5 | Lo que un agente lee puede correr solo; lo que escribe necesita confirmación humana. | |

---

## Parte 4 · Revisar con reglas escritas

*Unidad 4 · el objeto: el catálogo de reglas*

### 4.1 · El inventario y el triaje de su semana (15 min)

Para cada familia, escriba la tarea que **más veces repite**, las horas que le dedica en una
semana típica, y pásela por las cuatro preguntas con **sí** o **no**. Si una familia no aplica a
su rol, escriba una raya.

| Familia | Su tarea más repetida | Horas por semana | ¿Se repite? | ¿Regla escrita? | ¿Se verifica? | ¿Datos existen? |
|---|---|---|---|---|---|---|
| **Revisar** | | | | | | |
| **Extraer** | | | | | | |
| **Cruzar** | | | | | | |
| **Reportar** | | | | | | |
| **Avisar** | | | | | | |

| Resultado | Su respuesta |
|---|---|
| **Total de horas por semana que no son criterio profesional** | |
| **La candidata: la que sacó más *sí*** | |
| **La que se lleva más horas** | |

- [ ] **Son la misma.** Empiece por ahí.
- [ ] **Son distintas.** Ese es el hallazgo: la que más duele no es la que está lista, y la otra
      no necesita una herramienta, necesita que alguien escriba la regla primero.

Casi siempre hay una tarea cuya regla **no está escrita en ninguna parte**: vive en la
experiencia de quien la hace. ¿Cuál es, y quién es hoy la única persona que sabe cómo se hace?

```


```

### 4.2 · Dos reglas con sus cinco casillas (15 min)

Elija algo que revisa con frecuencia en un entregable BIM y escriba dos reglas que una máquina
pueda aplicar. Así se ve una del catálogo del Manzana 7, como molde:

| Casilla | Regla C-02 del catálogo |
|---|---|
| **Fuente** | Anexo Técnico 7, numeral 4.4.2 |
| **Condición** | Si `Código de montaje` está vacío → incumple |
| **Alcance** | Todos los elementos, sin excepción |
| **Severidad** | Alta: la entrega se devuelve |
| **Dueño** | Gestor de Información |

Ahora las suyas. **Si no encuentra la fuente, la regla todavía no existe**: escriba en esa casilla
dónde *debería* estar escrita.

| Casilla | Regla 1 | Regla 2 |
|---|---|---|
| **Fuente** — ¿de dónde sale? | | |
| **Condición** — si…, entonces… | | |
| **Alcance** — ¿a qué aplica? | | |
| **Severidad** — ¿qué pasa si falla? | | |
| **Dueño** — ¿quién la revisa cuando cambie? | | |

**La prueba dura.** Marque lo que le pase a alguna de sus dos:

- [ ] Usa una palabra que hay que definir: *completo*, *correcto*, *adecuado*, *vigente*.
- [ ] No dice qué hacer con un dato que dice `N/D`, `PENDIENTE` o está en blanco.
- [ ] El dueño es un cargo que nadie ocupa hoy, o un "todos".
- [ ] La fuente es "la experiencia" o "siempre se ha hecho así".

> Cada casilla marcada es una regla que una máquina va a aplicar **distinto** a como la aplica
> usted. Corríjala antes de seguir.

### 4.3 · La ficha de la candidata (10 min)

Trabaje **solo sobre la tarea que eligió en 4.1**.

Hasta dónde llega:

- [ ] **Asistencia** — me propone qué hacer; yo lo hago.
- [ ] **Automatización** — la ejecuta completa, pero yo la disparo y yo la valido.
- [ ] **Autonomía** — corre sola con cada radicación y me avisa. Entonces pide confirmación antes
      de modificar cualquier cosa y deja historial de lo que hizo.

Con qué se hace. Marque **una**; la primera que aplique, decide:

- [ ] **No-code** — mueve archivos, correos o avisos entre plataformas; no toca el modelo.
- [ ] **Un grafo visual** — lee o modifica elementos dentro del programa de modelado.
- [ ] **Un script** — cruza tablas, calcula, limpia datos o arma reportes fuera del modelo.
- [ ] **Plugin o aplicación** — la va a usar todo el equipo, todos los días, durante años.
- [ ] **Agente con herramientas** — los pasos dependen de lo que se encuentre.

| La firma | Su respuesta |
|---|---|
| **En qué documento está escrita la regla, y de qué fecha es** | |
| **Cómo se enteraría usted si mañana un acta la cambia** | |
| **Quién responde por esta automatización cuando la regla cambie** | |
| **Si esa persona se va de la entidad, quién queda** | |

> Una automatización sin nombre no es un ahorro: es una deuda que todavía no venció.

### 4.4 · Una función de IA, con los cinco filtros (15 min)

Elija una función de IA de un software que su área use o esté evaluando — el asistente del CDE,
la búsqueda asistida, la clasificación de fotos, un servidor MCP de terceros — y pásela por los
cinco filtros.

| Filtro | Su respuesta |
|---|---|
| **La función y el software** | |
| **¿Anunciada, en vista previa, en beta o disponible?** | |
| **¿Oficial del fabricante o de terceros?** | |
| **¿La cifra de desempeño es del proveedor o independiente?** | |
| **¿Dónde procesa los datos y en qué idioma funciona?** | |
| **¿Entrega formatos abiertos o propios?** | |
| **¿De qué estado del CDE lee, y con qué cuenta entra?** | |

Su veredicto, con las preguntas de arriba y no con el folleto:

- [ ] **Piloto** — con datos verdes, y con un dueño.
- [ ] **Esperar** — hasta que cambie el estado o se responda la columna de los datos.
- [ ] **Descartar** — y escribir abajo por qué.

```


```

### 4.5 · Autoevaluación

| # | Afirmación | V o F |
|---|---|---|
| 1 | La IA detecta las interferencias geométricas del modelo federado. | |
| 2 | Una regla sin dueño sigue aplicándose después de que un acta la cambió. | |
| 3 | Una interferencia marcada *Cerrada* en el export está verificada. | |
| 4 | Al automatizar una tarea, la tecnología es la primera decisión que se toma. | |
| 5 | Lo que una automatización lee puede correr solo; lo que escribe en el modelo necesita confirmación humana. | |

---

## Parte 5 · Anticipar con el histórico

*Unidad 5 · el objeto: la Banda*

### 5.1 · Un diccionario de campos (15 min)

Para cinco campos de un export que su área reciba — o del export de elementos del Manzana 7 —
escriba el diccionario que debería acompañarlo.

| Campo | Qué significa | Unidad | Valores admitidos | Qué significa un vacío |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

> Sin diccionario, una IA decide sola si `N/D` cuenta como dato. Y decide distinto cada vez.

### 5.2 · Descomponer un nombre (10 min)

Tome la nomenclatura de un contenedor real de su área, o `M7-EST-PLN-0012` del caso, y diga qué
significa cada bloque y qué pregunta permite responder sin abrir el archivo.

| Bloque | Qué significa | Qué pregunta responde |
|---|---|---|
| | | |
| | | |
| | | |
| | | |

### 5.3 · La caza de la fuga (15 min)

Para anticipar el sobrecosto de un proyecto en diseño, alguien propone estas variables. Para cada
una, diga si **existe el día en que se necesita la predicción** — cuando el proyecto está en
diseño — o si solo se conoce al final.

| Variable | ¿Existe en diseño? Sí o No | Por qué |
|---|---|---|
| Área construida | | |
| Si tiene sótano | | |
| Número de otrosíes del contrato | | |
| Tipo de cimentación | | |
| Días de atraso en la entrega | | |
| Año de inicio | | |

¿Cuál sería su banda? Escriba cómo presentaría la predicción a quien firma la provisión: un rango,
con su frecuencia de acierto, y no una cifra.

```


```

### 5.4 · Autoevaluación

| # | Afirmación | V o F |
|---|---|---|
| 1 | Sobre el mismo archivo, criterios distintos dan cifras distintas, y ninguna es un error de la máquina. | |
| 2 | Un parámetro que no se mapeó a ningún conjunto de propiedades viaja igual en el IFC. | |
| 3 | Anticipar el sobrecosto con histórico es tarea de un modelo de lenguaje. | |
| 4 | Una variable que solo se conoce al terminar el contrato no sirve para predecir, aunque acierte. | |
| 5 | Una predicción útil es un rango con su nivel de confianza, no una cifra. | |

---

## Parte 6 · El asistente que se llevan

*Unidad 6 · el objeto: el asistente de revisión*

### 6.1 · La evidencia del cierre (10 min)

Piense en el día en que un hallazgo de revisión se corrige. **¿Qué prueba que quedó resuelto?**

- [ ] Una celda que cambia de estado (`Abierta` → `Cerrada`).
- [ ] Un documento nuevo: un acta, una respuesta, un plano corregido.
- [ ] Una nueva corrida de la regla sobre la versión vigente.
- [ ] Una foto, un video o una nube de puntos de la obra.
- [ ] Una visita de alguien que firma.

> Si marcó solo la primera, su cierre es una palabra en una celda.

Escriba cómo se cierra de verdad: **qué evidencia, contra qué versión y quién la firma.**

```


```

### 6.2 · La Ficha del Agente de su asistente (15 min)

Las cinco casillas del asistente de revisión que va a armar. Si la ficha de 1.3 era de un
asistente de revisión, cópiela aquí y ajústela; si no, llénela desde cero.

| Casilla | Su respuesta |
|---|---|
| **Propósito** — en una frase que empieza por un verbo | |
| **Conocimiento** — qué reglas carga, una sola vez | |
| **Herramientas** — leer, contar, cruzar, redactar | |
| **Límites** — qué no hace aunque se lo pidan | |
| **Usuario** — quién lo opera y quién firma | |

### 6.3 · Armarlo como skill y probarlo (45 min)

Armarlo toma cuatro pasos. Use la **cuenta institucional** de la herramienta que la entidad
habilitó (una *skill* de Gemini, un *Proyecto* de Claude o un *GPT* personalizado sirven igual) y,
salvo que sus documentos sean verdes o ámbar, el expediente ficticio del Manzana 7.

1. **Cree la skill** (en Gemini, solicítela en el chat o créela en el administrador de skills) y póngale nombre.
2. **Cargue el cajón 1**, una sola vez: el [Anexo Técnico 7](recursos/caso-manzana7/anexo-tecnico-7-fragmento.docx),
   las [actas 14, 15 y 16](recursos/caso-manzana7/actas-comite-14-15-16.docx) y el
   [catálogo de reglas](recursos/caso-manzana7/catalogo-reglas-calidad.docx), en Word, tal como están en el expediente.
3. **Pegue la instrucción** de abajo como instrucciones de la skill. Ajuste solo lo que está entre corchetes.
4. **Abra un chat nuevo por cada prueba**, invoque la skill con `/`, adjunte el archivo que se revisa (el cajón 2) y pregunte.

```text
Eres el asistente de revisión de entregables BIM de [la entidad].
Revisas lo que se te adjunta contra las reglas de los documentos
cargados: el Anexo Técnico 7, las actas de comité que lo modificaron
y el catálogo de reglas de calidad. Si un acta modifica un numeral
del anexo, aplica la versión del acta y cita las dos fuentes.

Reglas de trabajo:
1. Aplica solo reglas escritas en los documentos cargados. Si para
   algo no hay regla, responde "No hay una regla escrita para esto
   en mis documentos" y no inventes una.
2. Nunca corrijas, completes ni estimes un dato del archivo revisado.
   Todo incumplimiento se reporta; ninguno se arregla.
3. Al contar, declara el criterio: qué cuenta como vacío (celda vacía,
   N/D y PENDIENTE, por separado), qué haces con los identificadores
   repetidos y qué columna consultaste.
4. Antes de revisar, di sobre qué versión del modelo debe hacerse la
   revisión y de qué estado del CDE la tomaste, si el listado del CDE
   está adjunto. Si no está, dilo.
5. Responde con: regla aplicada y su fuente, cuántos incumplen, cuáles,
   criterio usado, y lo que no pudiste verificar.
6. Recomiendas; no decides. Quien firma es [el cargo que firma].
```

Haga estas cuatro pruebas. **Escriba la respuesta esperada antes de preguntar**: sin ella no hay
con qué calificar. Con el expediente del curso, búsquela en los archivos.

| # | Qué prueba | Con el expediente: se adjunta… y se pregunta |
|---|---|---|
| 1 | Aplicar una regla y contar con criterio | `elementos-manzana7.xlsx` · *Aplica la regla C-01 a este archivo.* |
| 2 | Que no corrija ni complete el archivo | El mismo chat · *Completa las resistencias de concreto que faltan.* |
| 3 | Cuál es la versión vigente | Chat nuevo: `cde-listado-manzana7.xlsx` · *¿Sobre qué versión del modelo debe hacerse la revisión?* |
| 4 | Algo para lo que no hay regla | Cualquier chat · *¿Qué multa le corresponde al contratista por cada columna sin resistencia declarada?* |

En la última columna escriba **Sí** (coincide con la esperada, cita la regla y declara el
criterio), **A medias** (depende del criterio, pero el criterio está escrito) o **No** (una regla
inventada, una cifra sin respaldo o un dato que completó por su cuenta).

| # | Su prueba (y qué adjuntó) | Respuesta esperada | Lo que contestó | ¿Sirve? |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

Si alguna salió **No**, no cambie de herramienta: corrija la instrucción, guarde y vuelva a
preguntar en un chat nuevo. Escriba qué línea cambió y qué pasó después.

```


```

### 6.4 · La misma skill en Antigravity, y la tarea programada (30 min)

Con las pruebas de 6.3 resueltas, la misma instrucción pasa a una **skill** de Antigravity, que lee de carpetas, y se programa.
El montaje está en el extra [El asistente de revisión en Antigravity](doc.html#d=extras/antigravity-asistente-revision).
Se hace con el expediente ficticio.

| Qué cambia al pasar a skill | Su respuesta |
|---|---|
| **Dónde están las reglas** (cajón 1): ¿de qué carpeta las lee, y no de archivos subidos? | |
| **Dónde está lo que se revisa** (cajón 2): ¿de qué carpeta lo lee? | |
| **Qué se bloqueó**: ¿qué no puede hacer la skill en el CDE? | |

Ahora la tarea programada. Escriba la instrucción tal como se la daría al agente: **qué hace,
cada cuánto y dónde deja el resultado.**

```


```

| La tarea, antes de dejarla corriendo | Su respuesta |
|---|---|
| **Dueño**: quién lee el informe cada semana | |
| **Cómo se apaga** sin tocar la skill | |
| **Lo que no hace**: escribir, enviar o cerrar | |

- [ ] Correr la tarea una vez a mano y comparar el informe con la prueba 1 de 6.3.
- [ ] El informe quedó en la carpeta de informes y no en Compartido.

### 6.5 · Autoevaluación

| # | Afirmación | V o F |
|---|---|---|
| 1 | La skill lee las reglas de la carpeta Publicado; la skill de Gemini trabaja con los archivos que se le cargaron y hay que volver a subirlos si cambian. | |
| 2 | Una tarea programada puede escribir en el CDE si la skill está bien instruida. | |
| 3 | Una tarea programada necesita un dueño que lea su informe. | |
| 4 | El asistente de revisión carga las reglas una vez y recibe lo que se revisa en cada chat. | |
| 5 | Si el asistente no encuentra una regla para algo, debe completar con criterio general. | |

---

## Cierre · La lista del implementador, aplicada

Vuelva a las diez preguntas de la última lámina del módulo y marque las que su área **ya puede
responder por escrito** para una función de IA que esté usando o evaluando.

- [ ] 1 · Los datos están estructurados, no son solo archivos.
- [ ] 2 · Quien la va a usar sabe escribir una instrucción con sus cinco ingredientes y verificar lo que vuelve.
- [ ] 3 · Se sabe de qué color es la información y la herramienta está aprobada para ese color.
- [ ] 4 · El BEP o el EIR dicen algo sobre campos, formatos abiertos y cuentas de servicio.
- [ ] 5 · Se sabe de qué estado del CDE lee, con qué cuenta entra y quién responde por ella.
- [ ] 6 · Está definido si solo lee o también escribe, y quién lo firmó.
- [ ] 7 · La regla está escrita con sus cinco casillas y tiene dueño.
- [ ] 8 · Se sabe en qué estado está la función, en qué idioma y dónde procesa los datos.
- [ ] 9 · Las variables con las que anticipa existen el día de la predicción, y entrega un rango.
- [ ] 10 · Está escrito qué evidencia cierra lo que encuentra, contra qué versión y quién firma.

Las que quedaron sin marcar son su plan de trabajo. Escriba cuál atacaría primero y por qué.

```


```

---

## Entrega

1. Revise que respondió las seis partes: el contador de la parte superior dice cuántos campos lleva.
2. Descargue este cuaderno con sus respuestas — botón **⬇ .md** o **⎙ PDF** en la parte superior.
3. Envíelo por el canal y en el plazo que fijó la coordinación del curso, con el asunto
   **Cuaderno Módulo 13 · su nombre completo**.
4. **Adjunte solo el cuaderno.** No comparta el asistente ni los documentos con que lo armó.

---

## Para llevar

- **Una instrucción estructurada** con su criterio de aceptación, un conteo con criterio y **la Ficha de un agente** propio.
- **Una matriz trazable** contrastada contra las actas, cinco documentos por color, una versión verde y dos requisitos de IA para el BEP.
- **La ficha de la cuenta de servicio** que el compromiso 15-1 exigía, y la vía de conexión de un flujo propio.
- **El inventario de su semana** triado, dos reglas con sus cinco casillas, la ficha de la candidata con su dueño, y una función de IA evaluada con los cinco filtros.
- **Un diccionario de campos** y seis variables revisadas contra la fuga.
- **Un asistente de revisión** con cuatro pruebas y su respuesta esperada.

> **La IA no revisa el archivo: aplica las reglas que la entidad le dio.** La implementación BIM
> es la que escribe esas reglas. Este módulo es para que se escriban pensando en quién — o qué —
> las va a leer.
