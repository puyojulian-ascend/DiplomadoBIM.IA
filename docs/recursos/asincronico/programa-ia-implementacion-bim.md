# Programa — Módulo 13 · IA para la implementación BIM en infraestructura

> Módulo virtual asincrónico de 18 horas que cierra el curso **Implementación de la metodología
> BIM en proyectos de infraestructura** (IDU). Documento del programa: identificación, objetivos,
> estructura por unidades, distribución de las horas, metodología, evaluación y recursos.

---

## 1 · Identificación

| | |
|---|---|
| **Nombre** | Módulo 13 · IA para la implementación BIM en infraestructura |
| **Curso al que pertenece** | Curso virtual asincrónico: Implementación de la metodología BIM en proyectos de infraestructura |
| **Posición en el curso** | Módulo de cierre, posterior a los contenidos 1 a 12 del curso |
| **Modalidad** | Virtual asincrónica: video, lecturas, cuaderno de trabajo y autoevaluación por unidad |
| **Intensidad** | **18 horas** de trabajo del participante, en seis unidades de 3 horas |
| **Ritmo sugerido** | Una unidad por semana, seis semanas; o tres semanas a dos unidades por semana |
| **Público** | Colaboradores del IDU que participan en la implementación BIM: profesionales de las áreas técnicas, de contratación, de interventoría y de gestión de la información |
| **Requisitos** | Haber cursado los contenidos 1 a 12 del curso. No se requiere experiencia previa con herramientas de IA ni conocimientos de programación |
| **Herramientas** | Un navegador; la cuenta institucional de la herramienta de IA que la entidad habilitó, para el proyecto de cierre |
| **Organiza** | Ascend para el IDU |

---

## 2 · Justificación

Los contenidos 1 a 12 del curso dejan al participante con la implementación BIM completa: estándares,
usos, ciclo de vida, BEP, contratación, CDE, interoperabilidad, revisión, software, entregables y
control de obra. Lo que ninguno de ellos responde es qué ocurre cuando, sobre todo eso, se activa una
inteligencia artificial. Y eso ya está ocurriendo: las plataformas BIM que el sector usa incorporan
funciones de IA casi cada mes, sin contrato nuevo y muchas veces sin que nadie en la entidad las haya
decidido. Un colaborador que participa en la implementación va a encontrar esas funciones activadas,
va a recibir entregables producidos con ellas y va a tener que decidir qué datos pueden pasar por
ellas.

Este módulo se ocupa de esa pregunta: cómo
responde un modelo de lenguaje y por qué inventa; qué información puede salir de la entidad y hacia
dónde; cómo se conecta una IA al CDE y al modelo, y con qué permiso; qué hace falta escribir para
que una máquina revise un entregable; qué puede anticipar con el histórico de la entidad; y cómo
se arma un asistente de revisión propio, de skill en Gemini a skill en Antigravity y a tarea programada. Cada unidad entra directo en el problema,
sobre un solo caso.

Refuerza los pasos de la implementación que producen información legible por máquinas, y trata
qué información puede salir de la entidad y bajo qué condiciones. Todo se trabaja sobre un caso
ficticio: el módulo no cita planes, normas ni lineamientos reales con nombre, y la aplicación a los
de cada entidad queda para quien lo dicte y para los pliegos de cada proyecto.

El material proviene del Curso BIM + IA dictado por Ascend para el IDU entre agosto y septiembre de
2026, adaptado al formato asincrónico: sus seis objetos memorables, sus giros y los ejercicios de
sus hojas de taller, sobre un caso nuevo construido alrededor de un modelo estructural en Revit. La
trazabilidad está en la sección 11.

---

## 3 · Objetivos

### Objetivo general

Fortalecer la capacidad de los colaboradores del IDU para dirigir, exigir y supervisar el uso de
inteligencia artificial sobre la información que produce la implementación de la metodología BIM
en proyectos de infraestructura, con criterio sobre qué la hace posible, qué riesgos introduce y
qué debe quedar escrito antes de activarla.

### Objetivos específicos

1. Explicar cómo responde un modelo de lenguaje y por qué inventa; escribir una instrucción
   estructurada con criterio de aceptación; distinguir chatbot, asistente y agente, y describir un
   agente con la Ficha del Agente.
2. Convertir un requisito de información en una matriz trazable y contrastarla contra las actas;
   clasificar la información de un proyecto según lo que puede salir de la entidad; y redactar los
   requisitos que un BEP o un EIR deben incluir para que la IA trabaje sobre los entregables.
3. Decidir de qué estado del CDE lee una IA, con qué cuenta entra, por cuál de las cuatro vías se
   conecta, y qué puede y qué no puede responder sobre el modelo.
4. Identificar qué tareas de revisión se pueden automatizar y cuáles no; escribir reglas que una
   máquina pueda aplicar; distinguir detección de priorización; elegir el nivel de autonomía y la
   tecnología; y evaluar una función de IA de un software BIM con criterios verificables.
5. Reconocer qué le entrega a la IA un entregable bien nombrado y un IFC bien exportado; distinguir
   el trabajo del modelo de lenguaje en el 5D; y leer una predicción de costo como un rango con
   incertidumbre, detectando la fuga de información.
6. Definir qué evidencia cierra un hallazgo, y armar un asistente de revisión de entregables como
   skill de Gemini, llevarlo a una skill de Antigravity con sus pruebas, y programarle una tarea en solo lectura.

---

## 4 · Resultados de aprendizaje

Al terminar, el participante puede:

| # | Resultado observable | Dónde se evidencia |
|---|---|---|
| 1 | Reescribir una solicitud vaga con los cinco ingredientes y un criterio de aceptación, contar con criterio declarado y llenar la Ficha de un agente propio | Cuaderno, parte 1 |
| 2 | Extraer tres requisitos con su fuente y contrastarlos contra las actas; clasificar documentos propios por color; escribir una versión verde y dos requisitos de IA para un BEP | Cuaderno, parte 2 |
| 3 | Definir la cuenta de servicio de un agente, elegir la vía de conexión de un flujo propio y clasificar lo que una IA conectada al modelo contesta bien y mal | Cuaderno, parte 3 |
| 4 | Inventariar y triar su semana, escribir dos reglas con sus cinco casillas, fichar la automatización candidata con su dueño y evaluar una función de IA con los cinco filtros | Cuaderno, parte 4 |
| 5 | Construir un diccionario de campos y detectar la fuga de información en un conjunto de variables | Cuaderno, parte 5 |
| 6 | Definir la evidencia de cierre de un hallazgo y probar un asistente de revisión con respuesta esperada escrita | Cuaderno, parte 6 |

---

## 5 · Relación con los contenidos del curso

Esta tabla dice, para cada contenido del curso, en qué unidad entra la IA sobre él y qué agrega el
módulo.

| Contenido del curso | Unidad | Lo que el módulo agrega |
|---|---|---|
| 1 · Generalidades de la metodología BIM y transformación digital | 1 | La IA busca y predice: lee lo que se le entrega y devuelve lo más probable. Las seis capas vistas desde lo que la IA puede hacer encima de cada una |
| 2 · Estándares BIM, normativa nacional e internacional | 2 | El EIR convertido en matriz trazable; el marco de uso de IA en el sector público aplicado al Semáforo |
| 3 · Usos BIM y dimensiones aplicadas a proyectos de infraestructura | 5 | Qué tipo de IA interviene en cada tarea del 5D; la IA selecciona e interpreta, el software calcula |
| 4 · Ciclo de vida del proyecto y niveles de madurez BIM | 1 | Un nivel de madurez es un nivel de datos; sin capas, la IA produce demostraciones |
| 5 · Plan de Implementación BIM (BEP/PEB) | 2 | Las cinco cosas que el BEP tiene que decir sobre la IA |
| 6 · Planeación de proyectos y contratación con enfoque BIM | 2 | El Semáforo del Dato, el Shadow AI y la cláusula de tratamiento de información que ya existe |
| 7 · Entorno Común de Datos (CDE) y trabajo colaborativo | 3 | De qué estado lee un agente; el cuarto actor y la cuenta de servicio |
| 8 · Interoperabilidad, formatos abiertos e intercambio de modelos | 3 | El formato no arregla el dato; las cuatro vías de conexión; la Ventanilla |
| 9 · Revisión de modelos y auditoría de diseños BIM | 4 | Qué se automatiza; de requisito a regla; el catálogo; detectar no es priorizar; cerrada no es verificada |
| 10 · Software para modelado y coordinación BIM | 4 | La matriz de decisión; los cinco filtros para leer una ficha de producto, en el cuaderno |
| 11 · Entregables BIM: nomenclatura, IFC y presupuesto 5D | 5 | La IA en 5D, con el asistente que busca patrones; la Banda y la fuga; la nomenclatura y el diccionario de campos, en el cuaderno |
| 12 · Gestión de la información y control de obra con BIM | 6 | El asistente de revisión: la skill en Gemini, la skill en Antigravity y la tarea programada |

---

## 6 · Estructura por unidades y distribución de las 18 horas

Cada unidad tiene la misma forma: un video, dos o tres lecturas cortas, una parte del cuaderno de
trabajo, una autoevaluación y un espacio de consulta. Las horas son de **trabajo del participante**,
no de video: el video dura entre 30 y 40 minutos y es la pieza más corta de cada unidad.

| Unidad | Video | Lecturas | Cuaderno | Autoevaluación | Consulta y foro | **Total** |
|---|---|---|---|---|---|---|
| 1 · Cómo responde una IA, y por qué inventa | 0,5 h | 0,75 h | 1,25 h | 0,25 h | 0,25 h | **3,0 h** |
| 2 · Qué puede salir de la entidad | 0,75 h | 0,5 h | 1,25 h | 0,25 h | 0,25 h | **3,0 h** |
| 3 · Conectar la IA al CDE y al modelo | 0,75 h | 0,5 h | 1,25 h | 0,25 h | 0,25 h | **3,0 h** |
| 4 · Revisar con reglas escritas | 0,75 h | 0,5 h | 1,25 h | 0,25 h | 0,25 h | **3,0 h** |
| 5 · Anticipar con el histórico | 0,75 h | 0,5 h | 1,25 h | 0,25 h | 0,25 h | **3,0 h** |
| 6 · El asistente que se llevan | 0,5 h | 0,5 h | 1,5 h | 0,25 h | 0,25 h | **3,0 h** |
| **Total** | **4,0 h** | **3,25 h** | **7,75 h** | **1,5 h** | **1,5 h** | **18,0 h** |

### Qué hay en cada unidad

Las fichas de bolsillo y la hoja de repaso son material del Curso BIM + IA: resumen los mismos
objetos, pero sus ejemplos vienen de otro proyecto. Se leen como lectura opcional.

Desde la unidad 2, cada video sigue la estructura de capítulo de las sesiones del curso: una
apertura (qué quedó de la unidad anterior, qué se ve en esta, qué objeto se lleva y qué documentos
conviene tener abiertos); el caso de hoy, una escena del Manzana 7 que termina en la pregunta de la
unidad; el desarrollo; el giro; la resolución, que responde esa pregunta con cifras del expediente y
deja planteada la de la unidad siguiente; y el cierre con el objeto.

**Unidad 1 · Cómo responde una IA, y por qué inventa** — parte de los contenidos 1 y 4 · objeto: la
Ficha del Agente

- **Video** (láminas *Unidad 1*): qué es la IA, técnicamente y en el día a día de un usuario BIM; busca y predice; la ventana de contexto; las seis capas; la
  instrucción estructurada R·O·I·R·F y el criterio de aceptación; chatbot, asistente y agente; la
  Ficha del Agente; el giro: impecable, segura y falsa.
- **Lecturas**: brief del caso Edificio Manzana 7; export de elementos del Manzana 7 (CSV o Excel); ficha
  *La Ficha del Agente* y hoja de repaso, secciones 01 y 02 (opcionales).
- **Cuaderno, parte 1**: de ambiguo a estructurado; el conteo con criterio sobre el export del
  Manzana 7; la Ficha de un agente propio.
- **Autoevaluación**: cinco afirmaciones para marcar verdadero o falso, con la lámina que las responde.

**Unidad 2 · Qué puede salir de la entidad** — parte de los contenidos 2, 5 y 6 · objeto: el
Semáforo del Dato

- **Video**: el caso de hoy; de 180 páginas a una matriz trazable; el Semáforo; el Shadow AI y la cláusula que ya
  existía; el mismo párrafo en tres colores; lo que el BEP tiene que decir sobre la IA; el giro y la resolución: la
  matriz perfecta sobre el documento vencido.
- **Lecturas**: Anexo Técnico 7 del caso, numerales 4.1, 4.3, 4.4 y 4.7; actas 14 y 15; ficha
  *El Semáforo del Dato* y hoja de repaso, sección 04 (opcionales).
- **Cuaderno, parte 2**: la matriz trazable de tres numerales contrastada contra las actas; cinco
  documentos por color; la versión verde de un párrafo; dos requisitos de IA para el BEP.
- **Autoevaluación**.

**Unidad 3 · Conectar la IA al CDE y al modelo** — parte de los contenidos 7 y 8 · objeto: el
Enchufe

- **Video**: el caso de hoy; de qué estado lee un agente; el cuarto actor; fotocopia o llave: las
  cuatro vías; el CDE en el escritorio: la carpeta sincronizada y un agente de escritorio que la lee;
  la Ventanilla; el modelo por el enchufe: el mismo agente conectado al software de modelado, con
  las tres puertas y el ensayo en seco; de responder a operar; el giro y la resolución: funcionó,
  y escribió en el CDE.
- **Lecturas**: listado del CDE del Manzana 7 (CSV o Excel); Acta 15; fichas *El Enchufe* y *La Ventanilla*,
  hoja de repaso, secciones 06 y 08, y el extra *El asistente de revisión en Antigravity* del Curso
  BIM + IA, que describe la carpeta sincronizada y los permisos del agente con el caso de ese curso
  (opcionales).
- **Cuaderno, parte 3**: de qué estado se responde cada pregunta; la ficha de una cuenta de
  servicio; la vía de conexión de un flujo propio; cuatro preguntas al modelo clasificadas.
- **Autoevaluación**.

**Unidad 4 · Revisar con reglas escritas** — parte de los contenidos 9 y 10 · objeto: el catálogo
de reglas

- **Video**: el caso de hoy; las cinco familias y la prueba de las cuatro preguntas; de requisito a regla; el
  catálogo del Manzana 7; detectar no es priorizar; asistencia, automatización y autonomía, y la
  matriz de decisión; el giro y la resolución: cerrada no es verificada.
- **Lecturas**: catálogo de reglas de calidad del Manzana 7; informe de interferencias (CSV o Excel); hoja
  de repaso, secciones 07 y 10 (opcional).
- **Cuaderno, parte 4**: el inventario y el triaje de la semana; dos reglas con sus cinco casillas y
  la prueba dura; la ficha de la candidata con su dueño; una función de IA evaluada con los cinco
  filtros.
- **Autoevaluación**.

**Unidad 5 · Anticipar con el histórico** — parte de los contenidos 3 y 11 · objeto: la Banda

- **Video**: el caso de hoy; el 5D y el asistente que busca patrones de sobrecosto; la Banda: lo que dijeron los 40 edificios; el giro y la resolución: la variable que acertaba siempre.
- **Lecturas**: histórico de 40 edificaciones (CSV o Excel); listado del CDE (CSV o Excel); ficha *La Banda* y hoja
  de repaso, sección 09 (opcionales).
- **Cuaderno, parte 5**: un diccionario de campos; descomponer una nomenclatura propia; la caza de
  la fuga en seis variables.
- **Autoevaluación**.

**Unidad 6 · El asistente que se llevan** — parte del contenido 12 · objeto: el asistente de
revisión

- **Video**: la skill en Gemini; la skill en Antigravity; la tarea programada; la resolución; la lista del implementador.
- **Lecturas**: la guía del asistente de revisión, dentro de la parte 6 del cuaderno; actas 14 y
  16; el extra *El asistente de revisión en Antigravity*.
- **Cuaderno, parte 6**: la evidencia del cierre; la Ficha del Agente del asistente; cuatro pruebas
  con respuesta esperada; la misma skill en Antigravity; la tarea programada.
- **Autoevaluación** y **cierre**: la lista del implementador.

---

## 7 · Metodología

**Asincrónica y por unidades.** Cada unidad se puede completar en una sesión de trabajo de tres
horas o repartirse en la semana. El orden importa: cada unidad usa lo que dejó la anterior.

**Sobre lo ya construido.** El módulo supone la implementación BIM hecha: no explica qué es un CDE,
un BEP o un IFC. Cada unidad entra directo en lo que la IA hace con esa pieza, o en lo que necesita
y no encuentra.

**Un solo caso.** Todas las unidades trabajan sobre el Edificio Manzana 7, un edificio público
ficticio del que existe un modelo estructural en Revit, con su expediente completo: brief, anexo
técnico, actas, catálogo de reglas y cuatro exports en CSV, con copias en Word, Excel y PowerPoint tal como circulan en una entidad, incluida la presentación del Consorcio al comité 16. Los datos tienen defectos deliberados — identificadores repetidos, vocabulario
inconsistente, una versión reciente que no es la vigente — porque así llegan los archivos reales, y
la mitad de lo que hay que aprender es qué le pasa a una IA cuando los recibe.

**Un objeto por unidad.** Cada unidad deja una sola cosa que hay que recordar: la Ficha del Agente,
el Semáforo del Dato, el Enchufe, el catálogo de reglas, la Banda, el asistente de revisión. Todo lo
demás es el andamiaje para llegar a él.

**El giro.** Cada unidad tiene un momento en que la técnica recién explicada falla: la respuesta
impecable sin datos, la matriz perfecta sobre el documento vencido, el agente que entró con la
cuenta equivocada, la interferencia cerrada sobre un modelo viejo, la variable que acertaba porque ya
sabía la respuesta. El giro llega después de que el participante cree que ya
entendió. Es a propósito.

**El cuaderno de trabajo.** Se llena en pantalla, en el sitio del curso. Las respuestas se guardan
solas en el navegador y al final se descargan en PDF o Markdown. Se puede llenar sobre el caso del
curso o sobre un proceso propio, siempre que la información sea verde o ámbar. Los ejercicios
provienen de las hojas de taller del Curso BIM + IA y se hacen sin otra herramienta que un
navegador; donde se sugiere usar una IA, el expediente es ficticio y por tanto verde.

**El Semáforo, desde el primer día.** Nada del expediente ficticio es reservado. Nada de un
proyecto real entra en una herramienta que la entidad no haya aprobado. El proyecto de cierre se
hace con la cuenta institucional.

---

## 8 · Evaluación

| Pieza | Peso | Criterio |
|---|---|---|
| Cuaderno de trabajo, partes 1 a 5 | 50 % | Cada ejercicio aplica el objeto de la unidad a un caso concreto, con fuente y criterio escritos |
| Parte 6 · el asistente de revisión y sus pruebas | 30 % | Las pruebas tienen respuesta esperada escrita **antes** de preguntar; lo que salió *No* se corrigió y se volvió a probar |
| Autoevaluaciones de las seis unidades | 20 % | Haberlas hecho. No se califica la nota |

### Rúbrica del cuaderno

| Criterio | Cumple | Cumple parcialmente | No cumple |
|---|---|---|---|
| **Aplica el objeto** | El ejercicio usa el objeto de la unidad (Ficha, Semáforo, estado del CDE, cinco casillas, banda, evidencia) sobre un caso identificable | Usa el objeto pero sobre un ejemplo genérico | No aparece el objeto |
| **Cita la fuente** | Cada regla, color o decisión dice de qué documento o numeral sale | Cita la fuente en algunos ejercicios | No hay fuentes |
| **Declara el criterio** | Las palabras ambiguas (*completo*, *vigente*, *vacío*) están definidas | Algunas quedan sin definir | El ejercicio depende de palabras sin definir |
| **Reconoce el límite** | Dice qué no puede hacer la IA en ese paso y quién decide | Lo menciona sin asignar responsable | Trata la IA como quien decide |

### Autoevaluaciones

Cinco afirmaciones por unidad, para marcar verdadero o falso. Cada una remite a la lámina que la
responde. No se califica el resultado: se califica haberlas hecho, porque su función es que el
participante vuelva al video donde se equivocó.

---

## 9 · Recursos

| Recurso | Dónde | Uso |
|---|---|---|
| **Presentación del módulo** | `deck.html#s=13-ia-implementacion-bim` | El video de cada unidad recorre sus láminas; `&n=` abre una lámina concreta |
| **Cuaderno de trabajo** | `doc.html#d=talleres/taller-13` | Se llena en pantalla; es lo que se entrega |
| **Expediente del caso** | `doc.html`, grupo *Expediente del caso · Edificio Manzana 7* | Brief, anexo, actas, catálogo y cuatro CSV; el grupo siguiente trae las copias en Word, Excel y PowerPoint |
| **Versión de lectura** | `doc.html#d=asincronico/modulo-13-lectura` | El contenido del video en texto corrido, para imprimir |
| **Fichas de bolsillo** | `doc.html`, grupo *Fichas de bolsillo* | Una hoja imprimible por objeto; material del Curso BIM + IA, con ejemplos de otro proyecto |
| **Hoja de repaso** | `doc.html#d=hoja-de-repaso` | Resumen y glosario del Curso BIM + IA |

El sitio no requiere instalación ni cuenta. El cuaderno guarda las respuestas en el navegador en el
que se llena: conviene usar siempre el mismo.

---

## 10 · Calendario sugerido y entrega

| Semana | Unidad | Entregable parcial |
|---|---|---|
| 1 | 1 · Cómo responde una IA, y por qué inventa | Parte 1 del cuaderno |
| 2 | 2 · Qué puede salir de la entidad | Parte 2 |
| 3 | 3 · Conectar la IA al CDE y al modelo | Parte 3 |
| 4 | 4 · Revisar con reglas escritas | Parte 4 |
| 5 | 5 · Anticipar con el histórico | Parte 5 |
| 6 | 6 · El asistente que se llevan | Parte 6 y **entrega del cuaderno completo** |

Las fechas, el correo de entrega y el canal de consulta los fija la coordinación del curso. El
cuaderno se entrega completo al cierre, descargado en PDF o Markdown, con los datos del participante
en la parte 0. No se entregan los documentos con los que se armó el asistente ni el asistente mismo:
solo la hoja con las pruebas.

---

## 11 · Trazabilidad con el Curso BIM + IA

El material proviene del Curso BIM + IA (Ascend · IDU, 24 horas sincrónicas, agosto y septiembre de
2026), adaptado a un formato asincrónico y a un público que ya cursó la implementación BIM. Esta
tabla permite ubicar el origen de cada unidad y de sus ejercicios.

| Unidad | Sesiones de origen | Qué se tomó |
|---|---|---|
| 1 | 01 · Generalidades · 02 · Comunicación y agentes | Las seis capas; predicción y ventana de contexto; R·O·I·R·F; chatbot, asistente y agente; la Ficha del Agente; el giro de la respuesta inventada y las dos trampas. Ejercicios del taller 02 |
| 2 | 04 · Extracción y gobierno | La matriz trazable; el Semáforo; Shadow AI; el párrafo en tres colores; el giro del Acta 14. Ejercicios del taller 04 |
| 3 | 06 · Consulta, no-code y MCP · 07 · 08 · Integración con el modelo · 11 · CDE y gemelos | Fotocopia o llave; las cuatro vías; el permiso heredado; los cuatro estados; el cuarto actor; la Ventanilla y las tres puertas |
| 4 | 07 · Automatización · 10 · Coordinación y calidad · 11 | Las cinco familias; las cuatro preguntas; las cinco casillas; el catálogo; la regla de prioridad; asistencia, automatización y autonomía; la matriz de decisión; el mercado. Ejercicios de los talleres 07 y 10 |
| 5 | 03 · Flujos y datos · 04 · 09 · Costos | Los dos tipos de IA; la Banda; la fuga de información. La nomenclatura y el diccionario de campos quedan en el cuaderno. Ejercicio del taller 09 |
| 6 | 03 · 10 · 11 · 12 · Taller final | El asistente como procedimiento reutilizable (skill en Gemini, skill en Antigravity y tarea programada); las pruebas del taller 12, reducidas a cuatro y rehechas sobre el caso nuevo |

---

## 12 · Referencias

Estándares a los que el módulo se refiere. El caso, sus documentos, sus actores y su normativa
contractual son ficticios; la normativa nacional sobre IA, datos personales y BIM no se cita con
nombre, y cada entidad aplica la suya.

- ISO 19650, partes 1 y 2: *Organización y digitalización de la información en obras de edificación
  e ingeniería civil que utilizan BIM — Gestión de la información*.
- ISO 16739-1:2024: *Industry Foundation Classes (IFC)*, versión 4.3, con cobertura de infraestructura
  lineal.
- buildingSMART: BIM Collaboration Format (BCF) y API de OpenCDE.
- Ascend · IDU: *Curso BIM + IA*, material de las doce sesiones, hojas de taller, hoja de repaso y
  fichas de bolsillo (2026).
