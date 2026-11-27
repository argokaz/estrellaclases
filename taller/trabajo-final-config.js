/* Taller del trabajo final — misiones y vista previa por grado curricular.
   Tipos de campo: linea · texto · enlace · chips · color · filas (lista JSON).
   `ej` es el ejemplo que la vista previa muestra en gris mientras el alumno no
   escribe lo suyo. Los datos de cada alumno viven en Supabase
   (trabajo_final_aportes) vía /.netlify/functions/trabajo-final. */
(function () {
  const C = {};

  /* ───────────────────────── 6.° Primaria · Invitación de cumpleaños ───────────────────────── */
  C.prim6 = {
    label: '6.° Primaria', acc: '#22c55e', acc2: '#facc15',
    titulo: 'Mi invitación',
    lema: 'Cumpleaños, paseo, pijamada o fin de año: ¡arma tu invitación y mírala cobrar vida!',
    previa: 'invitacion',
    misiones: [
      { id: 'fiesta', em: '🎈', t: '¡Misión fiesta!', s: 'S26',
        d: 'Elige qué celebras, el tema y un título que dé ganas de ir.',
        profe: 'Todo es inventado: el nombre, la fecha y el lugar. ¡Nada real!',
        campos: [
          { id: 'evento', t: 'chips', q: '¿Qué vas a celebrar?', opciones: [['cumple', '🎂 Cumpleaños'], ['findeano', '🎓 Fin de año'], ['navidad', '🎄 Navidad'], ['pijamada', '🌙 Pijamada'], ['paseo', '🧺 Paseo'], ['otro', '🎉 Otra fiesta']], ej: 'cumple' },
          { id: 'tema', t: 'chips', q: 'El tema de la fiesta', opciones: [['dino', '🦖 Dinosaurios'], ['espacio', '🚀 Espacio'], ['mar', '🧜 Fondo del mar'], ['futbol', '⚽ Fútbol'], ['gamer', '🎮 Videojuegos'], ['magia', '🦄 Magia'], ['piratas', '🏴‍☠️ Piratas'], ['arte', '🎨 Arte']], ej: 'espacio' },
          { id: 'cumple', t: 'linea', q: '¿Quién invita? (inventa un nombre)', ph: 'Ej.: Leo', max: 24, ej: 'Leo' },
          { id: 'titulo', t: 'linea', q: 'Un título con gancho', ph: 'Ej.: ¡Despega a mi fiesta espacial!', max: 40, min: 6, ej: '¡Despega a mi fiesta espacial!' },
        ] },
      { id: 'datos', em: '📋', t: 'Los 4 datos', s: 'S26',
        d: 'Qué, cuándo, dónde y cómo avisar que vas. Sin estos datos, ¡nadie llega!',
        profe: 'Inventa una dirección divertida. Nunca pongas un teléfono ni una dirección de verdad.',
        campos: [
          { id: 'que', t: 'linea', q: '🎉 ¿Qué celebramos?', ph: 'Ej.: Los 12 años de Leo', max: 50, ej: 'Los 12 años de Leo' },
          { id: 'cuando', t: 'linea', q: '📅 ¿Cuándo?', ph: 'Ej.: Sábado 5 de abril, 4 p. m.', max: 40, ej: 'Sábado 5 de abril, 4 p. m.' },
          { id: 'donde', t: 'linea', q: '📍 ¿Dónde? (inventado)', ph: 'Ej.: Calle de las Galletas 123', max: 50, ej: 'Base lunar, Calle de las Galletas 123' },
          { id: 'confirmar', t: 'linea', q: '✅ ¿Cómo avisar que vas?', ph: 'Ej.: Dile a Leo en el recreo', max: 50, ej: 'Dile a Leo en el recreo' },
        ] },
      { id: 'frases', em: '✍️', t: 'Mis 4 frases', s: 'S27',
        d: 'Frases cortas, con tus palabras. Una sola idea en cada una.',
        profe: 'Léelas en voz alta. Si te quedas sin aire, la frase es muy larga.',
        campos: [
          { id: 'f1', t: 'linea', q: 'Frase 1', ph: 'Ej.: ¡Leo cumple 12 años!', max: 70, ej: '¡Leo cumple 12 años!' },
          { id: 'f2', t: 'linea', q: 'Frase 2', ph: 'Ej.: Habrá juegos y pastel de chocolate.', max: 70, ej: 'Habrá juegos y pastel de chocolate.' },
          { id: 'f3', t: 'linea', q: 'Frase 3', ph: 'Ej.: Ven con tu disfraz de astronauta.', max: 70, ej: 'Ven con tu disfraz de astronauta.' },
          { id: 'f4', t: 'linea', q: 'Frase 4', ph: 'Ej.: ¡Te espero!', max: 70, ej: '¡Te espero!' },
        ] },
      { id: 'diseno', em: '🎨', t: '¡A diseñar!', s: 'S28',
        d: 'Colores, letra y adornos. Mira cómo cambia tu invitación al instante.',
        profe: 'El título va arriba y bien grande. Los colores deben contrastar: que se lea sin acercarse.',
        campos: [
          { id: 'fondo', t: 'color', q: 'Color de fondo', colores: ['#1e1b4b', '#0c4a6e', '#14532d', '#7c2d12', '#831843', '#fef3c7', '#e0f2fe', '#fce7f3'], ej: '#1e1b4b' },
          { id: 'colortitulo', t: 'color', q: 'Color del título', colores: ['#facc15', '#ffffff', '#f472b6', '#22d3ee', '#4ade80', '#fb923c', '#1e1b4b', '#be123c'], ej: '#facc15' },
          { id: 'letra', t: 'chips', q: 'Tipo de letra', opciones: [['divertida', 'Divertida'], ['elegante', 'Elegante'], ['gamer', 'Videojuego']], ej: 'divertida' },
          { id: 'adorno', t: 'chips', q: 'Adornos que se mueven', opciones: [['globos', '🎈 Globos'], ['confeti', '🎊 Confeti'], ['estrellas', '⭐ Estrellas']], ej: 'estrellas' },
        ] },
      { id: 'revision', em: '🔍', t: 'Revisión y Canva', s: 'S29',
        d: 'Muestra tu invitación a un compañero y pega el enlace de tu Canva.',
        profe: 'Pregúntale a tu compañero: ¿cuándo y dónde es la fiesta? Si duda, cambia algo.',
        campos: [
          { id: 'entendio', t: 'linea', q: '¿Qué entendió tu compañero?', ph: 'Ej.: Que la fiesta es el sábado en la base lunar', max: 90, min: 8, ej: '' },
          { id: 'cambie', t: 'linea', q: '¿Qué cambiaste después?', ph: 'Ej.: Puse la fecha más grande', max: 90, min: 8, ej: '' },
          { id: 'canva', t: 'enlace', q: 'Enlace de tu invitación en Canva', ph: 'https://www.canva.com/design/…', ej: '' },
        ] },
      { id: 'compromiso', em: '🛡️', t: 'Mi compromiso digital', s: 'S30',
        d: 'Tres reglas para cuidarte en internet. Las dirás frente al salón.',
        profe: 'Reglas que de verdad vas a cumplir. Empieza con "Yo…".',
        campos: [
          { id: 'r1', t: 'linea', q: 'Regla 1', ph: 'Ej.: Yo no comparto mi dirección real', max: 80, min: 8, ej: '' },
          { id: 'r2', t: 'linea', q: 'Regla 2', ph: 'Ej.: Yo pido permiso antes de subir una foto', max: 80, min: 8, ej: '' },
          { id: 'r3', t: 'linea', q: 'Regla 3', ph: 'Ej.: Yo aviso a un adulto si algo me incomoda', max: 80, min: 8, ej: '' },
        ] },
    ],
  };

  /* ───────────────────────── 2.° Secundaria · Infografía ───────────────────────── */
  C.sec2 = {
    label: '2.° Secundaria', acc: '#60a5fa', acc2: '#a78bfa',
    titulo: 'Mi infografía',
    lema: 'Datos que se entienden de un vistazo: arma tu infografía y mírala crecer.',
    previa: 'infografia',
    misiones: [
      { id: 'tema', em: '🧭', t: 'Mi tema', s: 'S23',
        d: 'De qué trata tu infografía, qué pregunta responde y para quién es.',
        profe: 'La pregunta tiene un lugar o grupo concreto: no "el reciclaje", sino "¿por qué en 2.° no se recicla en el recreo?".',
        campos: [
          { id: 'titulo', t: 'linea', q: 'Título de tu infografía', ph: 'Ej.: El recreo que tira todo', max: 50, ej: 'El recreo que tira todo' },
          { id: 'pregunta', t: 'linea', q: 'La pregunta que responde', ph: 'Ej.: ¿Por qué no reciclamos en el recreo?', max: 120, min: 10, ej: '¿Por qué en el recreo casi nadie usa los tachos de reciclaje?' },
          { id: 'publico', t: 'linea', q: '¿Para quién es?', ph: 'Ej.: Alumnos de 1.° y 2.° de secundaria', max: 80, ej: 'Alumnos de 1.° y 2.° de secundaria' },
          { id: 'enlace', t: 'enlace', q: 'Enlace a tu infografía (Canva, Slides…)', ph: 'https://…', ej: '' },
        ] },
      { id: 'datos', em: '🔢', t: 'Mis datos', s: 'S24',
        d: 'Los números que cuentan tu historia, cada uno con su fuente.',
        profe: 'Un número solo no dice nada: escribe qué significa y de dónde salió.',
        campos: [
          { id: 'datos', t: 'filas', q: 'Datos', n: 4, min: 3, cols: [
            { k: 'cifra', ph: 'Cifra (ej.: 7 de 10)' }, { k: 'que', ph: 'Qué significa', w: 3 }, { k: 'fuente', ph: 'Fuente', w: 2 }],
            ej: [
              { cifra: '7 de 10', que: 'no saben qué va en cada tacho', fuente: 'Encuesta a 2.° (30 alumnos)' },
              { cifra: '45 m', que: 'hay entre el quiosco y el tacho más cercano', fuente: 'Medido en el patio' },
              { cifra: '3 kg', que: 'de plástico al día terminan en la basura común', fuente: 'Auxiliar de limpieza' }] },
        ] },
      { id: 'bloques', em: '🧱', t: 'Mis bloques', s: 'S25',
        d: 'Las partes de tu infografía, en el orden en que se leen.',
        profe: 'Cada bloque, una sola idea. Si alguien lo tapa con la mano y no se pierde nada, sobra.',
        campos: [
          { id: 'bloques', t: 'filas', q: 'Bloques', n: 4, min: 3, cols: [
            { k: 'icono', ph: '🗑️', w: 0.6 }, { k: 'titulo', ph: 'Título del bloque', w: 2 }, { k: 'texto', ph: 'Texto corto (máx. 15 palabras)', w: 3 }],
            ej: [
              { icono: '🤔', titulo: 'El problema', texto: 'Los tachos están lejos y nadie sabe los colores.' },
              { icono: '🎨', titulo: 'Los colores', texto: 'Amarillo plástico, azul papel, verde vidrio.' },
              { icono: '✅', titulo: 'Qué puedes hacer', texto: 'Guarda la botella hasta el tacho correcto.' }] },
          { id: 'llamado', t: 'linea', q: 'Frase final (lo que quieres que haga el lector)', ph: 'Ej.: Tu botella también tiene un tacho.', max: 80, min: 8, ej: 'Tu botella también tiene un tacho.' },
        ] },
      { id: 'diseno', em: '🎨', t: 'Diseño', s: 'S25',
        d: 'Colores y estilo. Mira cómo cambia tu infografía al instante.',
        profe: 'Lo más importante, lo más grande. Máximo 3 colores y que contrasten.',
        campos: [
          { id: 'paleta', t: 'chips', q: 'Paleta de colores', opciones: [['eco', '🌿 Verde y crema'], ['oceano', '🌊 Azul y celeste'], ['energia', '🔥 Naranja y morado'], ['noche', '🌙 Oscuro y neón']], ej: 'eco' },
          { id: 'estilo', t: 'chips', q: 'Estilo', opciones: [['moderno', 'Moderno'], ['divertido', 'Divertido'], ['serio', 'Serio']], ej: 'moderno' },
        ] },
      { id: 'prueba', em: '🧑‍🤝‍🧑', t: 'Prueba y mejora', s: 'S26–S27',
        d: 'Dos personas la miraron 10 segundos. ¿Qué entendieron? ¿Qué arreglaste?',
        profe: 'Anota lo que entendieron de verdad, no lo que querías que entendieran.',
        campos: [
          { id: 'usuarios', t: 'filas', q: 'Las 2 personas', n: 2, min: 2, cols: [
            { k: 'quien', ph: 'Quién' }, { k: 'entendio', ph: 'Qué entendió en 10 segundos', w: 3 },
            { k: 'logro', t: 'select', opciones: ['Entendió la idea', 'A medias', 'No la entendió'] }], ej: [] },
          { id: 'arreglos', t: 'texto', q: 'Lo que arreglaste después', ph: 'Arreglo → cómo comprobaste que funcionó', max: 500, min: 15, ej: '' },
        ] },
      { id: 'portafolio', em: '🎓', t: 'Mi portafolio', s: 'S30',
        d: 'Tres reglas personales de tecnología y lo que te llevas del año.',
        profe: 'Reglas concretas que puedas cumplir, no frases bonitas.',
        campos: [
          { id: 'r1', t: 'linea', q: 'Regla 1', ph: 'Ej.: Pruebo con otra persona antes de dar algo por terminado', max: 100, min: 8, ej: '' },
          { id: 'r2', t: 'linea', q: 'Regla 2', ph: '', max: 100, min: 8, ej: '' },
          { id: 'r3', t: 'linea', q: 'Regla 3', ph: '', max: 100, min: 8, ej: '' },
          { id: 'mellevo', t: 'texto', q: 'Lo que me llevo de este año', ph: 'Una o dos frases', max: 300, min: 15, ej: '' },
        ] },
    ],
  };

  /* ───────────────────────── 3.° Secundaria · Video + infografía ───────────────────────── */
  C.sec3 = {
    label: '3.° Secundaria', acc: '#fb923c', acc2: '#f43f5e',
    titulo: 'Mi video y su infografía',
    lema: 'Del guion al estreno: arma tu escaleta, tu infografía y mírala en pantalla.',
    previa: 'cine',
    misiones: [
      { id: 'video', em: '🎯', t: 'Mi video', s: 'S22–S23',
        d: 'Título, mensaje único y a quién le habla tu video.',
        profe: 'El mensaje único cabe en una frase. Si necesitas dos, todavía no lo tienes claro.',
        campos: [
          { id: 'titulo', t: 'linea', q: 'Título del video', ph: 'Ej.: El agua que no ves', max: 50, ej: 'El agua que no ves' },
          { id: 'mensaje', t: 'linea', q: 'Tu mensaje único', ph: 'Ej.: Una ducha de 10 minutos gasta 200 litros.', max: 140, min: 10, ej: 'Una ducha de 10 minutos gasta más agua de la que tomas en 3 meses.' },
          { id: 'publico', t: 'linea', q: '¿Para quién es?', ph: 'Ej.: Alumnos de primaria', max: 80, ej: 'Alumnos de 5.° y 6.° de primaria' },
          { id: 'enlace', t: 'enlace', q: 'Enlace al video final', ph: 'https://drive.google.com/…', ej: '' },
        ] },
      { id: 'escaleta', em: '🎬', t: 'Mi escaleta', s: 'S23',
        d: 'Escena por escena: cuánto dura, qué se ve y qué se dice. Debe sumar unos 60 segundos.',
        profe: 'Si una escena dura 5 s, lo que se dice debe caber en 5 s leído en voz alta.',
        campos: [
          { id: 'escenas', t: 'filas', q: 'Escenas', n: 6, min: 4, cols: [
            { k: 'seg', ph: 'Seg.', t: 'num', w: 0.6 }, { k: 've', ph: 'Qué se ve', w: 2 }, { k: 'dice', ph: 'Qué se dice', w: 3 }],
            ej: [
              { seg: '8', ve: 'Caño abierto en primer plano', dice: '¿Cuánta agua crees que se va mientras te duchas?' },
              { seg: '12', ve: 'Botellas de 2 litros llenando la pantalla', dice: 'En 10 minutos se van unas 100 botellas como estas.' },
              { seg: '12', ve: 'Gráfico: ducha vs. agua que tomas', dice: 'Es más de lo que tomas en tres meses.' },
              { seg: '14', ve: 'Alumno cerrando el caño al jabonarse', dice: 'Cierra el caño mientras te jabonas: ahorras la mitad.' },
              { seg: '8', ve: 'Reloj de arena de 5 minutos', dice: 'Ponte un reto: cinco minutos.' },
              { seg: '6', ve: 'Título final y créditos', dice: 'El agua que no ves también se acaba.' }] },
        ] },
      { id: 'infografia', em: '🖼️', t: 'La infografía del video', s: 'S27–S28',
        d: 'Lo esencial de tu video en una imagen: tres datos y una frase.',
        profe: 'La infografía no repite el video: resume lo que el espectador debe recordar mañana.',
        campos: [
          { id: 'datos', t: 'filas', q: 'Tres datos clave', n: 3, min: 3, cols: [
            { k: 'cifra', ph: 'Cifra (ej.: 200 L)' }, { k: 'texto', ph: 'Qué significa', w: 3 }],
            ej: [{ cifra: '200 L', texto: 'gasta una ducha de 10 minutos' }, { cifra: '50 %', texto: 'ahorras si cierras el caño al jabonarte' }, { cifra: '5 min', texto: 'es el reto: ducha corta' }] },
          { id: 'frase', t: 'linea', q: 'La frase que cierra', ph: 'Ej.: El agua que no ves también se acaba.', max: 80, min: 8, ej: 'El agua que no ves también se acaba.' },
          { id: 'enlaceinfo', t: 'enlace', q: 'Enlace a tu infografía', ph: 'https://www.canva.com/…', ej: '' },
        ] },
      { id: 'testeo', em: '👀', t: 'Testeo con compañeros', s: 'S26',
        d: 'Tres compañeros vieron tu corte. Anota lo que dijeron, tal cual.',
        profe: 'Las tres preguntas fijas: ¿qué aprendiste?, ¿dónde te perdiste?, ¿qué cambiarías?',
        campos: [
          { id: 'respuestas', t: 'filas', q: 'Lo que dijeron', n: 3, min: 3, cols: [
            { k: 'quien', ph: 'Quién' }, { k: 'dijo', ph: 'Lo que dijo, tal cual', w: 3 }], ej: [] },
          { id: 'noentendio', t: 'linea', q: 'La parte que no se entendió', ph: 'Ej.: El gráfico pasa muy rápido', max: 140, min: 8, ej: '' },
        ] },
      { id: 'final', em: '✂️', t: 'Versión final', s: 'S27',
        d: 'Cada arreglo con el hallazgo del testeo que lo justifica.',
        profe: 'Mira el video entero antes de exportar. Siempre aparece algo.',
        campos: [
          { id: 'arreglos', t: 'filas', q: 'Arreglos', n: 3, min: 2, cols: [
            { k: 'hallazgo', ph: 'Lo que dijo el testeo', w: 2 }, { k: 'arreglo', ph: 'Lo que cambiaste', w: 2 }], ej: [] },
          { id: 'duracion', t: 'linea', q: 'Duración final (segundos)', ph: 'Ej.: 62', max: 6, min: 1, ej: '' },
        ] },
      { id: 'bitacora', em: '📓', t: 'Pitch y bitácora', s: 'S28–S30',
        d: 'Tus decisiones técnicas, lo que aprendiste y tus reglas de producción.',
        profe: 'Habla como productor: plano, luz, audio, ritmo. Un error real que corregiste vale más que diez aciertos.',
        campos: [
          { id: 'decisiones', t: 'filas', q: 'Decisiones técnicas', n: 3, min: 3, cols: [
            { k: 'decision', ph: 'Ej.: Plano detalle del caño', w: 2 }, { k: 'razon', ph: 'Por qué', w: 2 }], ej: [] },
          { id: 'aprendi', t: 'texto', q: 'Lo que aprendí en el proceso', ph: 'Guion, grabación, corte, testeo, iteración…', max: 600, min: 20, ej: '' },
          { id: 'r1', t: 'linea', q: 'Regla de producción 1', ph: 'Ej.: Grabo siempre con la luz de frente', max: 100, min: 8, ej: '' },
          { id: 'r2', t: 'linea', q: 'Regla 2', ph: '', max: 100, min: 8, ej: '' },
          { id: 'r3', t: 'linea', q: 'Regla 3', ph: '', max: 100, min: 8, ej: '' },
        ] },
    ],
  };

  /* ───────────────────────── 4.° Secundaria · Ensayo ───────────────────────── */
  C.sec4 = {
    label: '4.° Secundaria', acc: '#c084fc', acc2: '#22d3ee',
    titulo: 'Mi ensayo',
    lema: 'Una tesis, tres argumentos con evidencia y una conclusión que se sostiene.',
    previa: 'ensayo',
    misiones: [
      { id: 'tesis', em: '💡', t: 'Mi tesis', s: 'S22–S24',
        d: 'El tema, la pregunta y la postura que vas a defender.',
        profe: 'Una tesis se puede discutir. "El sueño es importante" no es tesis; "el colegio debería empezar a las 8:30" sí.',
        campos: [
          { id: 'titulo', t: 'linea', q: 'Título del ensayo', ph: 'Ej.: Dormir no es perder el tiempo', max: 80, ej: 'Dormir no es perder el tiempo' },
          { id: 'pregunta', t: 'linea', q: 'La pregunta que responde', ph: 'Ej.: ¿Debería el colegio empezar más tarde?', max: 160, min: 10, ej: '¿Debería el colegio empezar más tarde para los alumnos de secundaria?' },
          { id: 'tesis', t: 'texto', q: 'Tu tesis (una o dos oraciones)', ph: 'La postura que vas a defender', max: 300, min: 20, ej: 'Retrasar el inicio de clases a las 8:30 mejoraría el rendimiento de secundaria, porque a esta edad el cuerpo se duerme y despierta más tarde.' },
          { id: 'enlace', t: 'enlace', q: 'Enlace a tu ensayo (Docs)', ph: 'https://docs.google.com/document/…', ej: '' },
        ] },
      { id: 'fuentes', em: '📚', t: 'Mis fuentes', s: 'S23',
        d: 'Autor, año y título de cada fuente. Al menos dos primarias.',
        profe: 'Primaria = el estudio o documento original, no quien lo comenta. Anota el año: sin año no hay cita.',
        campos: [
          { id: 'fuentes', t: 'filas', q: 'Fuentes', n: 5, min: 4, cols: [
            { k: 'autor', ph: 'Autor o institución', w: 2 }, { k: 'anio', ph: 'Año', w: 0.7 }, { k: 'titulo', ph: 'Título', w: 3 },
            { k: 'tipo', t: 'select', opciones: ['Primaria', 'Secundaria'] }, { k: 'enlace', ph: 'https://…', t: 'enlace', w: 2 }],
            ej: [
              { autor: 'Academia Americana de Pediatría', anio: '2014', titulo: 'School start times for adolescents', tipo: 'Primaria', enlace: 'https://publications.aap.org' },
              { autor: 'Encuesta propia a 4.° (32 alumnos)', anio: '2026', titulo: 'Horas de sueño en días de clase', tipo: 'Primaria', enlace: 'https://forms.gle' },
              { autor: 'Walker, M.', anio: '2017', titulo: 'Por qué dormimos', tipo: 'Secundaria', enlace: 'https://…' }] },
        ] },
      { id: 'argumentos', em: '🧱', t: 'Mis argumentos', s: 'S24',
        d: 'Tres razones que sostienen tu tesis, cada una con su evidencia y su cita.',
        profe: 'Argumento + evidencia + cita (autor, año). Si no tiene evidencia, es una opinión.',
        campos: [
          { id: 'argumentos', t: 'filas', q: 'Argumentos', n: 3, min: 3, cols: [
            { k: 'idea', ph: 'El argumento', w: 3 }, { k: 'evidencia', ph: 'La evidencia (dato o cita)', w: 3 }, { k: 'cita', ph: '(Autor, año)', w: 1.5 }],
            ej: [
              { idea: 'En la adolescencia el reloj biológico se retrasa.', evidencia: 'La melatonina se libera hasta dos horas más tarde que en la niñez.', cita: '(AAP, 2014)' },
              { idea: 'En el colegio dormimos menos de lo recomendado.', evidencia: 'El 62 % de 4.° duerme menos de 7 horas en días de clase.', cita: '(Encuesta propia, 2026)' },
              { idea: 'Dormir poco afecta la memoria.', evidencia: 'El sueño consolida lo aprendido durante el día.', cita: '(Walker, 2017)' }] },
        ] },
      { id: 'cierre', em: '⚔️', t: 'Contraargumento y conclusión', s: 'S24–S27',
        d: 'La mejor objeción a tu tesis, tu respuesta y la conclusión.',
        profe: 'Un ensayo fuerte se adelanta a la crítica. La conclusión responde la pregunta, no repite la introducción.',
        campos: [
          { id: 'contra', t: 'texto', q: 'El contraargumento más fuerte', ph: 'Lo que diría alguien en contra', max: 400, min: 20, ej: 'Empezar más tarde haría que las clases terminen más tarde y choquen con otras actividades.' },
          { id: 'respuesta', t: 'texto', q: 'Tu respuesta', ph: 'Por qué tu tesis se sostiene igual', max: 400, min: 20, ej: 'Solo serían 45 minutos, y los colegios que lo hicieron reportan más asistencia a primera hora.' },
          { id: 'conclusion', t: 'texto', q: 'Tu conclusión', ph: 'Responde la pregunta', max: 600, min: 25, ej: 'Empezar a las 8:30 no es un capricho: es ajustar el horario a cómo funciona el cuerpo adolescente.' },
        ] },
      { id: 'revision', em: '🔍', t: 'Revisión por pares', s: 'S26–S27',
        d: 'Lo que te dijeron, lo que aplicaste y lo que no (con razón).',
        profe: 'No aplicar un comentario está bien si lo justificas con evidencia.',
        campos: [
          { id: 'aplicados', t: 'texto', q: 'Comentarios que apliqué', ph: 'Comentario → cambio', max: 600, min: 20, ej: '' },
          { id: 'noaplicados', t: 'texto', q: 'Comentarios que no apliqué y por qué', ph: '', max: 500, min: 15, ej: '' },
        ] },
      { id: 'compromiso', em: '⚖️', t: 'Ética y compromiso', s: 'S29–S30',
        d: 'Honestidad académica y tus tres reglas.',
        profe: 'Si usaste IA, di para qué. Toda idea ajena lleva su cita.',
        campos: [
          { id: 'honestidad', t: 'texto', q: '¿Tu ensayo es honesto? (citas, IA, datos con permiso)', ph: '', max: 400, min: 20, ej: '' },
          { id: 'r1', t: 'linea', q: 'Regla académica 1', ph: 'Ej.: Ninguna afirmación sin su fuente', max: 100, min: 8, ej: '' },
          { id: 'r2', t: 'linea', q: 'Regla 2', ph: '', max: 100, min: 8, ej: '' },
          { id: 'r3', t: 'linea', q: 'Regla 3', ph: '', max: 100, min: 8, ej: '' },
        ] },
    ],
  };

  window.TF_CONFIG = C;
  window.TF_CURRICULO = { prim6: 'prim6', sec2a: 'sec2', sec2b: 'sec2', sec3: 'sec3', sec4: 'sec4' };
  window.TF_AULAS = [['prim6', '🟢 6.° Primaria'], ['sec2a', '🔵 2.° Secundaria A'], ['sec2b', '🔵 2.° Secundaria B'], ['sec3', '🟠 3.° Secundaria'], ['sec4', '🟣 4.° Secundaria']];
})();
