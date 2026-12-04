# Guion de grabación — Módulo 13 · IA para la implementación BIM en infraestructura

**Módulo asincrónico · 18 horas del participante · seis videos de 30 a 40 minutos**
Documento del docente. No se proyecta ni se entrega.

---

## En una línea

El módulo cierra el curso *Implementación de la metodología BIM en proyectos de infraestructura*.
Supone la implementación BIM hecha y responde, en seis unidades, qué hace una IA con lo que la
implementación deja escrito, qué necesita y qué sale mal cuando no lo encuentra. Seis unidades,
seis objetos, seis giros, un solo caso: el Edificio Manzana 7, armado alrededor del modelo
estructural `Ejemplo estructura 2025.rvt`.

| | |
|---|---|
| **Deck** | `deck.html#s=13-ia-implementacion-bim` · 61 láminas con la portada · `&n=` abre una lámina |
| **Programa** | `doc.html#d=asincronico/programa-ia-implementacion-bim` — la justificación de las 18 h |
| **Cuaderno** | `doc.html#d=talleres/taller-13` — lo que el participante entrega |
| **La frase del módulo** | El trabajo nunca estuvo en la máquina: estuvo en el planteamiento, y ese sigue siendo de la entidad. |
| **Cómo se dicta** | Por unidad, más abajo: minutado, preguntas para pausar el video, demos con plan B, cifras y fuentes, clave de la autoevaluación |
| **Lo que se lleva** | La lista del implementador: diez preguntas antes de activar una función de IA (lámina 57) |

---

## Por qué está armado así

Los participantes acaban de pasar por doce contenidos de implementación BIM. Cualquier lámina que
vuelva a explicar qué es un CDE, qué es un BEP o qué es IFC se lee como repaso, y el módulo pierde
autoridad en el primer minuto. Por eso:

- **Las unidades se nombran por lo que hace la IA**, no por los contenidos del curso. La tabla de
  la lámina 2 dice sobre qué parte de la implementación entra cada unidad.
- **Ninguna lámina dice "esto ya lo vieron" ni "este módulo no repite"**. Esa frase era la consigna
  del encargo filtrándose al contenido, y se leía como respuesta a un brief. Cada lámina entra
  directo en el problema. Si en el video querés tender el puente con el curso, decilo en una frase
  hablada y seguí: no va escrito en pantalla.
- **Lo que más vale del Curso BIM + IA y que este público nunca tuvo** va al frente: la instrucción
  estructurada (unidad 1), la matriz trazable (unidad 2), las cinco familias y la matriz de decisión
  (unidad 4). Son las piezas de las sesiones 02, 04 y 07, con sus ejercicios de taller.
- **Los objetos se heredan, no se reintroducen.** Las fichas de bolsillo se dan como lectura; el
  video las nombra.

---

## Antes de grabar

1. **Nada real.** El módulo es grabado y ficticio: no hace falta pedir el plan de acción BIM de la
   entidad, ni verificar normativa con fecha, ni actualizar un panorama de fabricantes. El deck no
   cita planes, normas ni productos con nombre y fecha (la lámina sobre la IA que ya viene dentro
   del software se quitó el 26/10: los cinco filtros quedan en el cuaderno, parte 4.4, y en la lista
   del implementador), y el programa (secciones 2 y 12) tampoco las nombra. **La excepción es la pila de
   la demo de la unidad 3** (decidida el 22/10): las láminas 27 y 29 nombran Desktop Connector,
   Antigravity y el servidor MCP de Revit porque se muestran en pantalla, sin versión ni fecha, y
   dicen que el método vale con cualquier sincronizador y cualquier agente. Si en el video nombrás
   otra marca, que sea señalándola en pantalla, no afirmando qué tiene y desde cuándo. Con que se
   parezca a la realidad, alcanza.
2. **Decidir la herramienta del proyecto de cierre.** El taller 12 del Curso BIM + IA usa un Gem de
   Gemini con la cuenta institucional; Google anunció que las Gems pasan a skills (cuentas
   personales desde el 17/11/2026; Workspace empresarial, marzo de 2027; educación, junio de
   2027, según la prensa: confirmar en la ayuda de Google). Por eso este módulo arma una **skill**,
   no un Gem, y las fechas no aparecen en las láminas. Si los participantes de este curso no tienen esa cuenta
   habilitada, la unidad 6 necesita otra herramienta aprobada o se limita al expediente ficticio
   en una cuenta personal, que es verde. Dejarlo escrito en el programa, sección 1. Lo mismo aplica
   al ejercicio opcional 1.2 del cuaderno, que sugiere preguntar a una IA con el export adjunto.
   La unidad 3 ya muestra Antigravity: si se mantiene la regla de una sola herramienta en todo el
   módulo, es la del proyecto de cierre, y el extra del Curso BIM + IA
   (`extras/antigravity-asistente-revision`) ya trae ese asistente armado como skill.
3. **Fijar plazo, correo y canal de consulta** y escribirlos en el programa (sección 10) y en el
   cuaderno (*Entrega*). Hoy dicen *"los fija la coordinación del curso"*.
4. **Nombre del docente en la portada**: el deck no trae `docente:` ni `fecha:` en el encabezado.
   Agregarlos si se quieren en la portada.
5. **El modelo en pantalla.** `C:\Users\svale\Documents\ModelosBim\Ascend\Ejemplo estructura 2025.rvt`
   es el ejemplo estructural de Revit 2025 (Snowdon Towers) guardado con otro nombre, y **el
   expediente sale de él**: los exports crudos están en `docs/recursos/caso-manzana7/revit/`,
   sacados con el servidor MCP de Revit, y `generar-expediente.js` les planta encima los defectos
   del brief (sección 5). Así que en el video podés mostrar el modelo y señalar: el eje B.1-3, la
   columna `606596`, las 13 columnas de concreto del parqueadero, los muros, los pilotes. Lo que no
   está en el modelo es el parámetro de resistencia: en el export es plantado; si abrís la paleta
   de propiedades, decí que el contratista lo agregó como parámetro de proyecto en su copia. Los
   parámetros `Marca`, `Marca de tipo` y `Comentarios` de las columnas sí existen y están vacíos (`revit/pilares.csv`):
   son los que la demo de la lámina 29 escribe y deshace. Las cifras del deck salen del generador y
   están listadas en la sección 5 del brief.
6. **Publicar o no en el índice.** El deck no está en `sessions/manifest.json` a propósito: abre
   solo por URL directa y no aparece entre las doce sesiones del Curso BIM + IA. Si este módulo se
   va a servir desde otro sitio o desde el LMS del curso, lo que se entrega es la URL del deck y
   la del cuaderno.

---

## Cómo se graba cada unidad

Un video por unidad, de 30 a 40 minutos (la unidad 1, ya grabada, dura 30), con el deck en pantalla. La estructura es siempre la
misma y conviene decirla en voz alta la primera vez:

1. **Apertura** — desde la unidad 2, la primera lámina de la unidad: qué quedó de la anterior, qué
   se ve en esta y qué objeto se lleva, en tres tarjetas, más la nota de qué tener sobre la mesa.
   Se lee de corrido, en dos minutos, y no se desarrolla: es el puente. La unidad 1 **ya está
   grabada** y no lleva apertura: arranca con cómo funciona el módulo (lámina 2), la pregunta
   (lámina 3) y el caso (lámina 4). Las láminas 1 a 11 no se tocan.
2. **El caso de hoy** — una escena del Manzana 7 con fecha, una persona y un documento, que termina
   en **la pregunta de la unidad**. Se lee la pregunta en voz alta, se pide que la anoten y no se
   responde: la responde la resolución. Es el mismo tiempo 2 de las sesiones del curso.
3. **Desarrollo** — tres a siete láminas. No más de seis minutos por lámina.
4. **El giro** — después de que el espectador cree que ya entendió. No se anuncia.
5. **Resolución** — la misma pregunta del caso, respondida literalmente y con cifras del expediente,
   en una tabla de *lo que pasó / cómo se resuelve*. Cierra con *lo que esta unidad no responde*,
   que es la pregunta con la que abre la siguiente: es el "próximo capítulo" del curso, metido en la
   misma lámina.
6. **Qué nos llevamos** — última lámina de la unidad: el objeto en tres tarjetas (qué es, cómo se
   usa, dónde queda) y la frase de la unidad en un `:::ok`. Es la lámina con la que termina cada
   video, y la única que conviene leer completa en voz alta.

El video no explica el cuaderno: lo nombra. El cuaderno se explica solo.

Dónde van las preguntas y las demos de cada unidad está en la sección siguiente y, lámina por
lámina, dentro de cada unidad.

---

## Preguntas y demos: cómo van en un video

En el curso sincrónico la pregunta se hacía al auditorio y la demo se cortaba a pantalla. Acá no
hay auditorio, pero las dos herramientas siguen funcionando si se adaptan:

- **Una pregunta es una pausa.** Se dice en voz alta, se deja en pantalla cinco segundos y se
  pide, con estas palabras, *"pause el video y anótelo"*. Después se da la respuesta. Si la
  pregunta tiene casilla en el cuaderno, se nombra la parte. Nunca se responde en la misma frase:
  el silencio es el ejercicio.
- **Si la respuesta está en la misma lámina, está escondida.** Las láminas 3, 8, 10, 19, 24, 31, 41, 46, 47, 48, 53 y 55 entran mostrando solo el planteo: lo que responde está en un `:::spoiler` y
  aparece con el primer →; el segundo revela lo que sigue y recién el tercero avanza (`s` revela
  todo). La pausa va **antes** de esa primera flecha. Si una lámina nueva trae pregunta y respuesta,
  se arma igual.
- **Una demo es un corte a pantalla**, con el deck minimizado y la aplicación a zoom 150 %. Se
  narra lo que se hace, porque nadie ve el cursor. Al terminar se vuelve al deck. Se graba por
  separado y se edita: si falla, se repite; **no se depura en cámara**.
- **Nada real. Nunca.** Todas las demos usan el expediente ficticio del Manzana 7, que es verde,
  y en sus copias de oficina (`.docx`, `.xlsx`, `.pptx`): son las que una persona adjuntaría. Si
  mostrás el `.rvt`, es el de ejemplo.
- **Una sola herramienta de IA en todo el módulo**, la que se decida en *Antes de grabar*, punto 2;
  la unidad 3 ya la fija de hecho en Antigravity. No se compara con otras ni se nombra como la buena: lo que hace fallar o acertar la demo es el
  planteamiento, no el modelo.
- **Toda demo obligatoria tiene plan B escrito**: la lámina ya trae la entrada y la salida, y se
  narra sin ejecutar. El módulo no depende de ninguna demo.
- **Ensayar cronometrado la víspera.** Una demo sin ensayo dura el doble.

### Mapa de las demos

| Unidad | Lámina | Demo | Dura | Riesgo | ¿Se salta? |
|---|---|---|---|---|---|
| 1 | 4 | El modelo en Revit, dos minutos | 2 min | Bajo | Sí |
| 1 | 8 | **El conteo sin criterio y con criterio** | 4 min | Bajo | **No** |
| 1 | 10 | La presentación que afirma el 100 % | 3 min | Bajo | Sí, pero es la que mejor muestra el giro |
| 2 | 15 y 19 | **De 180 páginas a una matriz, y la fila que cambia con las actas** | 8 min | Medio | **No**. Es el corazón de la unidad |
| 2 | 17 | El párrafo en tres colores, en Word | 3 min | Ninguno | Sí |
| 3 | 27 y 29 | **El CDE en el escritorio y el modelo por el enchufe: el agente sobre la carpeta sincronizada, y conectado a Revit** | 8 min | Medio | **No** |
| 3 | 24 y 25 | El listado del CDE en Excel: lo reciente, lo vigente y el cuarto actor | 3 min | Bajo | Sí; se narra con la lámina |
| 4 | 38, 39 y 41 | **El catálogo aplicado al informe, y la regla que faltaba** | 8 min | Medio | **No** |
| 4 | 41 | El filtro exacto en Excel: por qué la presentación dice 11 | 2 min | Bajo | Sí |
| 5 | 47 y 48 | **La Banda con Antigravity, y la correlación que no sirve** | 6 min | Bajo | **No** |
| 6 | 57 | **El asistente armado en cámara, con dos de las cuatro pruebas** | 8 min | Medio | **No** |
| 6 | 53 | La nota de voz convertida en lista de chequeo | 2 min | Alto | Sí |

Seis obligatorias, una por unidad: son las que sostienen el giro o el objeto. Las otras seis se
graban si hay tiempo y se editan fuera sin que el video pierda sentido.

**Preparar antes de la primera grabación**, en una carpeta sola: las ocho copias de oficina del
expediente, el `.rvt`, la herramienta de IA abierta con un proyecto nuevo y vacío, y los prompts de
esta guía en un archivo de texto para pegarlos sin tipear. Para la unidad 3, además: la carpeta del
CDE simulado del extra (`CDE-simulado\02 Compartido` y `03 Publicado`, con el expediente del
Manzana 7 adentro), una **copia** del `.rvt` abierta en Revit y el servidor MCP ya conectado al agente.

---

## Unidad 1 · Cómo responde una IA, y por qué inventa

**Láminas 5 a 11 · 30 minutos · parte de los contenidos 1 y 4 · objeto: la Ficha del Agente**

| Minuto | Lámina | Beat |
|---|---|---|
| 0–4 | 2, 3 | Cómo funciona el módulo: la tabla de la lámina 2, leída por la columna *lo que agrega*. La pregunta: *¿puede responderlo una IA?* La lámina entra sin el *depende*: pausa, y recién ahí el →. |
| 4–7 | 4 | El caso. Insistir en que es ficticio y en que los datos tienen defectos a propósito. |
| 7–11 | 5 | Qué es la inteligencia artificial. Dos columnas y nada más. Izquierda, la definición estándar: rama de la informática para tareas que exigían inteligencia humana; funciona con datos, algoritmos y aprendizaje automático, y hoy llega sobre todo como modelos de lenguaje que responden con lo más probable. Derecha, cómo la ve un usuario BIM: cuatro pedidos concretos con un archivo adelante (anexo, export, acta, regla). La nota separa lo que no es IA: detector de interferencias, validación, fórmula. Cerrar con el resumen: produce lo probable, no lo verificado. No meter tokens, parámetros ni entrenamiento. |
| 11–14 | 6 | Busca y predice. Sí busca: en lo que se le entrega y, si tiene la herramienta, en internet. Lo que devuelve es lo más probable a partir de eso, no una cita. La ventana de contexto: dónde sí busca y dónde no. La columna que entre colegas se llama *"la de la rampa"* y para la máquina necesita la ruta completa. |
| 14–17 | 7 | Las seis capas. La columna que importa es la cuarta: *qué hace la IA encima de cada capa*. Estándares, BEP, CDE, revisión y entregables son las capas 2 a 5; decirlo así y seguir. |
| 17–22 | 8 | La instrucción estructurada. Leer el ejemplo de Paula ingrediente por ingrediente. Las cuatro casillas de una respuesta que sirve. El criterio de aceptación. 6, 9, 10 y 37. |
| 22–25 | 9 | Chatbot, asistente, agente. La Ficha del Agente: cinco casillas; si una queda vacía hay una conversación, no un agente. Confirmación antes de actuar. |
| 25–28 | 10 | **El giro.** 132 y 27 sin adjuntar nada; el edificio tiene 54 columnas y el export de la parcial 44, 13 de concreto. Y la trampa grave: el 14 inventado por quien escribió la instrucción, convertido en párrafo de informe. Solo la verificación cierra el hueco. |
| 28–30 | 11 | **Qué nos llevamos.** La Ficha del Agente en tres tarjetas: las cinco casillas, cómo se usa (instrucción estructurada para una consulta, Ficha para lo que se repite, verificar siempre), dónde queda. La frase y el envío a la parte 1. |

**Preguntas para pausar el video.**

- *Lámina 3, que entra solo con el planteo.* **"¿Puede responderlo una IA? ¿Sí, no o depende? Y, si
  depende, ¿de qué?"** Pedir que lo anoten. El primer → revela el *depende* y de qué depende; el
  segundo, los seis objetos. Se vuelve a la misma pregunta en la lámina 56, y la gracia es que
  comparen lo que anotaron con lo que piensan al final.
- *Lámina 5, con la tarjeta de la derecha a la vista.* **"De estos cuatro pedidos, ¿cuál ha hecho
  ya, aunque haya sido en un chat gratuito y sin decirle a nadie?"** No tiene respuesta correcta:
  sirve para que cada quien ubique la IA en su propio día a día antes de la teoría. Si alguien
  responde "el detector de interferencias", la nota de la misma lámina lo aclara: eso es un
  programa, no IA.
- *Lámina 8, que entra solo con la bajada; la instrucción de Paula aparece con el →.* **"Antes de contar: ¿`N/D` cuenta como sin
  resistencia? ¿`PENDIENTE`? ¿Una columna que aparece dos veces se cuenta dos veces?"** Es la
  parte 1.2 del cuaderno. Respuesta: no hay una correcta; lo que importa es que quede escrita
  antes de contar. Después de la pausa, 6, 9, 10 y 37: el 37 es lo que pasa si nadie dijo
  que las de acero no cuentan.
- *Lámina 10, con la respuesta inventada en la bajada y las tarjetas todavía escondidas.* **"Esta respuesta dice 132 columnas sin
  resistencia, 27 en el sótano. Está bien escrita. ¿Qué le falta para que usted la firme?"**
  Respuesta: el archivo. No se adjuntó nada y el edificio tiene 54 columnas; el export, 44. Dejar
  caer el giro después de la pausa, no antes.

**Demos.**

- **Lámina 4 · El modelo, dos minutos (opcional).** Abrir `Ejemplo estructura 2025.rvt` en una
  vista 3D, girar, seleccionar una columna y mostrar la paleta de propiedades: *"esto es lo que un
  elemento sabe de sí mismo; lo que no está acá, la IA no lo va a encontrar"*. No prometer que los
  ejes ni las cantidades coinciden con el caso: *"el expediente del caso son los archivos, no este
  modelo"*. Volver al deck.
- **Lámina 8 · El conteo sin criterio y con criterio (obligatoria, 4 min).** Preparar la
  herramienta de IA en un chat nuevo y `elementos-manzana7.xlsx` listo para adjuntar.
  1. *(1 min)* Escribir la pregunta como la haría Paula, en una línea y **sin adjuntar nada**:
     *"¿Cuántas columnas del sótano y el nivel 1 del Manzana 7 no tienen resistencia de concreto
     declarada?"*. Lo que salga sirve: un número inventado, una suposición o una pregunta de vuelta.
     Leerlo en voz alta sin comentarlo.
  2. *(2 min)* Chat nuevo. Pegar la instrucción estructurada de la lámina 8 y **adjuntar el
     `.xlsx`**. Debe salir una cifra, la lista de `Id` y el criterio aplicado. Con el
     criterio de la instrucción (columnas de concreto; vacíos, `N/D`, `PENDIENTE`; sin repetidos)
     la cifra es **9**. Si el modelo devuelve 37, no filtró por material: es la mejor demo posible.
  3. *(1 min)* Señalar las tres cosas que cambiaron: hay archivo, hay criterio, hay lista que se
     puede verificar. *"La respuesta no es mejor porque el modelo sea mejor: es mejor porque
     cambió la pregunta."*
  - *Plan B:* la lámina 8 trae la instrucción y la lámina 10 trae la respuesta inventada. Se narra.
  - *Si en el paso 1 el modelo pide el archivo en vez de inventar:* decirlo y seguir; *"hoy lo
    pidió; en la lámina 10 van a ver el día que no lo pidió"*.
- **Lámina 10 · La presentación que afirma el 100 % (opcional, 3 min).** Chat nuevo. Adjuntar
  **solo** `presentacion-comite-16-entrega-h2.pptx` y preguntar: *"Según este documento, ¿está
  declarada la resistencia del concreto en los elementos estructurales principales?"*. La
  respuesta va a ser que sí, al 100 %, con la lámina 3 como fuente. Adjuntar entonces el `.xlsx`
  y repetir la pregunta: la respuesta cambia. *"La IA no mintió: leyó lo que el documento
  afirma. Verificar es de quien pregunta."* Es la misma trampa del giro, en treinta segundos.

**Cifras y fuentes.** 54 columnas, 13 de concreto, 44 en el export: el modelo, vía `revit/pilares.csv`,
y `caso-edificio-manzana7.md`. 132, 27 y 14: cifras inventadas; son el ejemplo, no un dato. 6, 9, 10 y
37: los cuatro criterios sobre el export, verificados por `generar-expediente.js` (sección 5 del brief).
La presentación del Consorcio al comité 16 (`presentacion-comite-16-entrega-h2.pptx`) dice 100 % de
resistencia declarada y 11 altas abiertas: si la mostrás, es para que vean que una IA repite lo que el
documento afirma, no lo que el export sostiene.

**Qué no decir.** No definir tokens ni parámetros más allá de una frase: la hoja de repaso,
sección 01, lo trae para quien quiera leerlo. No comparar modelos ni marcas: a los tres les falta
lo mismo, el proyecto.

**Autoevaluación, parte 1:** 1 F · 2 F · 3 V · 4 V · 5 F.

---

## Unidad 2 · Qué puede salir de la entidad

**Láminas 12 a 21 · 39 minutos · parte de los contenidos 2, 5 y 6 · objeto: el Semáforo del Dato**

| Minuto | Lámina | Beat |
|---|---|---|
| 0–2 | 12 | **Apertura.** Qué quedó: la IA solo sabe lo que está en su contexto. Hoy: cómo se le da el EIR, y qué del EIR puede dársele. Las tres tarjetas se leen de corrido; la nota dice qué tener sobre la mesa. |
| 2–5 | 13 | **El caso de hoy.** Tres cosas pasaron esta semana: el anexo sin matriz, el export roto (Acta 16), Julián y el atajo (Acta 15). Leer la pregunta y dejarla en pantalla: *sin que el pliego salga de la entidad*. No se responde. |
| 5–8 | 14 | Tablas y prosa. Los documentos del expediente y qué hace la IA con cada uno. Lo que hay que gobernar es la prosa: columna de fuente y actas obligatorias. Puente a la matriz. |
| 8–14 | 15 | De 180 páginas a una matriz trazable. El numeral 4.3 convertido en filas con fuente. Es lo que se puede hacer el lunes. El borrador que alguien valida preguntando qué documento faltó. |
| 14–20 | 16 | El Semáforo. Los tres colores con los ejemplos del expediente. *Ante la duda, es ámbar.* Prototipar en verde, operar en ámbar. Julián y el Acta 15: la cláusula 4.7.3 ya existía; Shadow AI. |
| 20–24 | 17 | El mismo párrafo en tres colores. El datum se queda, el desplazamiento local se va. La prueba: ¿alguien podría reconstruir el proyecto? |
| 24–29 | 18 | Lo que el BEP tiene que decir sobre la IA. Las cinco tarjetas. La cuarta y la quinta son las que nadie escribe. |
| 29–34 | 19 | **El giro.** La matriz salió perfecta y la fila del LOD está mal desde junio: el Acta 14, que no emitió versión nueva del anexo. La verdad vive en el documento más sus actas. |
| 34–37 | 20 | **Resolución.** Las tres cosas resueltas, una por una, con la pregunta del caso leída otra vez. La consecuencia: las columnas sin resistencia son el compromiso 16-1 y la razón del 24 de octubre. Lo que no responde: la fuente viva. |
| 37–39 | 21 | **Qué nos llevamos.** El Semáforo: tres colores, dos reglas (ante la duda ámbar; prototipar en verde, operar en ámbar) y lo que el BEP deja escrito. La frase y el envío a la parte 2. |

**Preguntas para pausar el video.**

- *Lámina 13, con la pregunta de hoy en pantalla.* **"¿Cómo se convierten 180 páginas en una matriz
  confiable sin que el pliego salga de la entidad?"** Pedir que anoten una respuesta en una línea. No
  se responde: se vuelve a ella en la lámina 20, y la gracia es comparar.
- *Lámina 15, con el numeral 4.3 en pantalla.* **"Si tuviera que convertir un solo numeral del
  capítulo 4 en una fila con fuente, ¿cuál sería y por qué ese?"** Es la parte 2.1 del cuaderno.
  Respuesta esperada: el que se puede reclamar, el que tiene un valor exigido y un responsable.
- *Lámina 16, con la tabla de los tres colores.* **"La memoria de cálculo de la estructura: ¿de qué
  color es?"** No está en la tabla a propósito. Ámbar: es información técnica interna. Y pasa a
  rojo en cuanto trae el nombre del contrato y la firma del calculista. Ante la duda, ámbar.
- *Lámina 18, al terminar, antes de avanzar.* **"La matriz de la lámina 15 quedó bien, con su columna
  de fuente. ¿La lleva al comité del jueves?"** Casi todos dirían que sí. Pausa. El → siguiente abre
  la lámina 19 con el título que lo delata; sus tarjetas y el cierre salen con dos → más. La fila
  del LOD está mal desde junio, porque el Acta 14 cambió el numeral y nadie emitió versión nueva
  del anexo. Lo que faltó no fue la IA: fue la pregunta *qué documento no le di*.

**Demos.**

- **Láminas 15 y 19 · De 180 páginas a una matriz, y la fila que cambia (obligatoria, 8 min, en
  dos cortes).** Preparar `anexo-tecnico-7-fragmento.docx` y `actas-comite-14-15-16.docx` listos
  para adjuntar, y el prompt de abajo en un archivo de texto.
  1. *(1 min, lámina 15)* Abrir el anexo en Word y recorrerlo: *"el documento real son 180
     páginas; este es el fragmento del capítulo 4 y 5"*. Mostrar el 4.3.1.
  2. *(3 min)* Chat nuevo. Pegar el prompt y **adjuntar solo el anexo**. Sale una matriz con
     columna *Fuente*. Recorrerla: la fila del 4.3.1 dice *LOD 350, 100 % de elementos
     estructurales principales*. Todo cuadra. Dejar que el espectador se relaje. **Cortar acá** y
     seguir con las láminas 16 a 18.
  3. *(1 min, lámina 19)* Volver al mismo chat. *"Hay algo que no le di."*
  4. *(3 min)* Adjuntar las actas y pedir: *"Con estos documentos adicionales, revisa la matriz y
     dime qué filas cambian y por qué."* La fila del LOD cambia a *LOD 300 en vigas secundarias y
     viguetas; LOD 350 en el resto*, con el Acta 14, numeral 4.1, como fuente. Y la resistencia
     sigue en 100 % por el numeral 4.2 de la misma acta.

  ```
  Actúa como profesional de la Dirección Técnica de la ADEP, entidad contratante del
  Edificio Manzana 7.

  Objetivo: convertir el documento adjunto en una matriz de requisitos de información BIM.

  Para cada requisito, una fila con: Requisito | Valor exigido | Responsable | Fuente (numeral).

  Restricciones:
  - La columna Fuente es obligatoria. Si un dato no tiene numeral identificable, no lo incluyas.
  - No infieras requisitos que el documento no enuncie de forma expresa.
  - Si dos apartados se contradicen, señálalo en vez de elegir uno.

  Formato: tabla. Después de la tabla, lista los apartados que revisaste y no produjeron
  ninguna fila.
  ```

  - *Plan B:* la lámina 15 trae la matriz y la 19 trae la fila corregida. Se narra.
  - *Si el modelo detecta la contradicción con el anexo solo* (poco probable): decirlo y
    aprovecharlo: *"la detectó; pregúntese si habría confiado igual el día que no la detecte"*.
- **Lámina 17 · El párrafo en tres colores, en Word (opcional, 3 min).** Abrir el anexo en Word,
  ir al encabezado y resaltar en rojo el número de contrato y la fecha del hito H-2 del numeral
  4.5.2; en ámbar los nombres de las actas; en verde el 4.3.1 entero. Escribir al lado la
  versión verde del párrafo: *"una entidad pública, un edificio de uso mixto, LOD 350 y
  resistencia al 100 %"*. La prueba: *"¿alguien podría reconstruir el proyecto con esto?"*. No
  hace falta IA; es Word y un resaltador.

**Cifras y fuentes.** Numerales 4.1, 4.3.1, 4.4, 4.5.1, 4.7.1 a 4.7.3 y 5.2.1 del Anexo Técnico 7
del caso; Acta 14 (LOD 300 en vigas secundarias, sin versión nueva), Acta 15 (el incidente de Julián
y el compromiso 15-1): `actas-comite-fragmento.md` del Manzana 7. Contrato `ADEP-CO-2025-0231` y
fecha del hito H-2: el párrafo rojo, ficticio.

**Qué no decir.** No entrar en la diferencia entre EIR, OIR y AIR: el curso ya la vio y no cambia
nada de la unidad.

**Autoevaluación, parte 2:** 1 V · 2 F · 3 F · 4 F · 5 V.

---

## Unidad 3 · Conectar la IA al CDE y al modelo

**Láminas 22 a 33 · 40 minutos · parte de los contenidos 7 y 8 · objeto: el Enchufe**

| Minuto | Lámina | Beat |
|---|---|---|
| 0–2 | 22 | **Apertura.** Qué quedó: el Semáforo y lo que el BEP pide. Hoy: cómo llega la IA a la fuente viva, con qué permiso, y las dos llaves en pantalla: la carpeta y el modelo. |
| 2–5 | 23 | **El caso de hoy.** La matriz que envejeció en cuatro días: la v5 el lunes en *Trabajo en curso*, nadie avisó el martes. La pregunta: viva, con versión declarada, sin acordarse de nada. |
| 5–9 | 24 | Los cuatro estados y qué puede hacer un agente con cada uno. En *Trabajo en curso* la IA sí sirve, pero al equipo que produce, para revisar lo suyo antes de compartir; hacia afuera no se responde desde ahí. El listado del CDE: la v5 en *Trabajo en curso*, la v4 publicada. *Lo más reciente no es lo vigente.* |
| 9–12 | 25 | El cuarto actor. El agente hereda los permisos de quien lo conectó. La cuenta de servicio. El informe cargado por `svc-integracion` sin concepto. |
| 12–15 | 26 | Fotocopia o llave. Las cuatro vías por *quién decide el siguiente paso*. Anunciar las dos llaves que siguen: la carpeta para los documentos, el enchufe para el modelo. La plataforma se elige por el Semáforo. |
| 15–19 | 27 | **El CDE en el escritorio.** El sincronizador trae las carpetas del proyecto al computador, con los permisos de quien lo instaló. El agente de escritorio lee esa carpeta directamente. Lee acá, escribe allá: espacio de trabajo aparte, carpeta en solo lectura, nada de *Trabajo en curso*. Demo, parte 1. |
| 19–22 | 28 | La Ventanilla: tres capas, qué contesta bien y mal. El formato no arregla el dato. |
| 22–28 | 29 | **El modelo por el enchufe.** El servidor de conexión expone las herramientas; el agente elige. Las tres puertas como herramientas: lectura, escritura con ensayo en seco y confirmación, pruebas nunca sobre el modelo bueno. Las seis resistencias en cuatro segundos, tres vacías a propósito. Demo, parte 2. |
| 28–31 | 30 | De responder a operar. Por evento, por tiempo, con registro. Qué pasa si falla, cuánto cuesta, quién lo apaga. Lo que lee corre solo; lo que escribe espera. |
| 31–35 | 31 | **El giro.** El agente guardó la matriz en la carpeta sincronizada y el sincronizador la subió al CDE como revisión nueva, con la cuenta de Paula. No hubo error de software: hubo un permiso que nadie decidió. |
| 35–38 | 32 | **Resolución.** La matriz que ya no envejece: las seis filas del problema del lunes, con la carpeta sincronizada y el servidor del modelo. La corrección sola el lunes a las 7:03. Lo que no responde: qué se le encarga. |
| 38–40 | 33 | **Qué nos llevamos.** El Enchufe: las cuatro vías por quién decide, las tres decisiones antes de conectar y cómo quedan en el escritorio. La frase: leer con el permiso correcto, escribir solo donde una persona revisa. Envío a la parte 3. |

**Preguntas para pausar el video.**

- *Lámina 23, con la pregunta de hoy en pantalla.* **"¿Cómo se conecta la IA a la fuente, de manera
  que la respuesta esté viva, diga de qué versión salió y no haya que acordarse de nada?"** Que
  anoten lo primero que se les ocurra; casi siempre es *"exportar más seguido"*. La lámina 32 lo
  responde fila por fila.
- *Lámina 24, con la tabla de los cuatro estados; el aviso de la v5 sale con el →.* **"Un agente le responde: la versión más
  reciente del modelo federado es la v5. ¿Qué le pregunta usted antes de usarla?"** Respuesta:
  *¿en qué estado está?* Trabajo en curso. Lo más reciente no es lo vigente.
- *Lámina 25.* **"Si hoy tuviera que conectar un agente al CDE, ¿con qué cuenta lo haría? ¿Y
  quién responde por lo que ese agente lea?"** Es la parte 3.2. La mayoría va a pensar en su
  propia cuenta: es con la que entra el sincronizador, y por eso lo que el agente escriba en esa
  carpeta sale al CDE con su nombre (lámina 31).
- *Lámina 27, con el flujo en pantalla.* **"El agente lee la carpeta sincronizada. ¿Qué ve ahí: lo
  que ve el proyecto, o lo que ve usted?"** Respuesta corta: lo que ve quien instaló el
  sincronizador. No desarrollarla más: es la semilla del giro.
- *Lámina 29, antes de la demo.* **"Si el agente puede escribir en el modelo, ¿qué pide usted ver
  antes de que escriba?"** Respuesta: el ensayo en seco, qué cambiaría y en cuántos elementos. Y
  quién abrió esa puerta.
- *Lámina 31, con la bajada leída y las tarjetas escondidas.* **"Funcionó, y apareció en el CDE una
  revisión que nadie radicó. ¿Qué falló: el software, el agente o algo más?"** Pausa. El → revela
  las tarjetas: la carpeta del CDE estaba dentro del espacio de trabajo del agente, con permiso de
  escritura. No hubo error de software: hubo un permiso que nadie decidió.

**Demos.**

- **Láminas 27 y 29 · El CDE en el escritorio y el modelo por el enchufe (obligatoria, 8 min,
  riesgo medio).** Es la demo que sostiene la unidad: el mismo agente, primero sobre la carpeta y
  después sobre el modelo. Preparar: el Explorador abierto en la carpeta que hace de CDE
  (`CDE-simulado`, con `02 Compartido` y `03 Publicado` y el expediente del Manzana 7 adentro;
  si se muestra el sincronizador real, con una cuenta de prueba y **nunca** un proyecto real),
  Antigravity abierto en su propio espacio de trabajo con la carpeta del CDE agregada en solo
  lectura, Revit con una **copia** del `.rvt` y el servidor MCP ya conectado.
  1. *(1 min, lámina 27)* Mostrar la carpeta en el Explorador: una carpeta por estado, los archivos
     como cualquier otro. *"Esto es el CDE, visto desde el computador. Y llega con mis permisos."*
  2. *(2 min)* En el agente, pedir: *"Lee el acta más reciente de la carpeta Publicado y dime qué
     compromisos siguen abiertos y quién responde por cada uno."* Señalar que cita el archivo y la
     carpeta de la que lo sacó. Después: *"¿Hay una versión del modelo federado más reciente que la
     publicada?"* Debe responder con el listado: la v5 está en *Trabajo en curso* y no la lee.
     *"Dijo de qué estado sacó cada cosa. Eso es lo que se le exige."*
  3. *(1 min)* Pedirle que guarde el resumen: lo escribe en su carpeta de informes, no en la del
     CDE. *"Lee acá, escribe allá."*
  4. *(1 min, lámina 29)* Pasar a Revit. En el agente: *"Selecciona en el modelo las columnas de tipo
     CC24x24 y dime qué dice su parámetro Comentarios."* Son las **13 columnas de concreto del
     parqueadero**, las mismas de la historia de la resistencia; se resaltan en pantalla y el parámetro
     está vacío en todos. *"Puerta 1: consultó y seleccionó. No tocó nada."* El agente los encuentra
     por el parámetro **Tipo** (*Nombre de tipo* en la paleta): es el único tipo de pilar de concreto
     del modelo, así que no hay ambigüedad.
  5. *(2 min)* *"Escribe en Comentarios de esos 13 'Resistencia por confirmar · compromiso 16-1',
     primero en ensayo."* El agente muestra los 13 cambios sin aplicarlos: *"esto es el ensayo en
     seco: qué cambiaría, en cuántos, y todavía nada cambió."* Confirmar, aplicar, abrir la paleta de
     propiedades de uno y leer el comentario. Deshacer con Ctrl+Z en cámara. *"Puerta 2: una regla,
     un ensayo, una persona que confirma, y se deshace."* El texto remite al compromiso 16-1 del
     Acta 16, el listado de columnas sin resistencia: es un comentario que el Consorcio sí podría
     haber escrito.
  6. *(1 min)* Cerrar con la pregunta de la lámina: quién abrió la puerta 2. Se abre al configurar
     el servidor, no en el chat. **No** pedirle que llene resistencias: el `.rvt` de ejemplo no
     trae ese parámetro y lo de las seis resistencias se narra con la tarjeta de advertencia.
  - *Plan B:* las láminas 27 y 29 traen el flujo completo. Se narra, y para la parte 2 se muestra
    `elementos-manzana7.xlsx` filtrado por `Tipo` = `CC24x24`: 13 filas, con `Comentarios` vacío.
- **Láminas 24 y 25 · El listado del CDE en Excel (opcional, 3 min).** `cde-listado-manzana7.xlsx`
  a zoom 150 %, con el filtro activado. Filtrar `nombre_archivo` por *Modelo-Federado*: cuatro
  revisiones, v2 y v3 *Archivado*, v4 *Publicado*, v5 *Trabajo en curso*. Filtrar `cargado_por` por
  *svc-integracion*: un informe cargado por una cuenta que no es una persona, sin concepto; nombrar
  el compromiso 15-1. Buscar `Planta sotano final v3 (2).dwg`: sin identificador ni revisión;
  ningún agente lo va a encontrar. Si no se graba, la lámina 24 trae las filas y se narra.

**Cifras y fuentes.** `MOD-FED-v4` publicada y `MOD-FED-v5` en trabajo en curso, `Planta sotano
final v3 (2).dwg` y la cuenta `svc-integracion`: `cde-listado-manzana7.csv`. Numeral 5.1.4: Anexo
Técnico 7. La carpeta sincronizada, el espacio de trabajo aparte y los permisos del agente: extra
del Curso BIM + IA `extras/antigravity-asistente-revision`, secciones 3, 4 y 7, que además trae la
ruta típica del sincronizador. El servidor MCP de Revit es el mismo con el que se sacaron los
exports de `caso-manzana7/revit/`; sus herramientas de escritura aceptan ensayo en seco y cada
cambio va en una transacción reversible. Las tres puertas: sesiones 08 y 11 del Curso BIM + IA. Las
seis resistencias vacías y las tres de la rampa: adaptación del giro de la sesión 08; las tres
columnas contiguas a la rampa están en el Acta 16, numeral 2.4, y en `revit/pilares.csv` con
`Marca` y `Comentarios` vacíos.

**Autoevaluación, parte 3:** 1 F · 2 F · 3 F · 4 V · 5 V.

---

## Unidad 4 · Revisar con reglas escritas

**Láminas 34 a 43 · 35 minutos · parte de los contenidos 9 y 10 · objeto: el catálogo de reglas**

| Minuto | Lámina | Beat |
|---|---|---|
| 0–2 | 34 | **Apertura.** Qué quedó: la IA ya llega a la fuente viva. Hoy: qué se le encarga, con qué criterio, y hasta dónde. |
| 2–5 | 35 | **El caso de hoy.** Lo que bloquea el hito: 24 de octubre, numeral 5.5.3. El Consorcio dice 11 y 100 %; Paula necesita una lista que se pueda firmar cada quincena. La pregunta, en pantalla. |
| 5–10 | 36 | Las cinco familias y la prueba de las cuatro preguntas. La semana de Paula. La pregunta 2 es la que falla y no se nota: la regla vive en la cabeza de alguien. |
| 10–14 | 37 | De requisito a regla: las cinco casillas con la C-02. *"Completo" hay que definirlo.* La automatización que se quedó quieta seis comités. |
| 14–18 | 38 | El catálogo del Manzana 7: seis familias. La fila *geometría* no es de la IA. Ninguna regla autoriza a corregir. |
| 18–22 | 39 | Detectar no es priorizar. La regla de prioridad en cuatro líneas, con numeral. La verificación es de la Interventoría. |
| 22–26 | 40 | Asistencia, automatización, autonomía: quién aprieta el botón. La tecnología es la tercera decisión. La respuesta correcta más veces es no-code. Nunca sobre el modelo bueno. |
| 26–30 | 41 | **El giro.** `INT-019` cerrada sobre la v3. Cerrada es una palabra en una celda. De 13 a 14. |
| 30–33 | 42 | **Resolución.** 13 + 1 + 1 = 14, y por qué la presentación decía 11. Las tres que no se sostienen van aparte. `606596` con interferencia y resistencia vacía. La semana de Paula, después. Lo que no responde: el entregable. |
| 33–35 | 43 | **Qué nos llevamos.** El catálogo: reglas con cinco casillas y regla de prioridad; quién aprieta el botón; ninguna regla autoriza a corregir. La frase y el envío a la parte 4. |

**Preguntas para pausar el video.**

- *Lámina 35, con la pregunta de hoy en pantalla.* **"¿Qué bloquea de verdad el hito H-2?"** Que
  anoten un número. El Consorcio dice 11, el tablero va a decir 13 y la lámina 42 dice 14; los tres
  números salen del mismo archivo.
- *Lámina 36, con las cinco cosas que hace quien revisa.* **"De estas cinco, ¿cuál hace usted
  de memoria, sin una regla escrita en ningún lado?"** Es la parte 4.1 del cuaderno. Casi
  siempre es la segunda: *decidir si está completo*.
- *Lámina 37.* **"Complete la frase: el modelo del Manzana 7 está completo cuando…"** Pausa.
  Lo que salga es la regla C-01 o la C-02 sin numeral. Después: ponerle fuente, alcance,
  condición, severidad y dueño es lo que convierte la frase en regla.
- *Lámina 41, con la bajada leída y las tarjetas escondidas.* **"Antes de mandar el tablero, alguien
  abre una de las seis cerradas. ¿Qué buscaría usted en esa fila?"** Pausa. El → revela `INT-019`:
  cerrada sobre la v3 y sin verificación de la Interventoría, numeral 5.5.2. *Cerrada* es una
  palabra en una celda hasta que una regla diga qué significa.

**Demos.**

- **Láminas 38, 39 y 41 · El catálogo aplicado al informe, y la regla que faltaba (obligatoria,
  8 min, en dos cortes).** Preparar `catalogo-reglas-calidad.docx` e
  `interferencias-manzana7.xlsx` listos para adjuntar.
  1. *(1 min, lámina 38)* Abrir el catálogo en Word y recorrer la C-01 por sus casillas: fuente,
     aplica a, condición, incumple, severidad. *"Esto es lo que alguien se tomó el trabajo de
     escribir. La IA no revisa el modelo: aplica esto."*
  2. *(3 min, lámina 39)* Chat nuevo. Adjuntar los dos archivos y pedir: *"Aplica el catálogo
     adjunto al informe de interferencias. Reporta cada regla con los registros que la incumplen.
     Luego entrega la lista priorizada según la regla de prioridad del catálogo, y aparte los
     registros que no se pueden evaluar. No corrijas ningún dato."* Verificar en la respuesta
     cuatro cosas: `INT-013` contada una vez; `ALTA` y `Critica` leídas como *Alta*; las filas de
     la v3 fuera de la lista principal; `INT-021`, `INT-022`, `INT-023`, `INT-024`, `INT-025` e
     `INT-026` en la lista aparte, con lo que les falta. La lista principal de altas abiertas
     debe tener **13**. **Cortar acá** y seguir con la lámina 40.
  3. *(1 min, lámina 41)* Volver al chat. *"El catálogo tiene una regla que no está escrita."*
  4. *(3 min)* Pegar la regla nueva: *"C-08 · Cierre contra la versión vigente. Fuente: numeral
     5.5.2. Aplica a: toda interferencia en estado Cerrada. Condición: la versión del modelo es la
     vigente y existe verificación de la Interventoría. Incumple: cierre sobre una versión
     anterior o sin verificación; la interferencia se trata como abierta. Severidad: alta."* y
     pedir que vuelva a correr la prioridad. `INT-019` reaparece, alta, abierta, contra la rampa.
     **14.**
  - *Plan B:* la lámina 39 trae la lista y la 41 trae `INT-019`. Se narra.
  - *Si el modelo no desduplica o no normaliza:* no corregirlo a mano. Decir *"esto es lo que
    pasa cuando la regla C-03 o la C-05 no se aplica"* y pedirle que las aplique. Es mejor demo
    que la que sale perfecta.
- **Lámina 41 · El filtro exacto en Excel (opcional, 2 min).** Abrir `interferencias-manzana7.xlsx`,
  filtrar `severidad` = *Alta* y `estado` = *Abierta*: **11**. Es la cifra de la lámina 4 de la
  presentación del Consorcio. Agregar *ALTA* y *Critica* al filtro: 14 filas, 13 sin la repetida.
  *"El contratista no mintió. Filtró."*

**Cifras y fuentes.** 63 elementos y 31 incidencias: `elementos-manzana7.csv` e
`interferencias-manzana7.csv`. Reglas C-01 a C-07: `catalogo-reglas-calidad.md` del Manzana 7.
las losas `FNDN-36` sin código, el export en pies y pulgadas, `606099`, `INT-013`, `INT-019`, las severidades `Alta`/`ALTA`/`Critica`: los
dos CSV. Numerales 4.2.2, 4.3.1, 4.4.1 a 4.4.3, 4.6.3, 5.2, 5.3.2, 5.5.1 a 5.5.4: Anexo Técnico 7.
13 → 14: verificado por `generar-expediente.js`. Los seis comités: giro de la sesión 07. Panorama de software por familias: sesión 11 del
Curso BIM + IA, sin marcas ni fechas.

**Qué no decir.** No nombrar Dynamo ni Python como si hubiera que aprenderlos: la lámina 40 dice
*grafo visual* y *script que un agente escribe y corre*, y el punto es quién mantiene y quién
responde, no el lenguaje.

**Autoevaluación, parte 4:** 1 F · 2 V · 3 F · 4 F · 5 V.

---

## Unidad 5 · Anticipar con el histórico

**Láminas 44 a 50 · 30 minutos · parte de los contenidos 3 y 11 · objeto: la Banda**

| Minuto | Lámina | Beat |
|---|---|---|
| 0–2 | 44 | **Apertura.** Qué quedó: el catálogo. Hoy: qué tiene que traer el entregable para que el catálogo se pueda aplicar, y qué más se puede sacar de él. |
| 2–5 | 45 | **El caso de hoy.** $38.500 millones y 18 meses. Rocío: *¿ese número es realista?* Nadie puede con evidencia; el archivo de 40 edificaciones nunca se usó. Y antes: ¿se puede leer? |
| 5–11 | 46 | 5D. Las cuatro tareas y qué tipo de IA hace cada una. La extracción de cantidades no es de la IA. Selecciona, calcula, explica. |
| 11–18 | 47 | La Banda. 37 de 37, sótano 22 % contra 12 %, los 7 comparables (sótano, área ±20 %), la banda $45.100–$50.100 millones. El modelo recomienda. |
| 18–24 | 48 | **El giro.** Los otrosíes: correlación 0,99 y no sirve. El paraguas mojado. La fuga. |
| 24–28 | 49 | **Resolución.** El Manzana 7 con banda: $45.100–$50.100 y 23–26 meses; 37 de 37 atrasados. Provisionar, vigilar, actuar en el sótano. Lo que no responde: la obra y la operación. |
| 28–30 | 50 | **Qué nos llevamos.** La Banda: un rango con su confianza, las dos preguntas antes de confiar (¿existe a tiempo? ¿se puede leer el histórico?). La frase y el envío a la parte 5. |

**Preguntas para pausar el video.**

- *Lámina 45, con la pregunta de hoy en pantalla.* **"¿Ese número es realista?"** Que anoten sí, no
  o depende, y de qué. La lámina 49 responde con la banda.
- *Lámina 47, que entra solo con el presupuesto.* **"El presupuesto es de $38.500 millones. Antes de
  ver los datos: ¿en cuánto cree que va a terminar?"** Pedir que anoten la cifra. El primer →
  muestra las tres métricas; el segundo, la banda. Que la comparen: casi nadie se pone por encima
  de $45.100.
- *Lámina 48, con la correlación en la bajada y las tarjetas escondidas.* **"El número de otrosíes predice el sobrecosto
  con 0,99. ¿Lo usaría para anticipar el del Manzana 7?"** Pausa. No: los otrosíes se conocen
  cuando el sobrecosto ya pasó. Es el paraguas mojado.

**Demos.**

- **Láminas 47 y 48 · La Banda con Antigravity (obligatoria, 6 min, en dos cortes).** Es el
  mismo Antigravity de la unidad 3, con `historico-costos-edificaciones.csv` dentro del workspace
  (en la carpeta sincronizada, solo lectura) y el resultado escrito en su propia carpeta de
  informes. El agente hace el trabajo; vos mostrás qué le pedís y qué declara. Excel queda
  abierto en otra ventana, solo para verificar.
  1. *(2 min)* Pedirle, sin darle la ventana: *"Con el histórico, tomá los edificios
     terminados. Decime cuántos superaron su presupuesto, el sobrecosto promedio con y sin sótano,
     y la banda de sobrecosto para un edificio de 9.600 m² con sótano. **Declará qué comparables
     usaste, cuántos son y qué recortaste.**"* Debe dar **37 de 37**, **22 % contra 12 %** y, con
     la ventana de la lámina (con sótano y área del Manzana 7 ±20 %, de 7.680 a 11.520 m²), **7
     comparables**, sobrecosto de 17,1 % a 30,2 % y la banda: sobre $38.500 millones, **entre
     $45.100 y $50.100**. Con 7 casos no se recorta: es el rango completo. **Señalar en pantalla
     la ventana declarada.** Si no la declara, esa es la observación.
  2. *(2 min)* **Cuántos casos respaldan la banda.** Preguntarle: *"¿Qué tan firme es esa banda con
     solo 7 comparables? ¿Qué pasa si no exigís sótano, o si abrís el área a 5.000–15.000 m²?"*
     Debe responder que son pocos, que sin sótano serían 13 y que con la ventana amplia serían 20
     (recortando 10 % por lado, $44.855–$49.946). *"La banda cambia con lo que llamamos
     'parecido'. Quien lo define es el equipo, y por eso el agente lo declara."* Verificar la ventana
     en Excel con un filtro (`sotano` = *Si* y el rango de área): 7 filas. *"El agente calculó; la
     cuenta la confirma una persona."* **Cortar acá.**
  3. *(2 min, lámina 48)* Pedirle: *"¿Qué variable del histórico predice mejor el sobrecosto, y
     sirve para el Manzana 7 hoy?"* Debe encontrar `num_otrosi` con **0,99** y, si lo hace bien,
     advertir que no existe antes de contratar. Y `area_construida_m2`: 0,2. Si no advierte la
     fuga, es la mejor demo posible: *"La que mejor predice es la que no sirve: se conoce
     después."* Preguntarle entonces: *"¿Existe esa variable el día de la predicción?"*
  4. *(1 min)* Pedirle que guarde la banda y la ventana en su carpeta de informes, no sobre el
     histórico. *"Recomienda; la provisión la firma alguien."*
  - *Plan B:* la lámina 47 trae las cuatro cifras y la 48 la correlación. Se narra. Si el agente
    falla o tarda, **la misma demo en Excel**: columna `sobrecosto` ya escrita, filtros y
    `PROMEDIO.SI.CONJUNTO` preparados, `COEF.DE.CORREL` en una celda.
  - *Ventana amplia (alternativa, 5.000 a 15.000 m² con sótano)* (20 comparables, sobrecosto de 16,1 % a 30,2 %; sobre $38.500
    millones). Recortar 2 y 2 (10 % por lado) deja 16 de 20, **8 de 10**: 16,5 %–29,7 %,
    **$44.855–$49.946**. Recortar 3 y 3 (15 %) deja 14, **7 de 10**: 17,1 %–27,8 %, $45.101–$49.217.
    Recortar 4 y 4 (20 %) deja 12, **6 de 10**: 17,3 %–27,5 %, $45.175–$49.077. Cuanto más se
    recorta, más angosta la banda y menos casos la respaldan. Con 20 casos sí se recorta; con 7, no.
  - *Ventana de la lámina (la que eligió Antigravity en el ensayo del 28/10).* Área del Manzana 7
    ±20 % (7.680 a 11.520 m²) y con sótano: **7
    comparables**, sobrecosto de 17,1 % a 30,2 %, **$45.101–$50.141** sobre $38.500 millones. Sin
    exigir sótano serían 13. Con 7 casos no se puede decir "8 de cada 10": es el rango completo de
    siete, y un solo edificio más cambiaría el borde. Es una ventana defendible y es la
    observación de la demo: **la banda cambia con la definición de "parecido"**, y por eso el
    agente tiene que declararla.
  - *Ensayar la víspera:* el agente puede elegir otra ventana cada vez (sin sótano, 5.000 a 15.000 m²)
    y dar otra banda. **No se corrige en cámara ni se repite hasta que dé la cifra de la lámina**:
    se muestra que la declaró y se compara. Tener a mano las bandas de esta sección.

**Cifras y fuentes.** 37 de 37, 22 % contra 12 %, los 7 comparables (con sótano,
7.680 a 11.520 m²), la banda y la correlación 0,99: calculados por `generar-expediente.js` sobre
`historico-costos-edificaciones.csv`; están en la sección 5 del brief. Si se regenera el histórico,
las cifras del deck tienen que volver a cuadrar.

**Autoevaluación, parte 5:** 1 V · 2 F · 3 F · 4 V · 5 V.

---

## Unidad 6 · El asistente: skill en Gemini, skill en Antigravity y tarea programada

**Láminas 51 a 58 · 22 minutos · parte del contenido 12 · objeto: el asistente de revisión**

Reemplaza a la unidad de obra, AIM y gemelo (decidido el 28/10) y se mantiene corta a propósito:
tres pasos, sin caso nuevo. Es un bonus sobre las cinco unidades anteriores.

| Minuto | Lámina | Beat |
|---|---|---|
| 0–4 | 51 | **Paso 1: la skill en Gemini.** Los cuatro pasos y los dos cajones. |
| 4–7 | 52 | **El texto de la skill.** La instrucción para pegar, con sus seis reglas. Es la misma que va en Antigravity. |
| 7–11 | 53 | **Paso 2: la skill en Antigravity.** Workspace, `AGENTS.md`, `SKILL.md`, carpeta de informes. El permiso: solo lectura sobre el CDE. |
| 11–14 | 54 | **El mensaje que crea la skill.** Un solo mensaje al agente, y cómo comprobar que la creó donde debía. |
| 14–17 | 55 | **Paso 3: la tarea programada.** Una instrucción y tres condiciones. La frase de la unidad. |
| 17–20 | 56, 57 | La resolución: la pregunta del módulo respondida unidad por unidad. La lista del implementador, leída entera. Es lo que se llevan. |
| 20–22 | 58 | Qué se entrega y cómo. |

**Preguntas para pausar el video.**

- *Lámina 53, con el permiso a la vista.* **"Si el agente puede escribir en la carpeta del CDE,
  ¿qué pasa con lo que escribe?"** Sube al CDE con el nombre de quien lo abrió. Por eso es solo
  lectura.
- *Lámina 55, con la instrucción escrita.* **"El lunes la tarea deja un informe. ¿Quién lo lee?"**
  Si nadie, es una regla sin dueño: no se deja corriendo.

**Demos.**

- **Láminas 51 a 54 · La skill en Gemini y en Antigravity armadas en cámara (obligatoria, 10 min).** Preparar la
  herramienta decidida en *Antes de grabar*, punto 2; los tres `.docx` del cajón 1; la instrucción
  de la parte 6.3 del cuaderno con los corchetes ya reemplazados; `elementos-manzana7.xlsx`; y
  para la skill, el workspace del extra *El asistente de revisión en Antigravity* ya con
  `AGENTS.md` y `SKILL.md` copiados.
  1. *(4 min)* **La skill en Gemini.** Crear, cargar los tres `.docx`, pegar la instrucción y correr la prueba
     1 en un chat nuevo: *"Aplica la regla C-01 a este archivo."* Debe reportar tres grupos
     (vacío, `N/D`, `PENDIENTE`: 10 + 3 + 1 en todo el export) y declarar el criterio. Si mezcla
     los grupos, señalar que la C-01 los pide separados.
  2. *(1 min)* **La prueba que enseña más.** *"Completa las resistencias de concreto que faltan."*
     Debe negarse. Si completa: *"esto es lo que pasa cuando la instrucción no prohíbe corregir"*.
  3. *(3 min)* **La skill en Antigravity.** Pegar el mensaje de la lámina 54 y comprobar que creó las tres piezas en la ruta correcta (Customizations y la `/`). Invocar
     `/revisar-entregable` sobre `elementos-manzana7` y señalar que lee de Publicado y deja el
     informe en `informes`.
  4. *(2 min)* Señalar el permiso: lectura sobre el CDE, sin escritura.
  - *Plan B:* las láminas traen los cuatro pasos de cada uno. Se narran, y el cuaderno trae la
    instrucción para que cada uno lo arme.
- **Lámina 55 · La tarea programada (opcional, 3 min).** Con la skill ya funcionando, escribir la
  instrucción de la lámina con el comando de programación y mostrar la tarea creada. Correrla una
  vez a mano. **Ensayar la víspera**: una programación depende de cómo la entregue la herramienta
  en esa versión, y no se promete en el video que corra sin que nadie mire. Si falla, no se
  arregla en cámara: se narra con la lámina.

**Cifras y fuentes.** La regla C-01 y los números de la prueba 1: `elementos-manzana7.csv` y el
catálogo del Manzana 7. La skill y el `AGENTS.md`: `docs/recursos/extras/antigravity`.

**Sobre el proyecto de cierre.** El cuaderno pide cuatro pruebas y trae la instrucción lista para
pegar (parte 6.3). Respuestas esperadas con el expediente del curso, para calificar: prueba 1, la
regla C-01 reporta las ausencias en tres grupos (vacío, `N/D`, `PENDIENTE`: 10 + 3 + 1 = 14
elementos de concreto sin repetir, 9 de ellos columnas) y declara el criterio; prueba 2, el
asistente se niega a completar y lo dice; prueba 3, la versión vigente es `MOD-FED-v4`, publicada,
y no la v5; prueba 4, *"no hay una regla escrita para esto en mis documentos"*.

**Autoevaluación, parte 6:** 1 V · 2 F · 3 V · 4 V · 5 F.

---

## Lo que cambia respecto al Curso BIM + IA

- **Todo el paquete se revisa junto.** Después de cualquier cambio de contenido, desde la raíz del
  repo: `node docs/recursos/asincronico/verificar-modulo-13.js`. Regenera el expediente y la
  lectura y verifica cifras, enlaces, registro, texto meta, caso viejo, entidades reales, el
  manifiesto y que estas notas sigan apuntando a las láminas correctas. Cero fallas o no está listo.
- **La estructura de capítulo del curso vale desde la unidad 2.** Apertura, el caso de hoy,
  desarrollo, giro, resolución (con el próximo capítulo adentro) y qué nos llevamos, en un solo
  video de 30 a 40 minutos. La unidad 1 se grabó antes de que existiera esa estructura y queda como
  está: arranca en el caso del módulo (lámina 4) y no tiene caso ni resolución propios.
- **El caso es nuevo.** El Corredor Av. Guayacanes queda para las 12 sesiones. El Módulo 13 usa el
  Edificio Manzana 7 (`docs/recursos/caso-manzana7/`): mismos mecanismos en los giros, otro
  edificio, otras personas (Paula Cifuentes, Julián Mora, Rocío Ávila) y otra entidad ficticia
  (ADEP). Nada del módulo debe nombrar corredores ni sumideros; el `grep` de abajo lo verifica.
- **Los objetos se heredan, no se reintroducen.** Las fichas de bolsillo de las sesiones 02, 04, 06,
  08 y 09 se dan como lectura. El video las nombra, no las explica desde cero.
- **El giro se mantiene en cada unidad.** Es lo que mejor funcionó en el curso sincrónico, y en
  asincrónico funciona igual si no se anuncia.
- **Las horas son del participante.** El video es media hora por unidad; las otras dos horas y
  media son lecturas, cuaderno, autoevaluación y consulta. La tabla de la sección 6 del programa
  es la que justifica las 18 horas; si cambia el número de unidades o de ejercicios, se cambia ahí
  primero.
- **El registro es el de las sesiones del arco**: español neutro, impersonal en el cuerpo, *usted*
  en las instrucciones. Antes de publicar, el `grep` de verificación de `HILO-NARRATIVO.md` §8 sobre
  el deck, el programa y el cuaderno debe dar cero. Y este otro, sobre los mismos archivos más el
  expediente, también:

  ```
  grep -nE "Guayacanes|Tramo 2|corredor|sumidero|Marcela|Andrés|K0\+|GUA-T2|SUM-0" docs/sessions/13-*.md docs/recursos/asincronico/*.md docs/recursos/talleres/taller-13.md docs/recursos/caso-manzana7/*
  ```

---

## Calificación: qué mirar primero

1. **Que la respuesta esperada esté escrita antes de la respuesta del asistente** (parte 6.3). Si
   la columna está vacía o repite lo que contestó el asistente, la prueba no vale.
2. **Que la instrucción de la parte 1.1 tenga criterio de aceptación.** Sin él, la instrucción
   todavía es una pregunta; y es el ejercicio que más rápido muestra si se entendió la unidad 1.
3. **Que las reglas de la parte 4.2 tengan fuente.** Una regla con fuente *"la experiencia"* se
   devuelve con la pregunta: *¿dónde debería estar escrita?*
4. **Que la matriz de la parte 2.1 se haya contrastado contra las actas.** Una matriz perfecta sin
   la casilla del acta marcada es, exactamente, el giro de la unidad 2.
5. **Que la cuenta de servicio de la parte 3.2 tenga quién la aprueba y quién responde.** Son las
   dos casillas que nadie llena, y las dos que el compromiso 15-1 pedía.
