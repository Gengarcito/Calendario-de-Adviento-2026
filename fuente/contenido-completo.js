/* ============================================================
   DICIEMBRE CONTIGO — CONTENIDO
   ------------------------------------------------------------
   Aquí se reemplazan TODOS los textos, fotos, canciones y audios.
   Los textos entre [corchetes] son espacios pendientes de completar
   con contenido real. No se han inventado recuerdos ni detalles
   personales.

   Las rutas de imágenes/audios apuntan a la carpeta assets/.
   Si el archivo aún no existe, se muestra un marco elegante
   indicando que la imagen o el audio está pendiente.
   ============================================================ */

window.DICIEMBRE_CONTIGO = {
  configuracion: {
    fondos: {
      portada: [
        "assets/video/portada-1.mp4",
        "assets/video/portada-2.mp4",
        "assets/video/portada-3.mp4",
      ],
      calendario: [
        "assets/video/calendario-1.mp4",
        "assets/video/calendario-2.mp4",
        "assets/video/calendario-3.mp4",
      ],
    },
    /* Solo para probar las 24 puertas sin esperar a diciembre.
       IMPORTANTE: dejar en false antes de publicar. */
    modoDemo: false,

    /* Ruta de la canción ambiental (déjala vacía si aún no la eliges). */
    musicaAmbiental: "assets/audio/musica-ambiental.mp3",
    volumenInicial: 0.5,

    clic: {
      emojis: ["💖", "✨", "🎄", "🐧", "❄️", "🎁"],
      imagenes: [
        "assets/fotos/clic-01.png",
        "assets/fotos/clic-02.png",
        "assets/fotos/clic-03.png",
        "assets/fotos/clic-04.png",
        "assets/fotos/clic-05.png",
      ],
      probabilidadImagen: 0.25, // 0 = solo emojis, 1 = solo imágenes, 0.25 = 1 de cada 4 clics
    },

    dedicatoria: "Para el amor de mi vida, mi gran amor.",

    /* La fecha y hora se completan cuando la reserva esté confirmada. */
    reserva: {
      fecha: "[Fecha de la reserva]",
      hora: "[Hora de la reserva]",
      lugar: "Sheraton Lima",
      nota: "[Dedicatoria personal para la invitación]",
    },
  },

  dias: [
    {
      dia: 1,
      titulo: "Bienvenida a diciembre",
      subtitulo: "El comienzo de algo muy bonito",
      forma: "sobre",
      tipo: "carta",
      datos: {
        parrafos: [
          "Hola, mi amorcito. Quería hacer algo bonito para ti este diciembre, así que se me ocurrió preparar este pequeño calendario. Espero que te guste mucho, porque lo hice pensando en ti.",
          "Durante estos 24 días encontrarás una sorpresita diferente. Algunas serán palabras que quiero decirte, otras serán fotos, canciones, audios y pequeños detalles que fui preparando con mucho cariño.",
          "Quiero que disfrutes cada cosita a tu tiempo, sin apuros, simplemente ve descubriendo una sorpresa cada día. Espero poder sacarte una sonrisita con cada una de ellas. 🐧❤️",
        ],
        firma: "Papita",
        archivo: "assets/video/dia-01.mp4",
      },
    },
    {
      dia: 2,
      titulo: "Algo que quiero recordarte",
      subtitulo: "Porque nunca me cansare de decirtelo y repetirtelo",
      forma: "adorno",
      tipo: "mensaje",
      datos: {
        parrafos: [
          "Quiero recordarte que eres una personita muy especial, aunque a veces quizás tú misma no te des cuenta. Me gusta mucho tu forma de ser, tus ocurrencias, tus pequeñas locuras y esos detalles tuyos que te hacen ser tú. Quizás no siempre te lo digo, pero hay muchas cositas de ti que me gustan y que valoro muchísimo. Tu sonrisa, tu manera de expresarte y hasta esas pequeñas cosas que haces sin darte cuenta. Nunca olvides lo mucho que vales, lo capaz que eres y todo lo bonito que hay en ti. No necesitas ser perfecta ni tener siempre un buen día para seguir siendo alguien increíble. Y si algún día se te olvida todo eso, espero que puedas volver a leer esto y recordarlo.",
        ],
        firma: "Papita",
        archivo: "assets/video/dia-02.mp4",
      },
    },
    {
      dia: 3,
      titulo: "Un gran recuerdo",
      subtitulo: "10/03/2024",
      forma: "paquete",
      tipo: "foto",
      datos: {
        imagen: "assets/fotos/dia-03-primer-dia.jpg",
        pie: "Donde comenzo todo.",
        dedicatoria:
          "Recuerdo ese día en tu camita, porque fue donde comenzó todo. Nuestro primer beso, ese momento en el que sentí tantas cosas en un instante y en el que, sin darme cuenta, empezó algo muy bonito. Es un momento que se quedó guardado en mi memoria. Me gustó mucho poder compartir ese ratito contigo, conversar, saber un poquito más de ti, estar a tu lado y terminar abrazándonos. No sé si tú lo recuerdes de la misma manera, pero para mí fue muy bonito y especial. A veces son esos pequeños momentos los que terminan teniendo un significado enorme. Y este es uno de esos recuerdos que quería guardar aquí, porque siempre va a formar parte de nuestra historia.",
      },
    },
    {
      dia: 4,
      titulo: "Una canción para ti",
      subtitulo: "La elegí pensando en tus ojos",
      forma: "caja",
      tipo: "cancion",
      datos: {
        canciones: [
          {
            titulo: "Lo que siento",
            artista: "Cuco",
            portada: "assets/fotos/portada-cancion-04.jpg",
            archivo: "assets/audio/cancion-dia-04-01.mp3",
            porque:
              "Te dedicaría esta canción porque representa una pequeña parte de todo lo que siento por ti. Porque te amo muchísimo, más de lo que a veces puedo expresar con palabras. Me encanta todo de ti, tu forma de ser, tus ojitos, tu sonrisa y hasta esos pequeños detalles que quizá tú no notas, pero que para mí te hacen tan especial. No sé cómo explicarte todo lo que provocas en mí, pero si tuviera que elegir una canción para acercarme un poquito a lo que siento por ti, sería esta. Porque eres tú, mi niña, mi Liz y porque te amo demasiado con toda mi alma y todo mi ser....",
          },
          {
            titulo: "[Nombre de la canción 2]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-04-02.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
          {
            titulo: "[Nombre de la canción 3]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-04-03.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
        ],
      },
    },
    {
      dia: 5,
      titulo: "Uno de nuestros momentos divertidos",
      subtitulo: "De los que se quedan guardados",
      forma: "ventana",
      tipo: "anecdota",
      datos: {
        parrafos: [
          "[Cuéntala anécdota graciosa o la broma que ambos recuerdan. Sin inventar nada: escribe tal como pasó.]",
        ],
      },
    },
    {
      dia: 6,
      titulo: "Una carta sin motivo",
      subtitulo: "Solo porque sí",
      forma: "sobre",
      tipo: "carta",
      datos: {
        parrafos: [
          "[Escribe aquí una carta romántica y personal. Puede empezar con: 'Hoy no hay una razón especial para escribirte, aparte de que te pensé...' ]",
          "[Agrega los párrafos que quieras. La carta se muestra con una animación de escritura.]",
        ],
        firma: "Papita",
      },
    },
    {
      dia: 7,
      titulo: "Cien formas de decir te amo",
      subtitulo: "Toca cada una y escúchala",
      forma: "paquete",
      tipo: "teamo",
      datos: {
        parrafos: [
          "[Una nota corta antes del panel: por qué grabaste estos audios y qué quieres que sienta al escucharlos.]",
        ],
        /* Los audios van en assets/audio/teamo/ con estos nombres:
           teamo-001.mp3, teamo-002.mp3 ... teamo-100.mp3 */
        carpeta: "assets/audio/teamo/",
        prefijo: "teamo-",
        extension: ".mp3",
        cantidad: 100,
        /* Opcional: texto que se ve en cada casilla, en orden.
           Si lo dejas vacío, todas dicen "Te amo".
           Ejemplo: frases: ["Te amo", "Te quiero", "Eres mi todo", ...] */
        frases: [],
      },
    },
    {
      dia: 8,
      titulo: "Algo que admiro de ti",
      subtitulo: "Todo lo que veo cuando te miro",
      forma: "adorno",
      tipo: "cualidades",
      datos: {
        items: [
          "Tu ternura - Admiro ese lado dulce que tienes, esos pequeños gestos y detalles que salen de ti naturalmente y que pueden hacer que un momento sencillo se vuelva especial.",
          "Tu espontaneidad - Admiro tus ocurrencias, tus comentarios inesperados y esas cosas que haces sin planearlas.",
          "Tus ojos - Admiro tus ojos porque tienen algo que siempre consigue llamar mi atención. Me gusta mirarlos, perderme un ratito en ellos y encontrar en cada mirada una razón más para quedarme contemplándote. Son de esas cosas tuyas que difícilmente podría dejar de admirar. ",
          "Tu nobleza - Admiro que tengas un corazón bonito y que, detrás de tu carácter, exista ese lado sensible y cariñoso que te hace tan especial.",
          "Tu manera de ser - Admiro cada pequeña parte de tu personalidad, desde tu carácter hasta tus ocurrencias más inesperadas. Me gusta que puedas ser dulce, divertida, seria o renegona, porque todas esas facetas por asi decirlo forman parte de ti. No quisiera admirar solamente tus mejores momentos, sino también esas pequeñas cosas que te hacen ser Liz.",
      ],
      },
    },
    {
      dia: 9,
      titulo: "Más música para ti",
      subtitulo: "Canciones que me hacen pensar en ti",
      forma: "caja",
      tipo: "cancion",
      datos: {
        canciones: [
          {
            titulo: "[Nombre de la canción 1]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-07-01.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
          {
            titulo: "[Nombre de la canción 2]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-07-02.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
          {
            titulo: "[Nombre de la canción 3]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-07-03.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
        ],
      },
    },
    {
      dia: 10,
      titulo: "Cosas que me recuerdan a ti",
      subtitulo: "Apareces en todas partes",
      forma: "caja",
      tipo: "detalles",
      datos: {
        items: [
          {
            icono: "♫",
            titulo: "[Canción]",
            texto: "[Por qué te recuerda a ella]",
          },
          {
            icono: "☕",
            titulo: "[Objeto o lugar]",
            texto: "[Por qué te recuerda a ella]",
          },
          {
            icono: "✦",
            titulo: "[Situación]",
            texto: "[Por qué te recuerda a ella]",
          },
          {
            icono: "❧",
            titulo: "[Detalle pequeño]",
            texto: "[Por qué te recuerda a ella]",
          },
        ],
      },
    },
    {
      dia: 11,
      titulo: "Mis pequeñas cosas favoritas de ti",
      subtitulo: "Los detalles que más me gustan",
      forma: "ventana",
      tipo: "tarjetas",
      datos: {
        items: [
          { simbolo: "✦", titulo: "[Detalle 1]", texto: "[Descripción corta]" },
          { simbolo: "❧", titulo: "[Detalle 2]", texto: "[Descripción corta]" },
          { simbolo: "♡", titulo: "[Detalle 3]", texto: "[Descripción corta]" },
          { simbolo: "✧", titulo: "[Detalle 4]", texto: "[Descripción corta]" },
          { simbolo: "☾", titulo: "[Detalle 5]", texto: "[Descripción corta]" },
          { simbolo: "✿", titulo: "[Detalle 6]", texto: "[Descripción corta]" },
        ],
      },
    },
    {
      dia: 12,
      titulo: "Un regalo virtual",
      subtitulo: "Ábrelo con cuidado",
      forma: "caja",
      tipo: "regalo",
      datos: {
        texto:
          "[Describe aquí el regalo digital y escribe la dedicatoria que lo acompaña.]",
        imagen: "assets/fotos/regalo-dia-12.jpg",
      },
    },
    {
      dia: 13,
      titulo: "Otra canción para ti",
      subtitulo: "También me suena a ti",
      forma: "caja",
      tipo: "cancion",
      datos: {
        canciones: [
          {
            titulo: "Enigmática",
            artista: "MALDITO ANTISOCIAL",
            portada: "assets/fotos/portada-cancion-13.jpg",
            archivo: "assets/audio/cancion-dia-13-01.mp3",
            porque: "Elegí esta canción porque de alguna manera, me recuerda a ti. A esa forma tan especial que tienes de llamar mi atención, a lo mucho que me gusta observarte y a todos esos pequeños detalles que te hacen ser tú. Me gusta especialmente porque transmite esa sensación de querer quedarme un ratito más contigo, de disfrutar tu compañía y de no querer que ciertos momentos terminen. Para mí, tienes algo que no sé explicar del todo, algo que simplemente te hace especial.",
          },
          {
            titulo: "[Nombre de la canción 2]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-13-02.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
          {
            titulo: "[Nombre de la canción 3]",
            artista: "[Artista]",
            archivo: "assets/audio/cancion-dia-13-03.mp3",
            porque: "[Explica por qué elegiste esta canción.]",
          },
        ],
      },
    },
    {
      dia: 14,
      titulo: "Si pudiera repetir un momento",
      subtitulo: "Volvería a vivirlo contigo",
      forma: "adorno",
      tipo: "mensaje",
      datos: {
        parrafos: [
          "[Escribe el recuerdo que te gustaría volver a vivir y la razón por la que lo elegirías.]",
        ],
        firma: "[Tu nombre]",
      },
    },
    {
      dia: 15,
      titulo: "Un juego para nosotros",
      subtitulo: "Quince palabras, muchos recuerdos",
      forma: "sobre",
      tipo: "juego",
      datos: {
        archivo: "assets/juegos/crucigrama.html",
        parrafos: [],
      },
    },
    {
      dia: 16,
      titulo: "Hoy quiero sacarte una sonrisa",
      subtitulo: "Es todo lo que pido",
      forma: "ventana",
      tipo: "video",
      datos: {
        titulo: "Un video para ti",
        archivo: "assets/video/char.mp4",
        parrafos: [
          "[Escribe aquí la nota divertida, el chiste, o el detalle gracioso que la hará sonreír.]",
        ],
        imagen: "assets/fotos/dia-16-sonrisa.jpg",
      },
    },
    {
      dia: 17,
      titulo: "Nuestra pequeña galería",
      subtitulo: "Algunas fotos que guardo con cariño",
      forma: "paquete",
      tipo: "galeria",
      datos: {
        imagenes: [
          {
            imagen: "assets/fotos/galeria-01.jpg",
            pie: "[Descripción de la foto 1]",
          },
          {
            imagen: "assets/fotos/galeria-02.jpg",
            pie: "[Descripción de la foto 2]",
          },
          {
            imagen: "assets/fotos/galeria-03.jpg",
            pie: "[Descripción de la foto 3]",
          },
          {
            imagen: "assets/fotos/galeria-04.jpg",
            pie: "[Descripción de la foto 4]",
          },
        ],
      },
    },
    {
      dia: 18,
      titulo: "Cosas que me gustaría vivir contigo",
      subtitulo: "Lo que viene",
      forma: "caja",
      tipo: "planes",
      datos: {
        parrafos: [
          "[Escribe aquí un mensaje sobre el futuro que imaginas con ella.]",
        ],
        items: [
          "[Experiencia 1 que te gustaría compartir]",
          "[Experiencia 2 que te gustaría compartir]",
          "[Experiencia 3 que te gustaría compartir]",
          "[Experiencia 4 que te gustaría compartir]",
        ],
      },
    },
    {
      dia: 19,
      titulo: "Algo que quiero agradecerte",
      subtitulo: "Gracias, simplemente gracias",
      forma: "sobre",
      tipo: "carta",
      datos: {
        parrafos: [
          "[Escribe una carta de agradecimiento por los momentos compartidos y los detalles que más valoras.]",
          "[Puedes mencionar cómo te ha cambiado los días el hecho de conocerla.]",
        ],
        firma: "[Tu nombre]",
      },
    },
    {
      dia: 20,
      titulo: "Pequeñas cosas que quisiera compartir contigo",
      subtitulo: "Lo sencillo también es todo",
      forma: "ventana",
      tipo: "planes",
      datos: {
        parrafos: [
          "[Escribe aquí por qué los planes sencillos son tus favoritos cuando están con ella.]",
        ],
        items: [
          "[Plan sencillo 1: caminar sin rumbo]",
          "[Plan sencillo 2: cocinar juntos]",
          "[Plan sencillo 3: ver películas en casa]",
          "[Plan sencillo 4: despertar sin prisa]",
        ],
      },
    },
    {
      dia: 21,
      titulo: "Un secreto entre nosotros",
      subtitulo: "Solo para ti",
      forma: "sobre",
      tipo: "secreto",
      datos: {
        texto:
          "[Escribe aquí el mensaje secreto: algo que nunca le hayas dicho y quieras guardar entre los dos.]",
        firma: "[Tu nombre]",
      },
    },
    {
      dia: 22,
      titulo: "Tengo algo preparado",
      subtitulo: "Una pista para ti",
      forma: "paquete",
      tipo: "pista",
      datos: {
        imagen: "assets/fotos/dia-22-pista.jpg",
        texto:
          "[Escribe la pista visual y el mensaje que anticipen la sorpresa del día 24.]",
      },
    },
    {
      dia: 23,
      titulo: "Mañana descubrirás algo",
      subtitulo: "La última noche de espera",
      forma: "adorno",
      tipo: "cuenta",
      datos: {
        texto:
          "[Escribe una nota especial para la víspera. Mañana se revela la invitación.]",
        fechaObjetivo: "2026-12-24T00:00:00-05:00",
      },
    },
    {
      dia: 24,
      titulo: "Una invitación especial",
      subtitulo: "El gran cierre",
      forma: "caja",
      tipo: "invitacion",
      datos: {
        imagen: "assets/fotos/sheraton-lima.jpg",
        fecha: "##/01/2027",
        hora: "1:00 pm",
        lugar: "Sheraton Lima",
        dedicatoria:
          "Llegamos al último día de este pequeño calendario y quería que termináramos esta aventura con algo especial. Elegí este lugar porque quiero compartir contigo un momento bonito, disfrutar de tu compañía, conversar, reírnos y me gustaría que disfrutáramos de una experiencia diferente, lejos de la rutina y con la oportunidad de crear un recuerdo bonito juntos.",
        detalles: [
          "Vestimenta: Elegante. Ponte bien hermosa, mi vida, quiero que esta ocasión sea tan especial como tú.",
          "Punto de encuentro: Hotel Sheraton.",
          "Invitación: Esta vez yo me encargo de la sorpresa. Tú solo ven con muchas ganas de pasar un bonito momento conmigo.",
        ],
        /* Recorrido de la cita (en orden). Cambia el orden o las horas como quieras. */
        lugares: [
          {
            nombre: "Larcomar",
            hora: "[Hora en Larcomar]",
            nota: "[Qué haremos allí]",
          },
          {
            nombre: "Sheraton Lima",
            hora: "1:00 pm",
            nota: "",
          },
        ],
        /* Los niños: un saludo (video corto sin sonido, GIF o imagen animada) y una foto juntos */
        ninos: {
          titulo: "Los niños también te saludan",
          saludo: "assets/video/ninos-saludando.mp4",
          juntos: "assets/fotos/ninos-juntos.jpg",
          texto: "[Un mensajito de los niños, si quieres.]",
        },
      },
    },
  ],
};
