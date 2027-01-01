// TODO lo que se personaliza está en este archivo: colores, textos, fotos y datos del negocio.
// Se puede editar a mano o con editor.html (doble clic, se abre en el navegador).
globalThis.datos = {
  sitio: {
    url: "https://ssoftadminccu-design.github.io/evolution-barber/",
    titulo: "Evolution Barber: barbería en Obligado y Hohenau, Itapúa",
    descripcion: "Barbería con dos locales en Itapúa, Paraguay: Obligado y Hohenau. Corte con lavado y peinado incluidos. Horarios, cómo llegar y reserva por WhatsApp u online.",
    actualizado: "2027-01-01"
  },
  colores: { fondo: "#000000", texto: "#ffffff", suave: "#b9b4aa", dorado: "#dba53a", doradoClaro: "#f5dc90", doradoOscuro: "#94621a" },
  logo: { archivo: "logo-evolution-barber.webp", ancho: "1057", alto: "218" },
  fotos: { estilo: "blanco y negro" }, // o "color"
  negocio: {
    nombre: "Evolution Barber",
    fundacion: "2020",
    telefono: "+595 986 732491",
    instagram: "evolution_barber_hohenau"
  },
  portada: {
    titulo: "Barbería en Obligado y Hohenau",
    texto: "El corte viene con lavado y peinado, y entre un turno y otro se hace la higiene. Elegí el local que te quede más cerca."
  },
  locales: [
    {
      ciudad: "Obligado", tipo: "Casa central", calle: "",
      referencia: "A metros de Ueno Bank, cerca del Sanatorio Alemán.",
      nota: "Los viernes atiende Víctor Caballero en persona. Su turno se pide por mensaje.",
      agenda: "",
      mensaje: "Hola, quiero agendar un corte en la casa central de Obligado. ¿Qué horarios tienen?",
      mapa: "https://maps.app.goo.gl/9muHyc9ovQHWrVVK7",
      mapaIncrustado: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1800!2d-55.632533!3d-27.059861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457fb1399494949%3A0xdc5a2483e4cab8e0!2sEvolution%20Barber!5e0!3m2!1ses!2spy", // Google Maps > Compartir > Insertar un mapa > lo que va en src
      horario: [
        { dias: "Lunes a miércoles", abre: "08:00-12:00, 14:00-19:30" },
        { dias: "Jueves a sábado", abre: "09:00-12:00, 14:00-19:30" },
        { dias: "Domingo", abre: "" }
      ],
      foto: { archivo: "fotos/obligado-fachada.webp", ancho: "1080", alto: "810", descripcion: "Fachada de Evolution Barber en Obligado, con el cartel y el poste de barbero" }
    },
    {
      ciudad: "Hohenau", tipo: "Sucursal", calle: "Avda. Osvaldo Tischler / Carlos A. López",
      referencia: "En el centro, frente a Cheers y al lado del Instituto Marga.",
      nota: "Abierta a fines de 2025. Es el local que tiene agenda online: ves los horarios libres y elegís.",
      agenda: "https://evolutionbarber.site.agendit.com.py",
      mensaje: "Hola, quiero agendar un corte en la sucursal de Hohenau. ¿Qué horarios tienen?",
      mapa: "https://maps.app.goo.gl/YGMDxagG9oXrmozX6",
      mapaIncrustado: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1800!2d-55.6452065!3d-27.0723588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457fb004dfe45c5%3A0x6af6b52120a10341!2sEvolution%20Barber%20Hohenau!5e0!3m2!1ses!2spy", // Google Maps > Compartir > Insertar un mapa > lo que va en src
      horario: [
        { dias: "Lunes a sábado", abre: "08:30-19:00" },
        { dias: "Domingo", abre: "" }
      ],
      foto: { archivo: "fotos/hohenau-fachada.webp", ancho: "1080", alto: "810", descripcion: "Fachada con el cartel de Evolution Barber" }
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
      { nombre: "Peluquería y barbería", texto: "El curso completo. Además de la técnica, incluye marketing, administración y manejo de local, para quien quiere abrir el suyo." },
      { nombre: "Masterclass personalizada", texto: "Una clase a medida con Víctor." },
      { nombre: "Taller de colorimetría", texto: "Trabajo con color. Cupos limitados." },
      { nombre: "Curvas y Estilo", texto: "Workshop de permanente masculino." }
    ],
    mensaje: "Hola, quiero información sobre los cursos de Evolution Barber: fechas, duración y costo.",
    foto: { archivo: "fotos/victor-caballero.webp", ancho: "223", alto: "425", descripcion: "Víctor Caballero, propietario de Evolution Barber" },
    fotoTaller: { archivo: "fotos/taller-colorimetria.webp", ancho: "720", alto: "540", descripcion: "Taller de colorimetría dictado por Evolution Barber" }
  },
  preguntas: {
    titulo: "Antes de venir",
    lista: [
      { p: "¿Dónde queda Evolution Barber?", r: "Hay dos locales en Itapúa, Paraguay. La casa central está en Obligado, a metros de Ueno Bank y cerca del Sanatorio Alemán. La sucursal está en el centro de Hohenau, sobre Avda. Osvaldo Tischler / Carlos A. López, frente a Cheers y al lado del Instituto Marga." },
      { p: "¿Cómo reservo en Obligado?", r: "Por WhatsApp, al +595 986 732491. Escribís, te confirman el horario y queda agendado." },
      { p: "¿Cómo reservo en Hohenau?", r: "Con la agenda online de la sucursal o por WhatsApp. La agenda online es solo para Hohenau." },
      { p: "¿Cuánto cuesta el corte?", r: "Consultá el precio por WhatsApp al reservar. El lavado y el peinado están incluidos." },
      { p: "¿Qué número de máquina pido?", r: "El número dice cuánto pelo queda. Las medidas habituales son: 1, 3 mm; 2, 6 mm; 3, 10 mm; 4, 13 mm; 5, 16 mm; 6, 19 mm; 7, 22 mm; 8, 25 mm. Pueden variar un poco según la marca." },
      { p: "¿Abren los domingos?", r: "No, los dos locales cierran los domingos. Si es feriado, confirmá por WhatsApp antes de venir." },
      { p: "¿Dan cursos de barbería?", r: "Sí: el curso completo de peluquería y barbería, una masterclass personalizada, un taller de colorimetría y un workshop de permanente masculino. Las fechas se consultan por WhatsApp." }
    ]
  }
};
