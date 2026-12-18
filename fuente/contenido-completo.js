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
    /* Música ambiental: agrega aquí tantas canciones como quieras.
       Al entrar empieza una al azar; cambia false si quieres que empiece siempre la primera. */
    musicaAmbiental: [
      "assets/audio/musicaambiental1.mp3",
      "assets/audio/musicaambiental2.mp3",
      "assets/audio/musicaambiental3.mp3",
    ],
    nombresMusicaAmbiental1: ["Last Christmas"],
    nombresMusicaAmbiental2: ["Jingle Bells"],
    nombresMusicaAmbiental3: ["Rockin' Around The Christmas Tree"],
    musicaAmbientalAleatoria: true,
    /* Abre también este día aunque aún no llegue su fecha. */
    abrirHasta: 18,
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
      titulo: "Canciones para ti",
      subtitulo: "Las elegí pensando en tus ojitos",
      forma: "caja",
      tipo: "cancion",
      datos: {
        canciones: [
          {
            titulo: "Lo que siento",
            artista: "Cuco",
            portada: "assets/fotos/portada-cancion-01.jpg",
            archivo: "assets/audio/cancion-dia-04-01.mp3",
            porque:
              "Cada vez que escucho esta canción, tu carita se me viene a la mente, esta canción representa una pequeña parte de todo lo que siento por ti. Porque te amo muchísimo, más de lo que a veces puedo expresar con palabras. Me encanta todo de ti, tu forma de ser, tus ojitos, tu sonrisa y hasta esos pequeños detalles que quizá tú no notas, pero que para mí te hacen tan especial. No sé cómo explicarte todo lo que provocas en mí, pero si tuviera que elegir una canción para acercarme un poquito a lo que siento por ti, sería esta. Porque eres tú, mi niña, mi Liz y porque te amo demasiado con toda mi alma y todo mi ser....",
          },
          {
            titulo: "Bonita",
            artista: "Cabas",
            portada: "assets/fotos/portada-cancion-02.jpg",
            archivo: "assets/audio/cancion-dia-04-02.mp3",
            porque:
              "Esta me gusta porque me recuerda a lo bonita que eres, pero no solamente por fuera, sino también por todas esas pequeñas cosas que forman parte de ti. Me gusta la idea de dedicarte una canción que transmita lo especial que puede ser alguien ante los ojos de otra persona. Y para mí, tú tienes esa capacidad de hacer que algo tan sencillo como verte se convierta en uno de mis momentos favoritos.",
          },
          {
            titulo: "Salvia ",
            artista: "ataquemos",
            portada: "assets/fotos/portada-cancion-03.jpg",
            archivo: "assets/audio/cancion-dia-04-03.mp3",
            porque:
              "Te dedicaría esta canción por esa sensación tan particular que transmite. Me recuerda a esos sentimientos que aparecen cuando alguien ocupa un lugar importante en tus pensamientos, incluso cuando no está cerca. Quería incluirla porque hay momentos, recuerdos y emociones que inevitablemente me hacen pensar en ti, y esta canción tiene algo que me conecta con todo eso.",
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
          "Estaba buscando alguna foto o video de esos momentos en los que la pasamos bien, nos reímos y parece que todo está perfecto, pero no encontré ninguno que pudiera poner.Y eso me hizo pensar en algo: muchos de los momentos más bonitos que hemos vivido no quedaron registrados en una fotografía ni en un video, simplemente los vivimos, sin preocuparnos por registrarlo, porque en ese instante lo único que importaba éramos tú y yo....Y con esto no quiero decir que no me gustaría tener fotos o videos de nuestras experiencias, al contrario, me encantaría guardar muchísimos de esos momentos, pero me di cuenta de que gran parte de los recuerdos más bonitos que tengo contigo solamente existen en mi memoria y espero que también en la tuya. No tengo una fotografía que pueda mostrarte ni un video que pueda reproducir, pero puedo cerrar los ojos y recordar lo bien que la pasábamos, nuestras risas, nuestras conversaciones y todas esas pequeñas cosas que hacíamos juntos, no hablo de un recuerdo en específico, sino de todos esos momentos en los que hacíamos algo tan sencillo que quizás para cualquier otra persona no significaría demasiado, pero que para mí terminaba convirtiéndose en algo especial simplemente porque lo estaba compartiendo contigo, mi amorcito. Creo que eso es lo bonito de nuestros recuerdos: que no todos necesitan quedar guardados en una galería para tener un lugar importante en nuestro corazón. Algunos simplemente se quedan con nosotros y yo tengo muchísimos así contigo.",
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
          "Hoy no hay una razón especial para escribirte, aparte de que te pensé y me dieron ganas de escribirte muchas cosas. No es un aniversario, no es tu cumpleaños ni hay alguna fecha que necesite una celebración, simplemente eres tú y a veces eso es motivo suficiente para querer escribirte algo.",
          "Sabes? , no mami no sabes pero hay muchas cosas que me gustan de ti y que quizás no te digo tan seguido como debería y como quisiera pero me gusta tu forma de ser, tus ocurrencias, tu manera de hablar, tus ojitos, tu sonrisa y hasta esas pequeñas cosas que probablemente tú ni siquiera notas. Me gusta descubrir detalles de ti, escuchar lo que tienes para contarme y conocer esas partes de tu personalidad que te hacen ser quien eres.",
          "A veces me pongo a recordar momentos que hemos compartido y termino sonriendo por cosas que quizás en su momento parecían insignificantes como una conversación, una risa, un abrazo, una salida o simplemente estar juntos sin tener que hacer nada extraordinario y es que creo que una de las cosas más bonitas de compartir tiempo contigo es que no necesito que suceda algo increíble para disfrutarlo muchas veces basta con tenerte cerca.",
          "También me pongo a pensar en por qué no abrí los ojos antes de tener que perderte y en tantas cosas que quizás pude haber hecho diferente. Perdóname mi vida, déjame demostrarte que de verdad te amo con todo mi alma y todo mi ser mi amorcito, no quiero que mis palabras se queden solamente en promesas, quiero que también puedas ver lo que siento en mis acciones, en mis detalles y en cada pequeña cosita que hago por ti.",
          "También quiero que sepas que no tienes que hacer algo especial para que quiera dedicarte palabras bonitas. No necesitas estar arreglada, tener un buen día, estar de buen humor o hacer algo para llamar mi atención. Me gusta admirarte en tus diferentes facetas, incluso en esos días en los que quizás no te sientas tan bien contigo misma.",
          "No sé cuántas veces te he dicho que hay tantas cosas que quisiera hacer y escribirte pero a veces no me organizo muy bien mi tikita. Aun así trato de darte mi amor en cada cosita que hago por ti mi niña. Quizás no siempre encuentre la manera perfecta de expresarme pero quiero que sepas que detrás de cada detalle hay cariño, ilusión y muchas ganas de hacerte sentir especial.",
          "Y si alguna vez te preguntas por qué te escribo tantas cosas, creo que la respuesta es bastante sencilla: porque me gusta que sepas lo especial que eres para mí, no quiero esperar a una ocasión especial para recordártelo porque no todas las cosas bonitas necesitan una fecha en el calendario.",
          "Así que hoy simplemente quería escribirte, recordarte que me encanta que seas tú y que hay muchas cosas de ti que me hacen sonreír incluso cuando no estás conmigo.",
          "Te quiero mucho, mi amorcito y esta carta no necesita ningún motivo más que ese.",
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
          "Grabé estos audios porque quería encontrar 100 formas diferentes de decirte algo que para mí nunca pierde su significado: te amo. Quería que pudieras escucharlo en distintos idiomas y sentir que aunque las palabras cambien, lo que siento por ti sigue siendo lo mismo. Espero que al escucharlos sonrías, te sientas querida y recuerdes lo especial que eres para mí. Porque si hay algo que quiero que tengas siempre presente es que te amo, en todos los idiomas y de todas las maneras posibles. 🐧❤️",
        ],
        /* Un botón por línea, en orden:
             "-Ingles-\nI love you"
           Su audio se llama audioteamo1.mp3, audioteamo2.mp3 ...
           También puedes usar:
             { idioma: "Ingles", texto: "I love you", audio: "assets/audio/teamo/mi-audio.mp3" } */
        carpeta: "assets/audio/teamo/",
        extension: ".mp3",
        cantidad: 100,
        frases: [
          "-Español-\nTe amo",
          "-Inglés-\nI love you",
          "-Francés-\nJe t'aime",
          "-Italiano-\nTi amo",
          "-Portugués-\nEu te amo",
          "-Alemán-\nIch liebe dich",
          "-Japonés-\n愛してる",
          "-Coreano-\n사랑해",
          "-Chino mandarín-\n我爱你",
          "-Ruso-\nЯ тебя люблю",
          "-Árabe-\nأحبك",
          "-Griego-\nΣ' αγαπώ",
          "-Turco-\nSeni seviyorum",
          "-Holandés-\nIk hou van jou",
          "-Sueco-\nJag älskar dig",
          "-Noruego-\nJeg elsker deg",
          "-Danés-\nJeg elsker dig",
          "-Finlandés-\nRakastan sinua",
          "-Polaco-\nKocham cię",
          "-Checo-\nMiluji tě",
          "-Eslovaco-\nĽúbim ťa",
          "-Húngaro-\nSzeretlek",
          "-Rumano-\nTe iubesc",
          "-Búlgaro-\nОбичам те",
          "-Ucraniano-\nЯ тебе кохаю",
          "-Serbio-\nВолим те",
          "-Chichewa-\nNdimakukonda",
          "-Luganda-\nNkwagala",
          "-Esloveno-\nLjubim te",
          "-Albanés-\nTë dua",
          "-Islandés-\nÉg elska þig",
          "-Irlandés-\nTá grá agam duit",
          "-Galés-\nRwy'n dy garu di",
          "-Latín-\nTe amo",
          "-Hebreo-\nאני אוהב אותך",
          "-Persa-\nدوستت دارم",
          "-Hindi-\nमैं तुमसे प्यार करता हूँ",
          "-Urdu-\nمیں تم سے محبت کرتا ہوں",
          "-Bengalí-\nআমি তোমাকে ভালোবাসি",
          "-Punyabí-\nਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",
          "-Tamil-\nநான் உன்னை காதலிக்கிறேன்",
          "-Telugu-\nనేను నిన్ను ప్రేమిస్తున్నాను",
          "-Malayalam-\nഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
          "-Tailandés-\nฉันรักคุณ",
          "-Vietnamita-\nAnh yêu em",
          "-Indonesio-\nAku cinta kamu",
          "-Malayo-\nSaya cinta padamu",
          "-Filipino-\nMahal kita",
          "-Javanés-\nAku tresna karo kowe",
          "-Birmano-\nမင်းကိုချစ်တယ်",
          "-Nepalí-\nम तिमीलाई माया गर्छु",
          "-Suajili-\nNakupenda",
          "-Zulú-\nNgiyakuthanda",
          "-Xhosa-\nNdiyakuthanda",
          "-Afrikáans-\nEk is lief vir jou",
          "-Yoruba-\nMo nífẹ̀ẹ́ rẹ",
          "-Igbo-\nA hụrụ m gị n'anya",
          "-Hausa-\nIna son ka",
          "-Amhárico-\nእወድሃለሁ",
          "-Somalí-\nWaan ku jeclahay",
          "-Malgache-\nTiako ianao",
          "-Maorí-\nAroha ahau ki a koe",
          "-Hawaiano-\nAloha au iā ʻoe",
          "-Samoano-\nOu te alofa ia te oe",
          "-Tongano-\nʻOku ou ʻofa atu kiate koe",
          "-Fiyiano-\nAu domoni iko",
          "-Quechua-\nKuyayki",
          "-Aimara-\nMunsma",
          "-Guaraní-\nRohayhu",
          "-Náhuatl-\nNimitztlazohtla",
          "-Maya yucateco-\nIn yaakumech",
          "-Vasco-\nMaite zaitut",
          "-Catalán-\nT'estimo",
          "-Gallego-\nQuérote",
          "-Luxemburgués-\nEch hunn dech gär",
          "-Estonio-\nMa armastan sind",
          "-Letón-\nEs tevi mīlu",
          "-Lituano-\nAš tave myliu",
          "-Macedonio-\nТе сакам",
          "-Bielorruso-\nЯ цябе кахаю",
          "-Georgiano-\nმიყვარხარ",
          "-Armenio-\nԵս քեզ սիրում եմ",
          "-Kazajo-\nМен сені сүйемін",
          "-Uzbeko-\nMen seni sevaman",
          "-Azerí-\nMən səni sevirəm",
          "-Mongol-\nБи чамд хайртай",
          "-Tibetano-\nང་ཁྱེད་ལ་དགའ།",
          "-Lao-\nຂ້ອຍຮັກເຈົ້າ",
          "-Jemer-\nខ្ញុំស្រឡាញ់អ្នក",
          "-Cantonés-\n我愛你",
          "-Criollo haitiano-\nMwen renmen ou",
          "-Papiamento-\nMi stima bo",
          "-Esperanto-\nMi amas vin",
          "-Yidis-\nאיך האָב דיך ליב",
          "-Sánscrito-\nत्वाम् प्रेम करोमि",
          "-Kurdo-\nEz ji te hez dikim",
          "-Pastún-\nزه تا سره مینه لرم",
          "-Tártaro-\nМин сине яратам",
          "-Córnico-\nMy a'th kar",
          "-Bretón-\nMe az kar",
          "-Frisón-\nIk hâld fan dy",
        ],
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
          "Tus ojitos - Admiro tus ojitos porque tienen algo que siempre consigue llamar mi atención. Me gusta mirarlos, perderme un ratito en ellos y encontrar en cada mirada una razón más para quedarme contemplándote. Son de esas cosas tuyas que difícilmente podría dejar de admirar. ",
          "Tu nobleza - Admiro que tengas un corazón bonito y que detrás de tu carácter, exista ese lado sensible y cariñoso que te hace tan especial.",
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
            titulo: "La carta",
            artista: "Jamby el Favo",
            portada: "assets/fotos/portada-cancion-04.jpg",
            archivo: "assets/audio/cancion-dia-07-01.mp3",
            porque:
              "No podía dejar fuera esta canción porque su título me hace pensar en todas esas cosas que a veces quisiera decirte y que no siempre encuentro la manera de expresar. Hay sentimientos, recuerdos y pensamientos que merecen ser compartidos, y esta canción me pareció una bonita forma de transmitir una parte de ellos. Si pudiera convertir algunas de mis palabras en una canción, quizás tendría un poquito de lo que quiero decirte con esta dedicatoria.",
          },
          {
            titulo: "SIN SABER DONDE VAMOS",
            artista: "Darkiel",
            portada: "assets/fotos/portada-cancion-05.jpg",
            archivo: "assets/audio/cancion-dia-07-02.mp3",
            porque:
              "Quiero que conozcas esta canción porque me hace pensar en lo bonito que puede ser compartir el camino con alguien sin tener que conocer exactamente qué pasará después. A veces no tenemos todas las respuestas ni sabemos qué nos espera, pero creo que también hay algo especial en disfrutar el presente, valorar los momentos y permitirnos vivir nuevas experiencias. Me gusta la idea de seguir creando recuerdos contigo, sin necesidad de tenerlo todo planeado.",
          },
          {
            titulo: "My Kind of Woman",
            artista: "Mac DeMarco",
            portada: "assets/fotos/portada-cancion-06.jpg",
            archivo: "assets/audio/cancion-dia-07-03.mp3",
            porque:
              "Una de las razones por las que esta canción está aquí es porque su título obviamente me hace pensar inmediatamente en ti. Me gusta esa manera en la que una persona puede convertirse en alguien especial sin necesidad de hacer demasiado, simplemente siendo ella misma. Tiene una melodía que transmite una sensación muy bonita y tranquila, y quería dedicarte algo que representara esa admiración y ese cariño que siento cuando pienso en ti. Para mí, tienes muchas de esas cosas que hacen que seas mi tipo de persona, eres mi todo.",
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
            titulo: "De La Nada(Remix) – Rokero, Luar La L, Juhn & De La Rose",
            texto:
              "Porque cada vez que la escucho pienso en ti. Tiene algo que me recuerda a lo mucho que me gustas, sera por que cuando lo nuestro empezaba esa canción estaba muy presente, te amo tanto mi amorcito.",
          },
          {
            icono: "⋆｡ ﾟ☁︎｡ ⋆｡ ﾟ☀︎｡ ⋆｡ ﾟ",
            titulo: "Los atardeceres",
            texto:
              "Porque cuando veo un cielo bonito me acuerdo a ese dia en Oxapampa con el cielo tan bonito y cada vez que veo el cielo despejado me dan ganas de estar contigo y cuando veo los atardeceres quiero compartirlos contigo. Siempre pienso en lo lindo que sería tenerte a mi lado para disfrutar cada mínima cosita juntos.",
          },
          {
            icono: "✦",
            titulo: "Las parejas que veo por ahí",
            texto:
              "Porque a veces veo a dos personas compartiendo un momento bonito y me acuerdo de nosotros, de nuestras salidas, nuestras conversaciones y de todas esas pequeñas cosas que hemos vivido y las que nos faltan por vivir.",
          },
          {
            icono: "❧",
            titulo: "Las pequeñas cosas bonitas",
            texto:
              "Porque cuando encuentro algo que me parece bonito o curioso, muchas veces mi primer pensamiento es enseñártelo. Supongo que hasta en los detalles más pequeños encuentro una razón para acordarme de ti, lo eres todo para mi, mi niña.",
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
          {
            simbolo: "✦",
            titulo: "Cuando te arreglas el cabello",
            texto:
              "Me gusta observar esos pequeños momentos en los que acomodas tu cabellito luego de haberte despeinado .No sé por qué, pero hasta esos gestos tan sencillos tuyos me parecen bonitos.",
          },
          {
            simbolo: "❧",
            titulo: "Tu vocecita",
            texto:
              "Me gusta escucharte, cómo suenas cuando estás feliz, cuando me cuentas algo emocionada o incluso cuando estás renegando. Cada una de esas formas tiene algo que me gusta muchio.",
          },
          {
            simbolo: "♡",
            titulo: "Cuando te emocionas contando algo",
            texto:
              "Me encanta cuando hablas de algo que te gusta y empiezas a contarme todos los detalles. Me gusta prestarte atención y ver esa emoción con la que compartes tus cosas conmigo.",
          },
          {
            simbolo: "✧",
            titulo: "Tus gestitos",
            texto:
              "Esas expresiones kawais que haces con tu carita, tus miradas y los movimientos que tienes cuando hablas. Son pequeñas cosas que quizás haces sin darte cuenta pero que a mí me parecen preciosas, muy onichans y me gutan muchio mi vida.",
          },
          {
            simbolo: "☾",
            titulo: "Cuando te pones consentida",
            texto:
              "Me gusta cuando keles mimos, atención y que te engrían. Me nace consentirte, darte cariño y hacerte sentir como la niña bonita que eres.",
          },
          {
            simbolo: "✿",
            titulo: "Tus ocurrencias inesperadas",
            texto:
              "A veces sales con cada cosa que no puedo evitar reírme. Me encanta que tengas esos momentos tan tuyos que hacen que hasta una conversación cualquiera sea divertida.",
          },
        ],
      },
    },
    {
      dia: 12,
      titulo: "Otras canciones para ti",
      subtitulo: "Te las dedico",
      forma: "caja",
      tipo: "cancion",
      datos: {
        canciones: [
          {
            titulo: "Emociones",
            artista: "Hades66",
            portada: "assets/fotos/portada-cancion-07.jpg",
            archivo: "assets/audio/cancion-dia-13-01.mp3",
            porque:
              "Como no iba a poner esta canción, una canción que siempre quise dedicar y cada que la escucho pienso en ti mi vida. A veces hay sentimientos que son difíciles de explicar con palabras, pero que se hacen presentes en cada recuerdo, pensamiento y momento compartido. Quise incluirla porque hay cosas que siento y que quizás no siempre sé expresar de la mejor manera, pero que tienen un lugar muy especial dentro de mí.",
          },
          {
            titulo: "Enigmática",
            artista: "MALDITO ANTISOCIAL",
            portada: "assets/fotos/portada-cancion-08.jpg",
            archivo: "assets/audio/cancion-dia-13-02.mp3",
            porque:
              "Elegí esta canción porque de alguna manera, me recuerda a ti. A esa forma tan especial que tienes de llamar mi atención, a lo mucho que me gusta observarte y a todos esos pequeños detalles que te hacen ser tú. Me gusta especialmente porque transmite esa sensación de querer quedarme un ratito más contigo, de disfrutar tu compañía y de no querer que ciertos momentos terminen. Para mí tienes algo que no sé explicar del todo, algo que simplemente te hace especial.",
          },
          {
            titulo: "YOKO",
            artista: "Alvaro Diaz",
            portada: "assets/fotos/portada-cancion-09.jpg",
            archivo: "assets/audio/cancion-dia-13-03.mp3",
            porque:
              "Te dedicaría esta canción porque tiene ese estilo y esa vibra que me hacen pensar en ti. Me gusta la idea de dedicarte una canción que me recuerde a tu esencia, a lo mucho que puedes llamar mi atención y a esa sensación de querer compartir momentos contigo, de querer todo contigo mi niña. Además, tiene algo especial que hace que quiera relacionarla contigo cada vez que la escucho.",
          },
        ],
      },
    },
    {
      dia: 13,
      titulo: "Un regalo virtual",
      subtitulo: "Ábrelo con cuidado",
      forma: "caja",
      tipo: "regalo",
      datos: {
        texto:
          "Holaaaa, mamitaaa. Somos tus pequeñitos, tus niños y queríamos decirte que esperamos que estés disfrutando mucho de todas las sorpresitas que te ha preparado papita. Queremos que sepas que te amamos muchísimo y que siempre seremos tus hijitos, sin importar cuánto tiempo pase. Esperamos seguir compartiendo muchísimos momentitos contigo y que nunca olvides lo importante que eres para nosotros. Te mandamos muchos besitos y abracitos, mamita. ¡Te amamos muchoooo!🐧❤️",
        imagen: "assets/fotos/regalo-dia-13.jpg",
      },
    },
    {
      dia: 14,
      titulo: "Si hoy sigo aquí, es porque te amo",
      subtitulo: "Y si pudiera elegir, seguiría eligiéndote a ti.",
      forma: "adorno",
      tipo: "mensaje",
      datos: {
        parrafos: [
          "Mi amorcito, sabes? A veces me pongo a pensar en lo bonito que es que todavía pueda compartir momentos contigo, seguir conociéndote, escucharte, saber de tus días y tener la oportunidad de demostrarte todo el cariño que siento por ti. Quizás para algunas personas sean cosas pequeñas, pero para mí significan muchísimo, porque cuando se trata de ti, hasta los momentos más sencillos se convierten en algo que quiero guardar conmigo. Quiero que sepas que eres muchí simo más de lo que a veces consigo expresar con palabras. Te amo por ser tú, por tu forma de ser, por cada una de tus ocurrencias, por tus ojitos, por tu sonrisa y por todas esas pequeñas cosas que hacen que seas la niña de la que me enamoré. No necesito que seas perfecta ni que todos los días sean maravillosos. Te quiero en tus diferentes facetas, en tus días buenos y también en aquellos en los que quizás no te sientas tan bien. Y hay algo que también quiero decirte de corazón: perdóname por haber tenido que abrir los ojos cuando te perdí, mi vida. Me duele pensar en las cosas que pude haber hecho diferente y en las veces que quizás no supe demostrarte todo lo que significabas para mí. No quiero que mis palabras se queden solamente en eso. Déjame demostrarte que de verdad te amo con todo mi ser, mi amor. Quiero que puedas sentirlo también en mis acciones, en mis detalles y en la manera en la que te cuido y te quiero cada día. No sabes cuánto deseo seguir compartiendo cositas contigo, seguir creando recuerdos, conocer nuevas partes de ti, acompañarte en tus sueños y estar presente en esos pequeños momentos que forman parte de la vida. No te prometo que todo será perfecto, pero sí quiero poner de mi parte para hacer las cosas bien y darte un amor que puedas sentir, no solamente escuchar. Gracias por seguir aquí, por permitirme compartir este pedacito de tu vida y por cada oportunidad de demostrarte cuánto te amo. Si hay algo que tengo claro es que eres una personita a la que quiero muchísimo y que no quiero dejar de hacerle saber lo especial que es para mí. Te amo con todo mi ser, mi niña. Y si me permites seguir compartiendo este camino contigo, quiero aprovechar cada oportunidad para hacerte sentir lo mucho que significas para mí. Te amo con toda mi alma, todo mi ser y todo mi corazón🐧❤️",
        ],
        firma: "Papita",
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
      subtitulo: "Los niños te querian saludar",
      forma: "ventana",
      tipo: "video",
      datos: {
        titulo: "Un video para ti",
        archivo: "assets/video/char.mp4",
        parrafos: [
          "Los niños te aman mucho y io te amo a ti mi vida, son nuestros hijitos y por ellos tambien debemos luchar para estar juntitos 🐧💓✨.",
        ],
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
            pie: "Nuestras llamaditas largas, eran las mejores, extraño esas llamadas.",
          },
          {
            imagen: "assets/fotos/galeria-02.jpg",
            pie: "Nuestra segunda saliditaaaa, en la primera tuvimos a kiwi y en la segunda me diste mis cartitas ame todo. ",
          },
          {
            imagen: "assets/fotos/galeria-03.jpg",
            pie: "Nuestra playlist compartida de spotify",
          },
          {
            imagen: "assets/fotos/galeria-04.jpg",
            pie: "Aca hice un pequeño collage con otras fotos muy especiales para mí y espero para ti también mi amorcito.",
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
          "Hay muchísimas cosas que me gustaría vivir contigo mi amorcito. Planes que tengo en mente, lugares que quisiera conocer a tu lado y experiencias que me encantaría compartir contigo. No necesariamente tienen que ser cosas extraordinarias porque he aprendido que incluso los momentos más sencillos pueden convertirse en recuerdos preciosos cuando los comparto contigo. Me gustaría seguir descubriendo lugares, probar cosas nuevas, reírnos por cualquier tontería y tener muchísimas historias que algún día podamos recordar juntitos. No sé exactamente qué nos espera más adelante, pero hay muchas experiencias que me haría ilusión vivir contigo.",
        ],
        items: [
          "Ir a un concierto juntos",
          "Hacer un viaje juntos",
          "Tener una noche de películas y dormir abrazaditos.",
          "Cocinar algo juntos",
          "Pasar una Navidad juntos",
          "Conocer muchos restaurantes y probar comiditas nuevas.",
          "Ir a la playa y ver juntos el amanecer.",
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
          "Mi amorcito, hay muchas cosas por las que quisiera darte las gracias y quizás no siempre encuentro el momento para hacerlo. Gracias por cada instante que hemos compartido, por todas las veces que me has hecho sonreír, por las conversaciones interminables, por nuestras llamaditas que duraban horas, tus ocurrencias y por cada pequeño detalle que aunque quizás para ti no haya significado demasiado, para mí terminó siendo algo muy bonito.",
          "Gracias por permitirme conocerte, por dejarme descubrir poco a poco tu mundo y por compartir conmigo tantas partes de ti. Gracias por las veces que me escuchaste, por tu paciencia, por tus muestras de cariño y por todas esas ocasiones en las que simplemente fuiste tú. Valoro muchísimo cada una de esas cositas, mi niña.",
          "También quiero agradecerte por todo lo que me has permitido aprender. Conocerte me ha hecho vivir experiencias que antes no imaginaba, conocer sentimientos que no sabía que podía experimentar y entender lo importante que es cuidar a una persona que quieres.",
          "No quiero dar por sentado ninguno de los momentos que hemos compartido ni las oportunidades que hemos tenido de estar juntos. Si algo tengo claro es que cada recuerdo contigo tiene un lugar especial para mí y que me siento muy afortunado de haber podido coincidir contigo.",
          "Gracias por ser esa personita que llegó a mi vida y que terminó significando tanto para mí. No sé si alguna vez conseguiré agradecerte absolutamente todo, pero quería aprovechar este pequeño espacio para recordarte que valoro muchísimo haberte conocido y valoro la oportunidad que me diste para poder mejorar y el esfuerzo que haces por quedarte conmigo, te quiero con toda mi alma, con todo mi corazón y todo mi ser.",
          "Gracias por tantas cositas, mi niña. Gracias por cada sonrisa, cada abrazo, cada conversación y cada recuerdo. Quizás no te lo diga siempre, pero hay muchísimas cosas que agradezco de tenerte en mi vida y nunca quisiera que pienses que no las valoro.",
        ],
        firma: "Papita",
      },
    },
    {
      dia: 20,
      titulo: "Todavía hay tanto de ti que quiero conocer",
      subtitulo: "Quiero seguir descubriéndote",
      forma: "ventana",
      tipo: "planes",
      datos: {
        parrafos: [
          "A veces pienso que, por mucho que conozca de ti, siempre habrá algo nuevo que descubrir. Todavía hay muchísimas historias que quisiera escuchar, sueños que quisiera conocer, gustos tuyos que quizás aún no conozco y tantas cosas que me gustaría que compartieras conmigo. No quiero quedarme solamente con lo que ya sé de ti, también quiero seguir conociendo a la niña de hoy, descubrir cómo cambias, qué cosas te emocionan, qué nuevos sueños tienes y todas esas pequeñas partes de ti que todavía no he tenido la oportunidad de conocer. Porque quererte también es tener curiosidad por tu mundo, por lo que piensas, por lo que sientes y por todo aquello que te hace ser tú.",
        ],
        items: [
          "Tus sueños: quiero conocer todas esas cosas que deseas conseguir y acompañarte mientras trabajas por ellas.",
          "Tus recuerdos favoritos: quiero escuchar esas historias de tu infancia y conocer las experiencias que te hicieron ser quien eres.",
          "Tus nuevos gustos: quiero descubrir nuevas canciones, películas, juegos y todas esas cositas que te gustan.",
          "Tus pensamientos: quiero saber qué pasa por tu cabecita, qué te ilusiona, qué te preocupa y todas esas cosas que quisieras contarme.",
        ],
      },
    },
    {
      dia: 21,
      titulo: "Algo que nunca te he contado",
      subtitulo: "Una pequeña confesión de mi corazón",
      forma: "sobre",
      tipo: "secreto",
      datos: {
        parrafos: [
          "Hay algo que quizás nunca te he dicho de esta manera mi niña. A veces me quedo pensando en lo curioso que es que, entre tantas personas que existen en el mundo, haya tenido la oportunidad de coincidir contigo y que hayamos llegado a tener esa conexión tan única con el primer mimito que nos hicimos. Aunque quizás en un principio todo parecía estar en contra y llegué a pensar que lo nuestro no era lo correcto, con el tiempo pude darme cuenta de que lo que tenemos es algo muy especial, algo que se sale de lo común y que precisamente por eso, me parece tan maravilloso.",
          "Sé que en su momento te dije que no sabía si lo que estábamos haciendo estaba bien o mal, pero ahora que sé que no esta mal y tengo más claro lo que siento y lo especial que es lo nuestro, me hace muy feliz poder estar contigo. Sé que todavía existen limitaciones y obstáculos que hacen que no podamos estar juntos con la libertad que quisiéramos o mostrar lo nuestro ante los demás como nos gustaría, pero a pesar de todo eso yo quiero seguir construyendo lo nuestro, seguir compartiendo momentos contigo y cuidar esto tan bonito que tenemos.",
          "Hay veces en las que vuelvo a recordar alguna conversación, una salida, una risa tuya o incluso alguna tontería que dijiste y sonrío sin darme cuenta. Quizás ni siquiera recuerdes esos momentos pero yo sí. Me gusta pensar que tengo pequeños recuerdos tuyos escondidos en distintas partes de mi día y que de repente cualquier cosita puede hacer que vuelva a mi cabecita alguno de ellos.",
          "También me hace muchísima ilusión pensar en las cosas que podría hacer para sacarte una sonrisa. A veces me pongo a imaginar algún detalle, alguna sorpresa o cualquier pequeña ocurrencia que pudiera alegrarte el día. Me emociona pensar en preparar algo para ti, en ver tu carita cuando descubras una sorpresa o simplemente en conseguir que sonrías por alguna cosita que hice pensando en ti.",
          "Y ni hablar de todas las veces que veo algo bonito, conozco algún lugar o imagino algún plan y pienso en lo lindo que sería si estuvieras conmigo en ese momento. Me hace ilusión imaginarte a mi lado, compartir esas experiencias, mirarte mientras disfrutamos de algo juntos y crear recuerdos que después podamos guardar con muchísimo cariño. Pensar en estar contigo, en compartir mi tiempo contigo y en todas esas pequeñas cosas que todavía quisiera vivir a tu lado me hace tan feliz mi amorcito.",
          "Y este es mi secreto: aunque no siempre sepa cómo expresarlo, me siento muy afortunado de haberte conocido. Me haces ilusión de maneras que quizás ni imaginas. Me gusta pensar en ti, hacer cositas para ti, imaginar planes contigo y encontrar cualquier excusa para demostrarte lo mucho que te quiero.",
          "Quería que supieras todo esto mi vida. No quería que este secreto se quedara guardado solamente en mi cabecita, ahora también es tuyo y si hay algo que quiero que tengas presente, es que me haces muy feliz y que todavía me emociona muchísimo pensar en todo lo bonito que podemos compartir juntitos 🐧✨💓.",
        ],
        firma: "Papita",
      },
    },
    {
      dia: 22,
      titulo: "Nuestro jardín de tulipanes",
      subtitulo: "Un lugar que inventé para los dos",
      forma: "ventana",
      tipo: "escena",
      datos: {
        /* Edita libremente los nombres, mensajes y frases. */
        nombres: { chico: "Papita", chica: "Liz" },
        cadaSegundos: 7,
        mensajes: [
          {
            icono: "🌷",
            titulo: "Los tulipanes",
            texto: "Los puse porque siempre quise regalarte un jardín completo. Cada flor es un día que hemos compartido.",
          },
          {
            icono: "🦋",
            titulo: "Las mariposas",
            texto: "Son las sorpresitas que van apareciendo sin hacer ruido, como los detalles que no planeo pero salen por ti.",
          },
          {
            icono: "🌳",
            titulo: "El árbol de nuestras iniciales",
            texto: "Aquí quedan grabadas la L y la E. Aunque pasen los años, este árbol siempre va a saber que fuimos nosotros.",
          },
          {
            icono: "💌",
            titulo: "Para ti",
            texto: "Si algún día dudas de cuánto te quiero, vuelve a este jardín: aquí siempre te estoy esperando, mi amorcito.",
          },
        ],
        frases: [
          "Te amo, mi amorcito 💖",
          "Eres mi lugar favorito 🌷",
          "Siempre te elegiría a ti ✨",
          "Gracias por existir, mi niña 🐧",
        ],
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
        fechaObjetivo: "2026-12-23T00:00:00-05:00",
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
