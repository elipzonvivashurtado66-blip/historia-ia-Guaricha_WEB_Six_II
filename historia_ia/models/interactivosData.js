/**
 * models/interactivosData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Mapa de HITO → INTERACTIVO HTML
 *
 * Para agregar un interactivo a cualquier hito:
 *   1. Crea el archivo HTML en la carpeta interactivos/
 *   2. Agrega una entrada aquí con el id del hito y la ruta
 *
 * El usuario verá un botón "▶ INTERACTIVO" en el popup del hito.
 * Al hacer clic en la imagen del popup también se abre el interactivo.
 *
 * ESTRUCTURA:
 *   'id-del-hito': {
 *     archivo:    'interactivos/mi-interactivo.html',
 *     label:      'Texto del botón (opcional)',
 *     tooltip:    'Descripción rápida (opcional)',
 *   }
 * ─────────────────────────────────────────────────────────────────────────────
 */

const INTERACTIVOS = {

  /* ── CATEGORÍA 1: MITOS Y CONCEPTOS ──────────────────────── */
  'h01': {
    archivo: 'interactivos/talos-400ac.html',
    label:   '▶ Simular Patrulla de Talos',
    tooltip: 'Activa al guardián de bronce e intercepta intrusos',
  },
  // h02: sin interactivo aún — agrega el archivo y descomenta
   'h02': { 
    archivo: 'interactivos/al-jazari-1206.html', 
    label: '▶ Explorar Autómatas',
    tooltip: 'Activa automatas de al-jazari',
  },
   'h03': {
    archivo: 'interactivos/da-vinci-1495.html',
    label: '▶ Ver Diseño',
    tooltip: 'Caballero Da Vinci (1495)'
  },

  // 'h04': { archivo: 'interactivos/lagado-1726.html', label: '▶ Generador de Texto' },
  
   'h04': {
    archivo: 'interactivos/Máquina Lagado.html',
    label: '▶ La Máquina es un dispositivo ficticio\n para escribir libros descrito en la novela satírica de 1726, Los viajes de Gulliver,',
    tooltip: 'Eric A. Weiss sugiere que es una referencia temprana\n a un dispositivo similar a lo que hoy se conoce como inteligencia artificial )'
  },  
    
   'h06': {
    archivo: 'interactivos/Tres en Raya.html',
    label: '▶ Evolución: Aunque la mecánica básica de tres en línea es milenaria,\n el juego moderno se popularizó en Gran Bretaña\na mediados del siglo XIX bajo el nombre de "Noughts and Crosses".',
    tooltip: 'Actualmente, el juego es un "juego resuelto", lo que significa que con un juego \nperfecto por ambos jugadores, el resultado siempre será un empate',
     },

     'h05': {
    archivo: 'interactivos/tres-leyes-1942.html',
    label: '▶ Test de las 3 Leyes',
    tooltip: 'Activa Las Tres leyes de la Robotica',
     },

  /* ── CATEGORÍA 2: FUNDAMENTOS MATEMÁTICOS ────────────────── */
  // 'h06': { archivo: 'interactivos/tres-en-raya-1300ac.html', label: '▶ Jugar Tres en Raya' },
   'h07': {
    archivo: 'interactivos/abaco-190ac.html',
    label: '▶ Usar el Ábaco',
    tooltip: 'Activa abaco',
   },

  'h08': {
    archivo: 'interactivos/algebra-booleana-1854.html',
    label:   '▶ Lluvia Binaria Booleana  INTERCAMBIAN con LLuvia de operadores lógicos',
    tooltip: 'Visualización interactiva del universo binario de Boole y operadores lógicos',
  },
  'h09': {
    archivo: 'interactivos/torre-hanoi.html',
    label:   '▶ Resolver Torre de Hanói',
    tooltip: 'Puzzle interactivo con auto-resolver y contador de movimientos',
  },

  'h10': {
    archivo: 'interactivos/prueba-turing-1950.html',
    label:   '▶ Hacer la Prueba de Turing',
    tooltip: '¿Puedes distinguir a la máquina del humano? 10 preguntas.',
  },
   
    'h11': {
    archivo: 'interactivos/logica-difusa-1965.html',
    label:   '▶ Explorar Lógica Difusa',
    tooltip: 'las preposiciones pueden tener valores de verdad\n intermedios es decir pueden ser verdaderas en cierto grado',
  }, 

  /* ── CATEGORÍA 3: HARDWARE Y AUTÓMATAS ───────────────────── */
   
     'h12': {
    archivo: 'interactivos/ctesibio-250ac.html',
    label:   '▶ el reloj más preciso del mundo durante casi 1.800 años.',
    tooltip: ' Regulación de flujo mediante válvula\n de flotador para mantener presión constante',
    
  },
  
    'h13': {
    archivo: 'interactivos/Autómatas Religiosos.html',
    label:   '▶ Autómatas Religiosos ',
    tooltip: '  La estética es medieval-gótica oscura',
    
  }, 
  // 'h14': { archivo: 'interactivos/babbage-1822.html', label: '▶ Operar la Máquina' },

  'h14': {
    archivo: 'interactivos/Máq. Diferencial.html',
    label:   '▶ Charles Babbage anunció por primera vez la invención de la Máquina Diferencial,\n su primera máquina de calcular, en un artículo leído en \nla Real Sociedad Astronómica el 14 de junio de 1822s ',
    tooltip: '  la Máquina Diferente n.° 1 de Babbage , aproximadamente 2000 piezas',
    
  }, 


  // 'h15': { archivo: 'interactivos/eniac-1946.html', label: '▶ Programar el ENIAC' },
    'h15': {
    archivo: 'interactivos/eniac.html',
    label:   '▶ EL RATÓN MAGNÉTICO ',
    tooltip: ' "Teseo", un ratón mecánico capaz de resolver laberintosmediante ensayo y error,\nrecordando el camino correcto para futuros intentos.',
    },

    'h16': {
    archivo: 'interactivos/Teseo-Ratón Shannon.html',
    label:   '▶ ENIAC (1946) · Electronic Numerical Integrator and Computer',
    tooltip: ' el primer computador de\n propósito general completamente electrónico',
    },

    'h17': {
    archivo: 'interactivos/SNARC.html',
    label:   '▶ La Calculadora de Refuerzo Analógico Neuronal Estocástico ( SNARC )\n es una máquina de red neuronal diseñada por Marvin Lee Minsky\n Impulsado por una carta de Minsky, George Armitage Miller reunió la financiación',
    tooltip: ' Durante sus años de estudiante de pregrado, Minsky se inspiró en el artículo de Warren McCulloch \ny Walter Pitts de 1943 sobre neuronas artificiales y decidió construir una máquina de este tipo',
    },
    
    'h18': {
    archivo: 'interactivos/Perceptrón.html',
    label:   '▶ PERCEPTRÓN DE FRANK ROSENBLATT\n No era solo código, era Músculo y Cables \nHoy asociamos la IA con algoritmos invisibles, pero el Mark I Perceptron era una bestia física',
    tooltip: 'Rosenblatt quería imitar la plasticidad neuronal. \nSi la suma de señales superaba un umbral, la neurona se activaba',
    },

    'h19': {
    archivo: 'interactivos/Shakey.html',
    label:   '▶ SHAKEY El Primer Robot Móvil Inteligente (1966) Stanford Research Institute',
    tooltip: ' Shakey fue el primer robot capaz de razonar sobre sus propias acciones.\n Podía percibir su entorno mediante cámara de televisión,\n planificar movimientos y ejecutar tareas complejas de forma autónoma.',
    },

    
  // 'h20': { archivo: 'interactivos/deep-blue-1997.html', label: '▶ Jugar contra Deep Blue' },

  /* ── CATEGORÍA 4: ALGORITMOS Y SOFTWARE ──────────────────── */
  'h23': {
    archivo: 'interactivos/Ada Lovelace.html',
    label:   '▶ Hacer la Prueba Ada Lovelace ',
    tooltip:'En la teoría de los números.',
   },
   
  'h24': {
    archivo: 'interactivos/CONFERENCIA DE DARTMOUTH .html',
    label:   '▶  CONFERENCIA DE DARTMOUTH(un estudio y bases sobre IA.)',
    tooltip:'Diez personas llevaron a cabo un estudio y bases sobre IA.',
   }, 

  'h25': {
    archivo: 'interactivos/adaline.html',
    label:   '▶ Hacer la Prueba ADALINE ',
    tooltip:'aprendizaje automático.',
   },

   'h26': {
    archivo: 'interactivos/SHRDLU Terry Winograd.html',
    label:   '▶ Hacer la Prueba SHRDLU ',
    tooltip: ' combinando un análisis visual del mundo de bloques.',
   },

   'h27': {
    archivo: 'interactivos/geneticos.html',
    label:   '▶ Hacer la Prueba  Algoritmo Genético',
    tooltip: ' algoritmo Genetico.',
   },

   'h28': {
    archivo: 'interactivos/Inteligencia Enjambre.html',
    label:   '▶ Hacer la Prueba  Inteligencia de Enjambre',
    tooltip: ' algoritmo Enjambre.',
   },

   'h29': {
    archivo: 'interactivos/AlexNet (2012).html',
    label:   '▶ Hacer la Prueba  Inteligencia de AlexNet',
    tooltip: ' redes neuronales profundas entrenadas\n con datos masivos y hardware especializado .',
   },

   'h30': {
    archivo: 'interactivos/GPT.html',
    label:   '▶  OpenAI inicialmente se negó a publicar el modelo \ncompleto por temor a sus posibles usos maliciosos..',
    tooltip: ' GPT-2 fue el primer modelo de lenguaje que demostró\ncapacidades de generación de texto coherente a gran escala.',
   },

   'h31': {
    archivo: 'interactivos/AlphaFold.html',
    label:   '▶ la predicción de la estructura 3D\n de proteínas a partir de su secuencia de aminoácidos.',
    tooltip: ' AlphaFold procesa miles de proteínas en horas.',
   },
   
   
   

  /* ── CATEGORÍA 5: IA EN LA CULTURA ───────────────────────── */

   'h32': {
    archivo: 'interactivos/Tik-Tok de Oz.html',
    label:   '▶ Tik-Tok es un robot mecánico creado por L. Frank Baum,\n introducido como personaje principal en el libro Ozma de Oz (1907) .',
    tooltip: ' Es un "hombre máquina" de cobre que funciona con cuerda,\n considerado uno de los primeros robots en la literatura moderna',
   },


   'h33': {
    archivo: 'interactivos/Hal9000.html',
    label:   '▶ Las películas y los libros de ciencia ficción siempre se han sentido fascinados\n por el concepto de inteligencia artificial (IA) y sus implicaciones para la humanidad" .',
    tooltip: ' la literatura de ciencia ficción hasta las últimas superproducciones cinematográficas,\n la IA ha sido un tema central que ha cautivado la imaginación,',
   },


   'h34': {
    archivo: 'interactivos/Blade Runner.html',
    label:   '▶ un policía retirado ("Blade Runner"), encargado de "retirar" (matar) a cuatro replicantes Nexus 6 —humanos \nbioingenierizados esclavos— fugitivos que buscan extender su corta esperanza de vida." .',
    tooltip: ' Los replicantes son superiores en fuerza e inteligencia,',
   },

   'h35': {
    archivo: 'interactivos/Tamagotchi.html',
    label:   '▶ Un día estaba sentado en mi escritorio en el trabajo y sentí una extraña necesidad de construir algo. Después de mirar un rato,\n vi una matriz de LED y eso me dio una idea: "¡QUIERO HACER UN TAMAGOTCHI!" .',
    tooltip: ' El Tamagotchi (たまごっち Tamagocchi?) es una mascota digital portátil',
   },

  // 'h36': { archivo: 'interactivos/aibo-1999.html', label: '▶ Interactuar con AIBO' },
    'h36': {
    archivo: 'interactivos/Robot AIBO.html',
    label:   '▶ AIBO ( Actificial Intelligence RoBot , homónimo de aibō (相棒) , "compañero" o "compañero" en japonés)\n es una serie de perros robóticos diseñados y fabricados por Sony .\n Sony anunció un prototipo de Aibo a mediados de 1998',
    tooltip: ' El 26 de enero de 2006, Sony anunció que descontinuaría AIBO ',
   },
   


  /* ── CATEGORÍA 6: ÉTICA, RIESGO Y FUTURO ─────────────────── */
  // 'h38': { archivo: 'interactivos/habitacion-china-1980.html', label: '▶ Entrar a la Habitación' },

  'h37': {
    archivo: 'interactivos/concepto de singularidad tecnológica.html',
    label:   '▶ Definamos una máquina ultrainteligente como aquella capaz de superar con creces todas las actividades intelectuales de cualquier ser humano, por muy inteligente que sea.\n Dado que el diseño de máquinas es una de estas actividades intelectuales,\n una máquina ultrainteligente podría diseñar máquinas aún mejores.',
    tooltip: ' se produciría una «explosión de inteligencia», y la inteligencia humana quedaría muy rezagada',
   },

  'h38': {
    archivo: 'interactivos/Habitación China.html',
    label:   '▶ Es una de las refutaciones más conocidas y ampliamente aceptadas a las afirmaciones \nsobre la inteligencia artificial (IA), es decir, a las afirmaciones de que las computadoras piensan o al menos pueden (o algún día podrían) pensar.',
    tooltip: ' Searle propuso este experimento mental: imagina a alguien en una habitación con reglas para manipular símbolos chinos. Desde fuera,\n las respuestas parecen perfectas en chino, pero la persona no entiende nada.',
   },

  'h39': {
    archivo: 'interactivos/Caja de IA.html',
    label:   '▶ caja negra que evalúe los currículos de los candidatos a un puesto de trabajo.\n Los usuarios pueden ver las entradas, los currículos que introducen en el modelo de IA.\n Y los usuarios pueden ver los resultados, las evaluaciones que el modelo devuelve para esos currículos.\n Pero los usuarios no saben exactamente cómo llega el modelo a sus conclusiones:\n los factores que tiene en cuenta, cómo sopesa esos factores',
    tooltip: ' Muchos de los modelos de machine learning más avanzados\n disponibles en la actualidad, incluidos los modelos de lenguaje de gran tamaño \ncomo ChatGPT de OpenAI y Llama de Meta, son IA de caja negra',
   },


'h40': {
    archivo: 'interactivos/Cirugía Autónoma.html',
    label:   '▶ Palabras clave: Robótica, Procedimientos quirúrgicos robóticos, Telecirugía,\n Dispositivo exoesqueleto, Realidad virtual, Historia de la medicina, Tecnología',
    tooltip: ' El término «robot» fue acuñado por Joseph Čapek en 1921, en su obra de teatro «Robots Universales de Rossom»,\n y originalmente provenía de la palabra checa «robota», que significa «trabajo».',
   },

'h41': {
    archivo: 'interactivos/ROBOTS HUMANOIDES CHINOS .html',
    label:   '▶  los robots humanoides fueron los protagonistas de la Gala del Festival de Primavera de China',
    tooltip: ' las preocupaciones sobre la privacidad, la recopilación de datos y las consecuencias para el empleo',
   },
   


};

/**
 * Retorna el interactivo de un hito o null si no tiene.
 * @param {string} hitoId
 * @returns {{ archivo:string, label:string, tooltip:string }|null}
 */
function getInteractivo(hitoId) {
  return INTERACTIVOS[hitoId] || null;
}
