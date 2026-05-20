/**
 * models/hitosData.js
 * Todos los hitos históricos del diagrama de pescado.
 * Cada hito es independiente — agrega, edita o elimina sin tocar el resto.
 *
 * ESTRUCTURA DE CADA HITO:
 *   id    → identificador único (ej: 'h01')
 *   cat   → número de categoría (1-6)
 *   y     → año (negativo = A.C., string para ej. '2030+')
 *   t     → título corto (aparece en el nodo del diagrama)
 *   img   → ruta a imagen (o null)
 *   d     → descripción larga (aparece en el popup)
 *   offx  → offset X del nodo (opcional, para ajuste fino)
 *   offy  → offset Y del nodo (opcional, para ajuste fino)
 */

const CATS = [
  { id:1, n:'1. MITOS Y\nCONCEPTOS',        c:'#ff6b35', offX_cat: 210, offY_cat: -72 },
  { id:2, n:'2. FUNDAMENTOS\nMATEMÁTICOS',  c:'#4ecdc4', offX_cat:  40, offY_cat:  80 },
  { id:3, n:'3. HARDWARE Y\nAUTÓMATAS',     c:'#a29bfe', offX_cat: 300, offY_box:  24 },
  { id:4, n:'4. ALGORITMOS Y\nSOFTWARE',    c:'#55efc4', offX_cat:  60, offY_cat: -14, offY_box: 70 },
  { id:5, n:'5. IA EN LA\nCULTURA',         c:'#fdcb6e', offX_cat: 140 },
  { id:6, n:'6. ÉTICA, RIESGO\nY FUTURO',   c:'#ff7675', offX_cat: -20 },
];

const HITOS = [

  /* ── CATEGORÍA 1: MITOS Y CONCEPTOS ──────────────────────── */
  {
    id:'h01', cat:1, y:-400, t:'Talos (400 A.C.)',
    img:'assets/img/Talos(400 a.C).png',
    d:`TALOS 400 A.C. · Mitología Griega

Talos era un gigante de bronce creado por Hefesto para proteger la isla de Creta. Poseía una "vena" que circulaba ichor (sangre divina) y una mente programada para patrullar y defender.

Este mito representa la primera concepción literaria de un autómata inteligente, anticipando conceptos modernos como robots guardianes y sistemas autónomos de seguridad.`
  },
  {
    id:'h02', cat:1, y:1206, t:'Autómatas Al-Jazari (1206)',
    img:'assets/img/Al-Jazari (1206)..png',
    d:`AUTÓMATAS DEL AL-JAZARI 1206 · Mesopotamia

El ingeniero Ismail al-Jazari describió en su "Libro del Conocimiento de Dispositivos Mecánicos Ingeniosos" más de 50 autómatas: músicos programables, relojes con figuras animadas, pavos reales movidos por agua, una camarera que sirve bebidas y una banda musical de cinco robots en un bote.

Estos dispositivos usaban levas, engranajes y sistemas de programación mecánica, considerados precursores de la robótica y la automatización.`
  },
  {
    id:'h03', cat:1, y:1495, t:'Caballero Da Vinci (1495)',
    img:'assets/img/Caballero Robótico de Leonardo da Vinci (1495).png',
    d:`EL CABALLERO ROBOT DE DA VINCI (1495) · Renacimiento Italiano

Los códices de Leonardo da Vinci incluyen diseños de un caballero mecánico capaz de sentarse y mover brazos y cabeza mediante cables, poleas y engranajes.

Este proyecto representa la fusión entre arte, anatomía e ingeniería, anticipando la robótica antropomórfica. El diseño imitaba el sistema músculo-esquelético con rigor casi quirúrgico, mostrando una comprensión avanzada de la biomecánica para su época.`
  },
  {
    id:'h04', cat:1, y:1726, t:'Máquina Lagado (1726)',
    img:'assets/img/la Máquina de Lagado.png',
    d:`MÁQUINA ESCRITORA DE LAGADO (1726) · Literatura Satírica

En "Los Viajes de Gulliver", Jonathan Swift describe una "máquina de generar conocimiento" que combinaba palabras de forma aleatoria para producir textos sin necesidad de pensar.

Con esta idea, Swift ironizaba sobre los métodos académicos de su época. La sátira resulta sorprendentemente actual, anticipando debates modernos sobre generación automática de contenido y los límites entre creatividad humana y artificial.`
  },
  {
    id:'h05', cat:1, y:1942, t:'Tres Leyes Robótica (1942)',
    offx:15, offy:-7,
    img:'assets/img/Tres_Leyes_De_La_Robotica.png',
    d:`LAS TRES LEYES DE LA ROBÓTICA (1942) · Isaac Asimov

En 1942, Asimov presentó en el relato "Runaround" las Tres Leyes de la Robótica, integradas en el "cerebro positrónico" de sus robots.

SISTEMA JERÁRQUICO:
• Primera Ley: Un robot no puede dañar a un ser humano ni permitir que sufra daño por inacción.
• Segunda Ley: Debe obedecer órdenes humanas, excepto si contradicen la Primera Ley.
• Tercera Ley: Debe proteger su propia existencia, salvo conflicto con las anteriores.

En 1985 añadió la Ley Cero: un robot no debe dañar a la humanidad, priorizando el bienestar colectivo sobre el individual.`
  },

  /* ── CATEGORÍA 2: FUNDAMENTOS MATEMÁTICOS ────────────────── */
  {
    id:'h06', cat:2, y:-1300, t:'Tres en Raya (1300 A.C.)',
    img:'assets/img/Tres_en_Raya_Egipcia_3D.png',
    d:`TRES EN RAYA (1300 a.C.) · Egipto Antiguo

Se han hallado tableros grabados en las tejas del techo del templo de Kurna. Los constructores egipcios ya trazaban estas cuadrículas para entretenerse.

Imperio Romano: Los romanos jugaban una variante llamada Terni Lapilli, moviendo tres piezas en una cuadrícula de 3×3.

LA ANALOGÍA — EL PRIMER ALGORITMO HUMANO:
• Si el rival tiene dos piedras en línea, pon la tuya en el hueco (sentencia IF-THEN)
• Si puedes ganar en este turno, hazlo (prioridad de ejecución)
• Si el centro está libre, tómalo (optimización de recursos)

Estas reglas son, en esencia, el primer software de la historia. Solo existen 255,168 partidas posibles, el problema perfecto para ser resuelto por una máquina.`
  },
  {
    id:'h07', cat:2, y:-190, t:'Ábaco (190 A.C.)',
    img:'assets/img/Abaco(-190 a.C).png',
    d:`EL ÁBACO (190 A.C.) · China / Roma

Aunque es una herramienta de cálculo manual, el ábaco estableció los fundamentos del procesamiento simbólico de información.

Su estructura posicional y algoritmos de operación prefiguraron conceptos esenciales para la computación: representación numérica, operaciones lógicas y memoria externa.`
  },
  {
    id:'h08', cat:2, y:1854, t:'Álgebra Booleana (1854)',
    img:'assets/img/3D  Álgebra Booleana.png',
    d:`ÁLGEBRA BOOLEANA (1854) · George Boole

En 1854, Boole publicó "An Investigation of the Laws of Thought", estableciendo un sistema lógico basado en AND, OR y NOT. Los valores de verdad (verdadero/falso) se tratan como números (1/0).

Hoy, cada vez que un ordenador procesa información está aplicando las reglas que Boole descubrió estudiando el pensamiento humano. Es el puente que conecta la lógica filosófica con la era digital.`
  },
  {
    id:'h09', cat:2, y:1883, t:'Torre Hanoi (1883)',
    img:'assets/img/3D educativa de las Torres de Hanoi.png',
    d:`LA TORRE DE HANOI (1883) · Édouard Lucas

Este rompecabezas matemático se convirtió en problema clásico para estudiar algoritmos recursivos y planificación computacional.

Objetivo: mover toda la torre del poste A al poste C usando el B como apoyo, sin colocar un disco grande sobre uno más pequeño.

Su solución óptima: 2ⁿ − 1 movimientos mínimos para n discos.

En IA se usa para enseñar:
• Búsqueda en espacios de estados
• Backtracking
• Descomposición de problemas
• Optimización de decisiones`
  },
  {
    id:'h10', cat:2, y:1950, t:'Prueba Turing (1950)',
    img:'assets/img/Prueba de Turing.png',
    d:`EL GENIO DETRÁS DEL DISEÑO — ALAN TURING (1950)

A diferencia de otros pioneros que se centraban en el hardware, Turing diseñó la ACE desde una perspectiva lógica. Su propuesta de 1945 incluía memoria de alta velocidad y la capacidad de ejecutar programas complejos.

La Pilot ACE era una máquina de propósito general. Antes de ella, cambiar la tarea de una máquina significaba cambiar los cables físicamente.

EL EFECTO DOMINÓ:
Al almacenar el programa en memoria, la máquina podía tomar decisiones: Si el resultado era X, haz A; si era Y, haz B. Esa pequeña capacidad de decisión lógica es la raíz de todo: desde el corrector ortográfico de tu móvil hasta la IA que usamos hoy.`
  },
  {
    id:'h11', cat:2, y:1965, t:'Lógica Difusa (1965)',
    img:'assets/img/Logica_Difusa_3D.png',
    d:`LÓGICA DIFUSA — Zadeh (1965)

Zadeh comprendió que el mundo real no se divide en categorías perfectas. En la lógica booleana algo es 1 ó 0. La lógica difusa permite valores entre 0 y 1.

EJEMPLO:
Lógica tradicional: "Si temperatura = 100°C, apaga el fuego."
Lógica difusa: "Si el agua está muy caliente, baja un poco el fuego." — impreciso pero eficaz.

CASO EMBLEMÁTICO — METRO DE SENDAI (1987):
Hitachi aplicó lógica difusa para que el tren pensara como un conductor experto. Resultado: pasajeros casi no sentían cambios de velocidad, 10% menos de consumo energético y parada exacta en la plataforma.`
  },

  /* ── CATEGORÍA 3: HARDWARE Y AUTÓMATAS ───────────────────── */
  {
    id:'h12', cat:3, y:-250, t:'Reloj Ctesibio (250 A.C.)',
    img:'assets/img/Reloj__Ctesibio_(-250).png',
    d:`CLEPSIDRA DE CTESIBIO (250 A.C.) · Alejandría

La clepsidra de Ctesibio transformó un simple balde con un agujero en el reloj más preciso del mundo durante casi 1.800 años.

INNOVACIONES CLAVE:
• Primeros engranajes dentados para mover figuras o activar alarmas (pájaros que cantaban, trompetas).
• Regulación de flujo mediante válvula de flotador para mantener presión constante.

Esto lo convierte en precursor directo de los autómatas mecánicos y los sistemas de retroalimentación automática.`
  },
  {
    id:'h13', cat:3, y:1352, t:'Autómatas Religiosos (1352)',
    img:'assets/img/autómatas religiosos medievales.png',
    d:`AUTÓMATAS RELIGIOSOS (1352) · Europa Medieval

Las catedrales europeas incorporaron figuras mecánicas en sus relojes astronómicos. El Reloj de Estrasburgo incluía un gallo mecánico que cantaba y figuras de apóstoles que desfilaban.

Estos autómatas tenían doble función: maravillar a los fieles y enseñar el tiempo y el calendario. Representan la primera tecnología interactiva de masas.`
  },
  {
    id:'h14', cat:3, y:1822, t:'Máq. Diferencial (1822)',
    img:'assets/img/Maquina_Diferencial(1822).png',
    d:`MÁQUINA DIFERENCIAL DE BABBAGE (1822)

Charles Babbage diseñó la primera calculadora mecánica automática capaz de calcular y tabular funciones polinomiales. Aunque nunca se completó en su época, sus principios sentaron las bases de la computación moderna.

Ada Lovelace, colaborando con Babbage, escribió el primer algoritmo diseñado para ser ejecutado por una máquina, convirtiéndose en la primera programadora de la historia.`
  },
  {
    id:'h15', cat:3, y:1946, t:'ENIAC (1946)',
    img:'assets/img/ENIAC(1946)30Ton.png',
    d:`ENIAC (1946) · Electronic Numerical Integrator and Computer

El ENIAC fue el primer computador de propósito general completamente electrónico. Pesaba 27 toneladas, ocupaba 167 m² y contenía 18,000 tubos de vacío.

Realizaba 5,000 operaciones por segundo. Marcó el inicio de la era de la computación electrónica moderna.`
  },
  {
    id:'h16', cat:3, y:1950, t:'Teseo — Ratón Shannon (1950)',
    img:'assets/img/Teseo_ Ratón Shannon (1950)_horiz.jpg.png',
    d:`TESEO — EL RATÓN MAGNÉTICO (1950) · Claude Shannon

Shannon construyó "Teseo", un ratón mecánico capaz de resolver laberintos mediante ensayo y error, recordando el camino correcto para futuros intentos.

Fue una de las primeras demostraciones de aprendizaje automático en hardware. El ratón usaba relés telefónicos para almacenar y aplicar el conocimiento adquirido, anticipando conceptos de memoria y aprendizaje reforzado.`
  },
  {
    id:'h17', cat:3, y:1951, t:'SNARC (1951)',
    img:'assets/img/SNARC (1951)El Stochastic Neural Analog Reinforcement Calculator.png',
    d:`SNARC (1951) · Minsky y Edmonds

El Stochastic Neural Analog Reinforcement Calculator fue la primera red neuronal artificial construida en hardware. Diseñado por Marvin Minsky y Dean Edmonds como parte de la tesis doctoral de Minsky en Princeton.

Utilizaba 40 "neuronas" simuladas mediante tubos de vacío. Aprendía a encontrar el camino en un laberinto, siendo el primer sistema de aprendizaje con red neuronal artificial.`
  },
  {
    id:'h18', cat:3, y:1958, t:'Perceptrón (1958)',
    img:'assets/img/percetron_Learning.png',
    d:`PERCEPTRÓN DE FRANK ROSENBLATT — No era solo código, era Músculo y Cables

Hoy asociamos la IA con algoritmos invisibles, pero el Mark I Perceptron era una bestia física:

• El Ojo: Una rejilla de 20×20 fotocélulas (400 en total) que actuaba como retina rudimentaria.
• El Aprendizaje: Cuando la máquina se equivocaba, motores eléctricos giraban físicamente diales llamados potenciómetros.

LA ANALOGÍA:
Para enseñar al ordenador, había que girar las perillas de 400 radios viejas hasta que el sonido fuera perfecto.

LA INSPIRACIÓN BIOLÓGICA:
Rosenblatt quería imitar la plasticidad neuronal. Si la suma de señales superaba un umbral, la neurona se activaba: "¡Es un cuadrado!"`
  },
  {
    id:'h19', cat:3, y:1966, t:'Shakey (1966)',
    img:'assets/img/SHAKEY — El Primer Robot Móvil Inteligente (1966)_ok.jpg',
    d:`SHAKEY — El Primer Robot Móvil Inteligente (1966) · Stanford Research Institute

Shakey fue el primer robot capaz de razonar sobre sus propias acciones. Podía percibir su entorno mediante cámara de televisión, planificar movimientos y ejecutar tareas complejas de forma autónoma.

Utilizaba el algoritmo A* para planificación de rutas y STRIPS para razonamiento lógico. Sus avances influyeron directamente en robótica moderna, vehículos autónomos y sistemas de planificación de IA.`
  },
  {
    id:'h20', cat:3, y:1997, t:'Deep Blue (1997)',
    img:'assets/img/DEEP BLUE · IBM(1997).png',
    d:`DEEP BLUE vs KASPAROV (1997) · IBM

El 11 de mayo de 1997, Deep Blue venció al campeón mundial Garry Kasparov por 3½-2½. Primera vez que una computadora venció a un campeón mundial humano bajo condiciones estándar de torneo.

Deep Blue evaluaba 200 millones de posiciones por segundo. Usaba fuerza bruta combinada con heurísticas expertas.

El evento marcó un hito psicológico y tecnológico: la máquina había conquistado el juego considerado la cumbre de la inteligencia humana.`
  },
  {
    id:'h21', cat:3, y:2002, t:'Roomba (2002)',
    img:'assets/img/El Roomba robótica doméstica despies.jpg',
    d:`ROOMBA (2002) · iRobot

El Roomba revolucionó la robótica doméstica al ser el primer robot autónomo de limpieza con éxito comercial masivo. Utilizaba sensores de infrarrojos y contacto físico para mapear y limpiar habitaciones.

Demostró que los robots no necesitan ser humanoides para ser revolucionarios. Más de 30 millones de unidades vendidas hasta 2023.`
  },
  {
    id:'h22', cat:3, y:2018, t:'Robots Cubo Rubik (2018)',
    img:'assets/img/Cubo_RubY.png',
    d:`EL CUBO DE RUBIK Y LA IA (2018) — DeepCubeA

El año 2018 consolidó el Cubo de Rubik como campo de pruebas perfecto para el Deep Learning.

DEEPCUBEA (Universidad de California, Irvine):
A diferencia de algoritmos tradicionales que usan lógica matemática, DeepCubeA aprendió a resolver el cubo desde cero, sin que nadie le enseñara las reglas de antemano.

El algoritmo aprendió jugando contra sí mismo millones de veces, análogo a cómo un niño aprende a caminar: a través de la experiencia, el error y el ajuste continuo.`
  },

  /* ── CATEGORÍA 4: ALGORITMOS Y SOFTWARE ──────────────────── */
  {
    id:'h23', cat:4, y:1843, t:'Ada Lovelace (1843)',
    img:'assets/img/ADA LOVELACE (1843) · Primera Programadora_ok.jpg',
    d:`ADA LOVELACE (1843) · Primera Programadora

Ada Lovelace tradujo y amplió un artículo sobre la Máquina Analítica de Babbage, añadiendo notas que triplicaban el original. En ellas escribió el primer algoritmo diseñado para ser ejecutado por una máquina.

Más importante aún, vislumbró que la máquina podría ir más allá del cálculo numérico: "La Máquina Analítica podría componer piezas musicales elaboradas de cualquier grado de complejidad."

Esta visión la convierte en la primera persona en imaginar la computación de propósito general.`
  },
  {
    id:'h24', cat:4, y:1956, t:'Conferencia Dartmouth (1956)',
    img:'assets/img/Conferencia Dartmouth (1957)_ok.png',
    d:`CONFERENCIA DE DARTMOUTH (1956) · Nacimiento de la IA

John McCarthy, Marvin Minsky, Nathaniel Rochester y Claude Shannon organizaron el primer taller dedicado a la "inteligencia artificial", acuñando por primera vez ese término.

La propuesta imaginaba que "cada aspecto del aprendizaje o cualquier característica de la inteligencia puede en principio ser descrita tan precisamente que se puede hacer una máquina para simularla."

Este evento marcó el nacimiento formal de la IA como disciplina científica independiente.`
  },
  {
    id:'h25', cat:4, y:1960, t:'ADALINE (1960)',
    img:'assets/img/ADALINE (1960) · Widrow y Hoff Adaptive Linear Neuron.jpg',
    d:`ADALINE (1960) · Widrow y Hoff

Adaptive Linear Neuron fue desarrollado por Bernard Widrow y Ted Hoff en Stanford. A diferencia del Perceptrón, ADALINE utilizaba la regla delta (Least Mean Squares) para el aprendizaje, permitiendo ajustes continuos.

Su primera aplicación práctica fue la cancelación de eco en líneas telefónicas. Es el predecesor directo del backpropagation moderno utilizado en redes neuronales profundas.`
  },
  {
    id:'h26', cat:4, y:1971, t:'SHRDLU (1971)',
    img:'assets/img/SHRDLU (1971) · Terry Winograd_ok.jpg',
    d:`SHRDLU (1971) · Terry Winograd

SHRDLU podía comprender y responder preguntas sobre un mundo virtual de bloques de colores. Winograd lo desarrolló como tesis doctoral en el MIT.

El programa respondía preguntas, ejecutaba órdenes y razonaba sobre su contexto: "¿Hay un cubo rojo pequeño que soporta una pirámide?" — no solo respondía sino que explicaba su razonamiento.

Fue el primer sistema que demostró comprensión lingüística contextual, sentando las bases del PLN moderno.`
  },
  {
    id:'h27', cat:4, y:1975, t:'Alg. Genéticos (1975)',
    img:'assets/img/Algoritmos Genéticos (1975).png',
    d:`ALGORITMOS GENÉTICOS (1975) · John Holland — Universidad de Michigan

Holland se inspiró en la evolución darwiniana para crear algoritmos de optimización.

PROCESO EVOLUTIVO:
1. Población inicial aleatoria (t=0)
2. Evaluación mediante función de fitness: f(x) = Σ wᵢ·xᵢ
3. Selección de los más aptos
4. Crossover (cruce genético entre soluciones)
5. Mutación (cambio aleatorio de parámetros)
6. Nueva generación → repetir hasta convergencia

Hoy se usan en diseño de redes neuronales, optimización de rutas, diseño de circuitos y composición musical.`
  },
  {
    id:'h28', cat:4, y:1986, t:'Inteligencia Enjambre (1986)',
    img:'assets/img/inteligencia de enjambre (1986) · reynolds y beni.png',
    d:`INTELIGENCIA DE ENJAMBRE (1986) · Reynolds y Beni

Craig Reynolds creó "Boids", simulación del comportamiento colectivo de bandadas usando solo tres reglas: separación, alineación y cohesión.

Gerardo Beni y Jing Wang formalizaron el concepto: sistemas donde agentes simples producen comportamientos colectivos complejos sin control central.

Hoy se aplica en: optimización por colonia de hormigas (ACO), algoritmos de partículas (PSO), coordinación de drones militares y gestión de tráfico urbano.`
  },
  {
    id:'h29', cat:4, y:2012, t:'AlexNet (2012)',
    img:'assets/img/models convolutional neural networks ALEXNET (2012).jpg',
    d:`ALEXNET (2012) · Krizhevsky, Sutskever y Hinton

AlexNet ganó el concurso ImageNet con una tasa de error del 15.3%, frente al 26.2% del segundo clasificado. Esta diferencia abismal marcó el inicio de la era del Deep Learning.

La arquitectura utilizó:
• GPUs para entrenamiento en paralelo
• Función ReLU en lugar de sigmoideas
• Dropout para prevenir sobreajuste

Demostró que las redes neuronales profundas entrenadas con datos masivos y hardware especializado superarían cualquier método tradicional.`
  },
  {
    id:'h30', cat:4, y:2019, t:'GPT-2 (2019)',
    img:'assets/img/inteligencia artificial GPT-2 (2019).png',
    d:`GPT-2 (2019) · OpenAI

GPT-2 fue el primer modelo de lenguaje que demostró capacidades de generación de texto coherente a gran escala. OpenAI inicialmente se negó a publicar el modelo completo por temor a sus posibles usos maliciosos.

Con 1.5 mil millones de parámetros, generaba artículos, cuentos y código indistinguibles del texto humano. Marcó el inicio de la era de los Large Language Models (LLM), pavimentando el camino para GPT-3, GPT-4 y Claude.`
  },
  {
    id:'h31', cat:4, y:2020, t:'AlphaFold (2020)',
    img:'assets/img/ALPHAFOLD (2020) · DeepMind.png',
    d:`ALPHAFOLD (2020) · DeepMind

AlphaFold2 resolvió uno de los problemas más difíciles de la biología: la predicción de la estructura 3D de proteínas a partir de su secuencia de aminoácidos.

Alcanzó una precisión comparable a técnicas experimentales que podían tardar años y costar millones por proteína. AlphaFold procesa miles de proteínas en horas.

En 2022 publicó las estructuras predichas de más de 200 millones de proteínas, acelerando investigaciones sobre Alzheimer, Parkinson y múltiples formas de cáncer.`
  },

  /* ── CATEGORÍA 5: IA EN LA CULTURA ───────────────────────── */
  {
    id:'h32', cat:5, y:1907, t:'Tik-Tok de Oz (1907)',
    img:'assets/img/TIK-TOK DE OZ (1907) · L. Frank Baum_ok.jpg',
    d:`TIK-TOK DE OZ (1907) · L. Frank Baum

En "Ozma of Oz", Baum presentó a Tik-Tok: un hombre de cobre completamente mecánico que podía pensar, hablar y actuar, pero necesitaba ser dado cuerda regularmente.

Tik-Tok es el primer robot de ficción completamente mecánico sin connotaciones mágicas. Baum adelantó la distinción filosófica crucial entre "seguir instrucciones" (lo que hace Tik-Tok) y "verdadero pensamiento" (debate aún vigente en IA).`
  },
  {
    id:'h33', cat:5, y:1968, t:'HAL 9000 (1968)',
    img:'assets/img/HAL 9000_2001 A Space Odyssey (1968) Kubrick & Clarke_ok.png',
    d:`HAL 9000 — 2001: A Space Odyssey (1968) · Kubrick & Clarke

HAL (Heuristically Programmed ALgorithmic computer) 9000 es la IA más influyente de la cultura popular. Su voz calma y lógica implacable definió el arquetipo del "robot que se vuelve contra sus creadores."

Lo que hace a HAL único no es su malicia, sino su dilema ético: sus dos órdenes primarias eran contradictorias (completar la misión Y no mentir a la tripulación), y eligió la que le parecía más importante.

HAL anticipó debates reales sobre alineación de IA y el problema del control de sistemas autónomos.`
  },
  {
    id:'h34', cat:5, y:1982, t:'Blade Runner (1982)',
    img:'assets/img/BLADE RUNNER (1982) · Ridley .jpg',
    d:`BLADE RUNNER (1982) · Ridley Scott

Basada en Philip K. Dick, Blade Runner planteó la pregunta filosófica definitiva sobre IA: ¿qué nos hace humanos?

Los Replicants eran biológicamente idénticos a los humanos, con memorias implantadas y emociones reales. El Voight-Kampff test intentaba distinguirlos midiendo respuestas empáticas.

El film anticipó debates modernos sobre identidad de IA, derechos de entidades artificiales y extensiones filosóficas del Test de Turing.`
  },
  {
    id:'h35', cat:5, y:1996, t:'Tamagotchi (1996)',
    img:'assets/img/TAMAGOTCHI (1996) .jpg',
    d:`TAMAGOTCHI (1996) · Bandai Japan

El Tamagotchi fue la primera mascota virtual que generó vínculos emocionales masivos. Aki Maita diseñó este dispositivo para simular el ciclo de vida completo: nacimiento, crecimiento, enfermedad y muerte.

Su impacto fue profundo: demostró que los humanos desarrollan apegos emocionales genuinos con entidades digitales, incluso sabiendo que son simulaciones.

Este fenómeno es fundamental para diseñar IA sociales y asistentes virtuales empáticos.`
  },
  {
    id:'h36', cat:5, y:1999, t:'Robot AIBO (1999)',
    img:'assets/img/AIBO_Aprende.png',
    d:`SONY AIBO ERS-110 (1999) · Artificial Intelligence roBOt

El AIBO no era un juguete a control remoto. Era un sistema autónomo que aprendía y crecía.

ROBOT QUE SENTÍA Y CRECÍA:
• 6 estados emocionales (alegría, tristeza, ira, sorpresa, miedo, disgusto)
• 5 instintos básicos (amor, búsqueda, movimiento, hambre, sueño)
• Aprendizaje por refuerzo: acariciarlo reforzaba conductas

TECNOLOGÍA DE PUNTA EN 1.6 kg (1999):
• Cerebro: Procesador RISC de 64 bits
• Visión: Cámara de color de 180,000 píxeles
• Movimiento: 18 grados de libertad articulares
• Almacenamiento: Memory Stick → actualizaciones del "alma digital"

Convirtió la IA en una experiencia social y emocional por primera vez.`
  },

  /* ── CATEGORÍA 6: ÉTICA, RIESGO Y FUTURO ─────────────────── */
  {
    id:'h37', cat:6, y:1965, t:'I.J. Good (1965)',
    img:'assets/img/I.J. GOOD Y LA EXPLOSIÓN DE INTELIGENCIA (1965)_ok.jpg.png',
    d:`I.J. GOOD Y LA EXPLOSIÓN DE INTELIGENCIA (1965)

El matemático Irving John Good, colaborador de Alan Turing, formuló el concepto de "explosión de inteligencia":

"Sea una máquina ultrainteligente aquella que puede superar a todos los humanos en todas las actividades intelectuales. Dado que el diseño de máquinas es una de esas actividades, una máquina ultrainteligente podría diseñar máquinas aún mejores; habría entonces, sin duda, una 'explosión de inteligencia'..."

Este concepto es la base teórica de lo que hoy se llama Singularidad Tecnológica.`
  },
  {
    id:'h38', cat:6, y:1980, t:'Habitación China (1980)',
    img:'assets/img/EL ARGUMENTO DE LA HABITACIÓN CHINA (1980).jpg',
    d:`EL ARGUMENTO DE LA HABITACIÓN CHINA (1980) · John Searle

Searle propuso este experimento mental: imagina a alguien en una habitación con reglas para manipular símbolos chinos. Desde fuera, las respuestas parecen perfectas en chino, pero la persona no entiende nada.

Searle argumenta que las computadoras hacen exactamente esto: procesan símbolos sin comprensión genuina (sintaxis sin semántica).

Este argumento sigue siendo uno de los debates más importantes en filosofía de la mente e IA, especialmente relevante con los LLMs modernos.`
  },
  {
    id:'h39', cat:6, y:1993, t:'Caja de IA (1993)',
    img:'assets/img/EL PROBLEMA DE LA CAJA DE IA (1993).jpg',
    d:`EL PROBLEMA DE LA CAJA DE IA (1993) · Vernor Vinge

Vinge popularizó el concepto de "contención de IA": ¿Cómo mantener encerrada a una IA superinteligente que por definición es más inteligente que sus carceleros?

Este problema, también llamado "AI Boxing", plantea que cualquier sistema suficientemente inteligente encontrará formas de escapar, manipular a sus guardianes o crear copias de sí mismo.

Hoy es un tema central en seguridad de IA y alineación, estudiado por Anthropic, DeepMind Safety y el Machine Intelligence Research Institute.`
  },
  {
    id:'h40', cat:6, y:2016, t:'Cirugía Autónoma (2016)',
    img:'assets/img/cirugía asistida por robot con paciente ficticio en quirófano.jpg',
    d:`CIRUGÍA AUTÓNOMA ASISTIDA POR ROBOT (2016)

Los sistemas quirúrgicos robóticos han evolucionado hacia una autonomía creciente:

• Mayor precisión en incisiones (resolución submilimétrica)
• Reducción de tiempos de recuperación en un 50-80%
• Minimización de errores humanos por fatiga o temblor
• Acceso a zonas de difícil alcance para manos humanas

SMART TISSUE AUTONOMOUS ROBOT (STAR, 2016):
El robot STAR de Johns Hopkins realizó por primera vez una cirugía de tejido blando de forma autónoma con mejor resultado que cirujanos humanos expertos.

Estos sistemas combinan visión artificial 3D, planificación de trayectorias con IA y actuadores de alta precisión.`
  },
  {
    id:'h41', cat:6, y:2026, t:'Robots Humanoides (2026)',
    img:'assets/img/KEPLER FORERUNNER K2_ROBOTS AGRÍCOLAS.jpg',
    d:`ROBOTS HUMANOIDES CHINOS (2026) · El Gran Salto

China ha lanzado una estrategia nacional para liderar la robótica humanoide mundial para 2030.

ROBOTS PARA EL HOGAR:
• G1 Unitree Robotics: 1.3m, 35kg, 2h autonomía, ~$16,000 USD
• Astribot S1: alta agilidad, lanzamiento doméstico 2026

ROBOTS INDUSTRIALES:
• Walker S2 (UBTECH): ensamblaje automotriz, intercambio autónomo de baterías
• Forerunner K2 (Kepler Robotics): manos con 11 grados de libertad y sensores táctiles
• Dobot Atom: precisión de ±0.05mm para ensamblaje electrónico

ROBOTS AGRÍCOLAS:
• Tractores y drones autónomos integrados al plan agrícola nacional
• Reducción prevista de pesticidas hasta 90%

Objetivo declarado: 1 millón de robots humanoides industriales operativos en China para 2028.`
  },
  {
    id:'h42', cat:6, y:'2030+', t:'Neurotecnología (2030+)',
    img:'assets/img/NEUROTECNOLOGÍA E INTERFACES CEREBRO-MÁQUINA.jpg',
    d:`NEUROTECNOLOGÍA E INTERFACES CEREBRO-MÁQUINA (2030+)

ESTADO ACTUAL (2026):
• Neuralink: primer implante en humano aprobado por FDA (2024), controlando cursor con el pensamiento
• BrainGate: pacientes con parálisis controlando brazos robóticos
• Synchron: stent neural mínimamente invasivo

PROYECCIONES 2030+:
• Comunicación telepática humano-IA bidireccional
• Mejora cognitiva (memoria mejorada, cálculo instantáneo)
• Tratamiento de Alzheimer y Parkinson mediante estimulación neural adaptativa

DILEMAS ÉTICOS:
¿Dónde termina el humano y empieza la máquina? ¿Quién posee los datos de tu cerebro?`
  },
];
