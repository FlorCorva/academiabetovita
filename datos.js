// ============================================================
//  DATOS DE LA ACADEMIA: todo lo que cambia seguido está acá.
//  Después de editar, guardar y volver a subir este archivo.
// ============================================================
const DATOS = {
  // Con código de país y área, sin espacios ni "+". Ej: "5492215551234"
  whatsapp: "5492215405934",
  // Solo el usuario, sin @
  instagram: "academiadetirobetovita",
  tiktok: "academiadetirobet",
  // Opcional: ID del feed de Behold (ver LEEME.txt). Con esto la galería sale sola de Instagram.
  feedInstagram: "",

  // El primero es el director y sale destacado. Fotos: foto: "fotos/beto.jpg"
  // whatsapp: con código de país y área, como el de arriba. Vacío no muestra el botón Contactar.
  instructores: [
    { nombre: "Alberto Daniel Vita", apodo: "Beto", whatsapp: "5492215405934", rol: "Director y profesor instructor de tiro. ITA 7145.", texto: "Director de la academia y mecánico armero. Capacita a legítimos usuarios de armas de fuego, actuales y futuros. Formador de nuevos instructores.", foto: "fotos/beto.webp" },
    { nombre: "Ariel Appezzato", whatsapp: "5491158625415", rol: "Instructor de tiro", texto: "ITB 8410", foto: "fotos/Ariel_A.jpeg" },
    { nombre: "Pablo Chazarreta", whatsapp: "5491133692774", rol: "Instructor de tiro", texto: "ITB 8471", foto: "fotos/Pablo_C.jpeg" },
    { nombre: "Ibai Remorini", whatsapp: "5492216687931", rol: "Instructor de tiro", texto: "ITB 8295", foto: "fotos/Ibai_Remorini.jpeg" },
    { nombre: "Alan Bergara", whatsapp: "5491136119662", rol: "Instructor de tiro", texto: "ITB 9228", foto: "fotos/Alan_Bergara.jpeg" }
  ],

  cursos: [
    { nombre: "Tiro inicial", foto: "fotos/galeria/clase-poligono.webp", para: "Para iniciarte en el mundo del tiro. Cupos limitados.",
      temas: ["Medidas de seguridad", "Primeras prácticas en el polígono"] },
    { nombre: "Tiro defensivo con armas cortas", foto: "fotos/galeria/linea-de-tiro.webp", para: "Práctica bajo presión, con la seguridad siempre primero.",
      temas: ["Medidas de seguridad", "Toma de decisiones bajo estrés", "Desplazamiento y cobertura", "Tipos de cargas"] },
    { nombre: "Tiro avanzado con armas cortas", foto: "fotos/galeria/tiro-avanzado.webp", para: "Para quienes ya tienen base y quieren seguir perfeccionándose.",
      temas: ["Entrenamiento con armas cortas", "Práctica en polígono"] },
    { nombre: "Tiro avanzado con escopeta", foto: "fotos/galeria/rodilla.webp", para: "Para quienes ya tienen base y quieren sumar el arma larga.",
      temas: ["Medidas de seguridad", "Posiciones de tiro", "Desplazamientos y recorridos", "Entrega de certificado"] },
    { nombre: "Tiro nocturno", foto: "fotos/galeria/desplazamiento.webp", noche: true, para: "Para legítimos usuarios y fuerzas armadas y de seguridad. Teórico y práctico, en grupos reducidos.",
      temas: ["Seguridad con baja visibilidad", "Linterna y técnicas de iluminación", "Identificación de objetivos", "Decisiones en escenarios nocturnos"] },
    { nombre: "Instructor de tiro", foto: "fotos/galeria/certificados.webp", para: "Capacitate para enseñar.",
      temas: ["Formación de instructores", "Entrega de certificado"] },
    { nombre: "Jornadas de entrenamiento", foto: "fotos/galeria/ronda.webp", para: "Vení a aprender todo sobre tu arma.",
      temas: ["Práctica en grupo", "Niveles inicial y avanzado"] }
  ],

  // foto: imagen cuadrada dentro de la carpeta "fotos". aclaracion: texto chico opcional.
  // precio: "" muestra "Consultar precio". Ej: precio: "$ 25.000"
  productos: [
    { nombre: "Remera gris",    foto: "fotos/remera-gris.webp",    precio: "", talles: ["S", "M", "L", "XL", "XXL"] },
    { nombre: "Remera negra",   foto: "fotos/remera-negra.webp",   precio: "", talles: ["S", "M", "L", "XL", "XXL"] },
    { nombre: "Pantalón negro", foto: "fotos/pantalon-negro.webp", precio: "", talles: ["S", "M", "L", "XL", "XXL"], aclaracion: "Imagen ilustrativa" },
    { nombre: "Gorra negra",    foto: "fotos/gorra-negra.webp",    precio: "", talles: ["Único"], aclaracion: "Imagen ilustrativa" }
  ],

  // wa (opcional): mensaje que se abre en WhatsApp. link y enlace (opcionales): botón a otra página.
  // r va entre comillas invertidas ` `: ahí se puede apretar Enter. Un renglón que empieza con * sale como lista.
  // Entre pregunta y pregunta va una coma: },
  preguntas: [
    { p: "Nunca hice tiro, ¿cómo puedo empezar?",
      r: `Con el curso de tiro inicial. Primero vemos las medidas de seguridad y después pasamos a la práctica en el polígono, siempre con un instructor al lado. No hace falta experiencia.`,
      wa: "Hola Beto, nunca hice tiro y quiero empezar.", boton: "Quiero empezar" },
    { p: "¿Querés adquirir tu arma de fuego?",
      r: `El primer paso obligatorio es tramitar tu Credencial de Legítimo Usuario (CLU), ya sea por primera vez o renovación. En nuestra academia te asesoramos y acompañamos en cada etapa del trámite para que lo gestiones de manera simple, rápida y segura. Escribinos y empezá hoy mismo.`,
      wa: "Hola Beto, quiero información para adquirir un arma y tramitar la CLU.", boton: "Quiero más información" },
    { p: "¿Cuáles son las formas de pago?",
      r: `El pago se coordina por WhatsApp cuando reservás tu lugar o hacés tu pedido. Consultanos qué medios de pago hay.`,
      wa: "Hola Beto, quiero consultar por las formas de pago.", boton: "Consultar formas de pago" },
    { p: "¿Realizan trámites ante el RENAR (ex ANMaC)?",
      r: `Contanos qué necesitás hacer, por ejemplo sacar o renovar la CLU, y te decimos cómo te podemos ayudar.`,
      wa: "Hola Beto, quiero consultar por un trámite ante el RENAR.", boton: "Consultar por un trámite" },
    { p: "¿Emiten certificado de los cursos? ¿Sirve para el CV?",
      r: `Sí, entregamos certificado y lo podés sumar a tu CV. Si lo necesitás para un trabajo o un trámite puntual, consultanos antes de anotarte.`,
      wa: "Hola Beto, quiero consultar por los certificados de los cursos.", boton: "Consultar por certificados" },
    { p: "Asesoramiento en trámites ante el RENAR",
      r: `¿Necesitás realizar un trámite ante el RENAR y no sabés por dónde empezar? Desde la Academia de Tiro Beto Vita te acompañamos en toda la gestión, desde el inicio hasta su presentación oficial.
Trámites que gestionamos:
* Reempadronamiento y regularización de armas de fuego no registradas.
* Tenencia de armas recibidas por herencia.
* Solicitud y renovación de portación de arma de fuego.
* Inscripción y recategorización de Sectores de Guarda (SDG).
* Certificación de idoneidad de tiro.
* Inscripción y trámites para instructores de tiro.
Contactanos para recibir asesoramiento personalizado.`,
      wa: "Hola Beto, quiero consultar por los trámites del RENAR.", boton: "Consultar" }
  ],

  // Galería: una línea por foto o video, en el orden en que se ven.
  // Foto:  { foto: "fotos/galeria/curso1.jpg", texto: "Curso de tiro inicial" },
  // forma (opcional): ancho/alto en el carrusel. Sin nada es vertical. Para fotos apaisadas: "3/2".
  // enfoque (opcional): qué parte se ve en la miniatura, de izquierda a derecha y de arriba a abajo.
  // Video: { foto: "fotos/galeria/tapa.jpg", video: "fotos/galeria/practica.mp4", texto: "Práctica" },
  galeria: [
    { foto: "fotos/galeria/tiro-avanzado.webp", texto: "Curso de tiro avanzado", forma: "2.1/1" },
    { foto: "fotos/galeria/linea-de-tiro.webp", texto: "Práctica con armas cortas", enfoque: "50% 25%" },
    { foto: "fotos/galeria/clase-poligono.webp", texto: "Explicación en el polígono antes de empezar", forma: "4/3", enfoque: "75% 50%" },
    { foto: "fotos/galeria/correccion.webp", texto: "Corrección personalizada. Foto: @federicomorenofotografia", enfoque: "50% 25%" },
    { foto: "fotos/galeria/certificados.webp", texto: "Entrega de certificados de tiro avanzado con escopeta", forma: "3/2" },
    { foto: "fotos/galeria/charla.webp", texto: "Charla de seguridad con el grupo", enfoque: "50% 72%" },
    { foto: "fotos/galeria/demostracion.webp", texto: "Demostración de postura", forma: "8/5", enfoque: "60% 50%" },
    { foto: "fotos/galeria/galeria-pistola.webp", texto: "Práctica con pistola", enfoque: "60% 30%" },
    { foto: "fotos/galeria/equipo.webp", texto: "El equipo de la academia", forma: "16/9", enfoque: "20% 50%" },
    { foto: "fotos/galeria/mantenimiento.webp", texto: "Desarme y limpieza de armas largas", enfoque: "50% 45%" },
    { foto: "fotos/galeria/rodilla.webp", texto: "Tiro con escopeta desde posición de rodilla", forma: "3/2", enfoque: "45% 50%" },
    { foto: "fotos/galeria/remera.webp", texto: "La remera de la academia, en el polígono" },
    { foto: "fotos/galeria/grupo.webp", texto: "Cierre de curso en el polígono", forma: "3/2" },
    { foto: "fotos/galeria/arma-larga.webp", texto: "Práctica con arma larga. Foto: @federicomorenofotografia", enfoque: "50% 25%" },
    { foto: "fotos/galeria/clase-teorica.webp", texto: "Clase teórica", forma: "4/3", enfoque: "55% 50%" },
    { foto: "fotos/galeria/planilla.webp", texto: "Jornada en el polígono", enfoque: "50% 30%" },
    { foto: "fotos/galeria/desplazamiento.webp", texto: "Ejercicio de desplazamiento", forma: "3/2", enfoque: "35% 50%" },
    { foto: "fotos/galeria/galeria-escopeta.webp", texto: "Práctica con escopeta", enfoque: "50% 30%" },
    { foto: "fotos/galeria/ronda.webp", texto: "Explicación al grupo", forma: "8/5", enfoque: "55% 50%" },
    { foto: "fotos/galeria/manejo-seguro.webp", texto: "Manejo seguro del arma. Foto: @federicomorenofotografia", enfoque: "50% 30%" },
    { foto: "fotos/galeria/fila.webp", texto: "Práctica en línea con armas cortas", forma: "3/2" },
    { foto: "fotos/galeria/movimiento.webp", texto: "Práctica en movimiento, con el instructor al lado" },
    { foto: "fotos/galeria/recorrido.webp", texto: "Recorrido con escopeta", forma: "3/2", enfoque: "30% 50%" },
  ],

  prensa: [
    { medio: "Diario El Día", titulo: "La academia en el diario", link: "" },
    { medio: "Tu Seguridad", titulo: "Entrevista en el episodio 5 del programa", link: "https://youtu.be/TEiBNA1f6PE" }
  ]
};
