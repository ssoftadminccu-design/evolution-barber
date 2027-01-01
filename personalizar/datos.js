// TODO lo que se personaliza está en este archivo: colores, textos, fotos y datos del negocio.
// Se puede editar a mano o con editor.html (doble clic, se abre en el navegador).
globalThis.datos = {
  sitio: {
    url: "https://ssoftadminccu-design.github.io/evolution-barber/",
    titulo: "Evolution Barber: barbería en Obligado y Hohenau, Itapúa",
    descripcion: "Barbería con dos locales en Itapúa, Paraguay: Obligado y Hohenau. Corte con lavado y peinado incluidos. Horarios, cómo llegar y reserva por WhatsApp u online.",
    actualizado: "2027-01-01",
    visibleEnGoogle: "no" // Es una propuesta. Poner "si" al pasar al hosting definitivo.
  },
  colores: { fondo: "#000000", texto: "#ffffff", suave: "#b9b4aa", dorado: "#dba53a", doradoClaro: "#f5dc90", doradoOscuro: "#94621a" },
  logo: { archivo: "logo-evolution-barber.webp", ancho: "1057", alto: "218" },
  fotos: { estilo: "blanco y negro" }, // o "color"
  negocio: {
    nombre: "Evolution Barber",
    fundacion: "2020",
    telefono: "+595 986 732491",
    // Se muestran en el pie, en este orden, después de WhatsApp. Hay ícono para Instagram, Facebook y TikTok; otra red sale solo con su nombre.
    redes: [
      { nombre: "Instagram", enlace: "https://www.instagram.com/evolution_barber_hohenau/" },
      { nombre: "Facebook", enlace: "https://www.facebook.com/share/1FmRyjQjhP/" },
      { nombre: "TikTok", enlace: "https://www.tiktok.com/@vmc485victorcaballero" }
    ]
  },
  // Quién hizo la web. Aparece al final de todas las páginas.
  credito: { nombre: "Software Solutions Colonias Unidas", enlace: "https://infocolonias.com/comercio/software-solutions" },
  portada: {
    titulo: "Barbería en Obligado y Hohenau",
    texto: "El corte viene con lavado y peinado, y entre un turno y otro se hace la higiene. Elegí el local que te quede más cerca."
  },
  locales: [
    {
      ciudad: "Obligado", tipo: "Casa central", calle: "",
      referencia: "A metros del supermercado Colonias Unidas, cerca del Sanatorio Alemán.",
      agenda: "",
      mensaje: "Hola, quiero agendar un corte en la casa central de Obligado. ¿Qué horarios tienen?",
      mapa: "https://maps.app.goo.gl/9muHyc9ovQHWrVVK7",
      mapaIncrustado: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1800!2d-55.632533!3d-27.059861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457fb1399494949%3A0xdc5a2483e4cab8e0!2sEvolution%20Barber!5e0!3m2!1ses!2spy", // Google Maps > Compartir > Insertar un mapa > lo que va en src
      horario: [
        { dias: "Lunes a miércoles", abre: "08:00-12:00, 14:00-19:30" },
        { dias: "Jueves a sábado", abre: "09:00-12:00, 14:00-19:30" },
        { dias: "Domingo", abre: "" }
      ],
      foto: { archivo: "fotos/obligado-fachada.webp", ancho: "1080", alto: "810", descripcion: "Fachada de Evolution Barber en Obligado, con el cartel y el poste de barbero" },
      // Página propia del local: /obligado/
      pagina: {
        titulo: "Barbería en Obligado, Itapúa | Evolution Barber",
        descripcion: "Casa central de Evolution Barber en Obligado, a metros del supermercado Colonias Unidas. Horario, mapa y turnos por WhatsApp. Los viernes atiende Víctor Caballero.",
        texto: "La casa central de Evolution Barber. El turno se pide por WhatsApp y el corte ya incluye lavado y peinado.",
        destacado: {
          titulo: "Los viernes atiende Víctor",
          texto: "Víctor Caballero es propietario, barbero y formador. Los viernes corta en persona en este local. Su turno se pide solo por mensaje.",
          boton: "Pedir turno con Víctor",
          mensaje: "Hola, quiero pedir un turno con Víctor para un viernes en Obligado. ¿Qué horarios hay?",
          foto: { archivo: "fotos/victor-caballero.webp", ancho: "223", alto: "425", descripcion: "Víctor Caballero, propietario de Evolution Barber" }
        },
        preguntas: [
          { p: "¿Cómo reconozco el local?", r: "Está a metros del supermercado Colonias Unidas y cerca del Sanatorio Alemán. En el frente vas a ver el cartel negro de Evolution Barber y el poste de barbero a la izquierda de la vidriera." },
          { p: "¿Cierran al mediodía?", r: "Sí. De lunes a sábado el local de Obligado cierra de 12:00 a 14:00." },
          { p: "¿A qué hora abren a la mañana?", r: "De lunes a miércoles, a las 8:00. De jueves a sábado, a las 9:00." },
          { p: "¿Puedo reservar online en Obligado?", r: "No, la agenda online es solo de Hohenau. En Obligado escribís por WhatsApp al +595 986 732491 y te confirman el horario." }
        ]
      }
    },
    {
      ciudad: "Hohenau", tipo: "Sucursal", calle: "Avda. Osvaldo Tischler / Carlos A. López",
      referencia: "En el centro, frente a Cheers y al lado del Instituto Marga.",
      agenda: "https://evolutionbarber.site.agendit.com.py",
      mensaje: "Hola, quiero agendar un corte en la sucursal de Hohenau. ¿Qué horarios tienen?",
      mapa: "https://maps.app.goo.gl/YGMDxagG9oXrmozX6",
      mapaIncrustado: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1800!2d-55.6452065!3d-27.0723588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457fb004dfe45c5%3A0x6af6b52120a10341!2sEvolution%20Barber%20Hohenau!5e0!3m2!1ses!2spy", // Google Maps > Compartir > Insertar un mapa > lo que va en src
      horario: [
        { dias: "Lunes a sábado", abre: "08:30-19:00" },
        { dias: "Domingo", abre: "" }
      ],
      foto: { archivo: "fotos/hohenau-fachada.webp", ancho: "1080", alto: "810", descripcion: "Fachada con el cartel de Evolution Barber" },
      // Página propia del local: /hohenau/
      pagina: {
        titulo: "Barbería en Hohenau, Itapúa | Evolution Barber",
        descripcion: "Evolution Barber en el centro de Hohenau, frente a Cheers. De lunes a sábado de 8:30 a 19:00, sin cortar al mediodía. Reservá con la agenda online o por WhatsApp.",
        texto: "La sucursal del centro de Hohenau abrió a fines de 2025. Atiende de corrido, también al mediodía, y tiene agenda online.",
        destacado: {
          titulo: "Elegí tu horario en la agenda",
          texto: "La agenda online es de este local: entrás, ves los horarios libres y elegís el tuyo. Si preferís escribir, también se reserva por WhatsApp.",
          boton: "Abrir la agenda online",
          mensaje: "", // vacío = el botón abre la agenda
          foto: { archivo: "fotos/lavado.webp", ancho: "1080", alto: "810", descripcion: "Lavado de cabello en el lavatorio de Evolution Barber" }
        },
        preguntas: [
          { p: "¿Cómo llego al local de Hohenau?", r: "Está en el centro, sobre Avda. Osvaldo Tischler / Carlos A. López. Queda frente a Cheers y al lado del Instituto Marga." },
          { p: "¿Atienden al mediodía?", r: "Sí. De lunes a sábado la sucursal abre de 8:30 a 19:00, de corrido." },
          { p: "¿Puedo reservar sin usar la agenda?", r: "Sí, por WhatsApp al +595 986 732491. Aclará que el turno es para Hohenau, porque el número es el mismo para los dos locales." },
          { p: "¿Víctor atiende en Hohenau?", r: "Los viernes atiende en la casa central de Obligado, con turno por mensaje. Para otro día, consultá por WhatsApp." }
        ]
      }
    }
  ],
  turno: {
    titulo: "Qué incluye el turno",
    pasos: [
      { nombre: "Corte", texto: "Con máquina y tijera, a tu medida. Las terminaciones se cuidan para que el corte mantenga la forma." },
      { nombre: "Lavado y peinado", texto: "Van con el corte, en los dos locales. No se piden aparte." },
      { nombre: "Higiene", texto: "Limpieza y esterilización entre un cliente y el siguiente." }
    ],
    foto: { archivo: "fotos/corte.webp", ancho: "786", alto: "589", descripcion: "Corte de cabello en curso en Evolution Barber" },
    fotoLavado: { archivo: "fotos/lavado.webp", ancho: "1080", alto: "810", descripcion: "Lavado de cabello en el lavatorio de Evolution Barber" }
  },
  // Lista vacía = la sección no se muestra. Ejemplo: { nombre: "Corte completo", precio: "Gs. 00.000" }
  precios: [],
  academia: {
    titulo: "Víctor Caballero corta y también enseña",
    historia: "Empezó en 2020, en plena pandemia, con un salón armado en su casa. De ahí salió la casa central de Obligado y, a fines de 2025, la sucursal de Hohenau. Hoy es propietario, barbero y formador.",
    subtitulo: "Cursos y talleres",
    cursos: [
      { nombre: "Peluquería y barbería", texto: "El curso completo. Además de la técnica, incluye marketing, administración y manejo de local.", para: "Para quien quiere aprender el oficio y abrir su propio local." },
      { nombre: "Masterclass personalizada", texto: "Una clase a medida con Víctor. Al escribir, contale qué querés trabajar.", para: "Para quien busca algo puntual." },
      { nombre: "Taller de colorimetría", texto: "Trabajo con color. Los cupos son limitados.", para: "Para quien quiere sumar color a su trabajo." },
      { nombre: "Curvas y Estilo", texto: "Workshop de permanente masculino.", para: "Para quien quiere ofrecer permanentes." }
    ],
    // Página propia de los cursos: /cursos/
    pagina: {
      titulo: "Cursos de barbería en Itapúa, Paraguay | Evolution Barber",
      descripcion: "Cursos de peluquería y barbería en Itapúa con Víctor Caballero: curso completo, masterclass personalizada, colorimetría y permanente masculino.",
      encabezado: "Cursos de barbería en Itapúa",
      texto: "Un curso completo y tres formatos más cortos, a cargo de Evolution Barber. Las fechas, la duración y el costo se consultan por WhatsApp.",
      formador: {
        titulo: "Quién enseña",
        texto: "Víctor Caballero abrió su primer salón en su casa, en 2020. Hoy tiene dos locales, en Obligado y en Hohenau, y los viernes sigue cortando en persona. En el curso completo enseña la técnica y también el manejo de un local."
      },
      preguntas: [
        { p: "¿El curso sirve para abrir mi propia barbería?", r: "El curso completo de peluquería y barbería está pensado para eso: además de la técnica, incluye marketing, administración y manejo de local." },
        { p: "¿Cómo me anoto?", r: "Escribí por WhatsApp al +595 986 732491 y decí qué curso te interesa. Por ahí te pasan la próxima fecha, la duración y el costo." },
        { p: "Ya trabajo de barbero, ¿qué me conviene?", r: "El taller de colorimetría y el workshop de permanente masculino tratan una sola técnica. Si querés trabajar otra cosa, la masterclass se arma a medida." }
      ]
    },
    mensaje: "Hola, quiero información sobre los cursos de Evolution Barber: fechas, duración y costo.",
    foto: { archivo: "fotos/victor-caballero.webp", ancho: "223", alto: "425", descripcion: "Víctor Caballero, propietario de Evolution Barber" },
    fotoTaller: { archivo: "fotos/taller-colorimetria.webp", ancho: "720", alto: "540", descripcion: "Taller de colorimetría dictado por Evolution Barber" }
  },
  preguntas: {
    titulo: "Antes de venir",
    lista: [
      { p: "¿Dónde queda Evolution Barber?", r: "Hay dos locales en Itapúa, Paraguay. La casa central está en Obligado, a metros del supermercado Colonias Unidas y cerca del Sanatorio Alemán. La sucursal está en el centro de Hohenau, sobre Avda. Osvaldo Tischler / Carlos A. López, frente a Cheers y al lado del Instituto Marga." },
      { p: "¿Cómo reservo en Obligado?", r: "Por WhatsApp, al +595 986 732491. Escribís, te confirman el horario y queda agendado. Los viernes atiende Víctor Caballero, también con turno por mensaje." },
      { p: "¿Cómo reservo en Hohenau?", r: "Con la agenda online de la sucursal o por WhatsApp. La agenda online es solo para Hohenau." },
      { p: "¿Cuánto cuesta el corte?", r: "Consultá el precio por WhatsApp al reservar. El lavado y el peinado están incluidos." },
      { p: "¿Qué número de máquina pido?", r: "El número dice cuánto pelo queda. Las medidas habituales son: 1, 3 mm; 2, 6 mm; 3, 10 mm; 4, 13 mm; 5, 16 mm; 6, 19 mm; 7, 22 mm; 8, 25 mm. Pueden variar un poco según la marca." },
      { p: "¿Abren los domingos?", r: "No, los dos locales cierran los domingos. Si es feriado, confirmá por WhatsApp antes de venir." },
      { p: "¿Dan cursos de barbería?", r: "Sí: el curso completo de peluquería y barbería, una masterclass personalizada, un taller de colorimetría y un workshop de permanente masculino. Las fechas se consultan por WhatsApp." }
    ]
  }
};
