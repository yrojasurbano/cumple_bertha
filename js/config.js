/* =====================================================================
   CONFIGURACIÓN — este es el único archivo que necesitas editar.
   Respeta las comillas y las comas.
   ===================================================================== */
window.CONFIG = {
  nombre: "Bertha",

  // Texto libre, por ejemplo "15 de marzo". Si lo dejas vacío no se muestra.
  fecha: "",

  subtitulo: "De parte de todo tu equipo de Geomática 💗",

  portada: {
    titulo: "Tienes una sorpresa",
    texto: "El equipo de Geomática preparó algo muy especial para ti. Sube el volumen y ábrela.",
    boton: "Abrir sorpresa"
  },

  musica: {
    // Si el archivo no existe, se toca "Feliz cumpleaños" generado en el navegador.
    archivo: "assets/audio/cancion.mp3",
    volumen: 0.6 // de 0 a 1
  },

  // Fotos de la galería, en el orden en que se muestran. Puedes añadir o quitar líneas.
  // Horizontales y verticales se acomodan solas. "alt" describe la imagen para lectores de pantalla.
  fotos: [
    { src: "assets/img/foto1.jpg", pie: "¡Feliz cumpleaños!", alt: "Grupo en la oficina con un globo de cumpleaños y regalos" },
    { src: "assets/img/foto2.jpg", pie: "Flores y globos", alt: "Compañeras posando con un ramo de flores y globos" },
    { src: "assets/img/foto3.jpg", pie: "Momentos que se celebran", alt: "Cinco compañeras sonriendo con flores y globos" },
    { src: "assets/img/foto4.jpg", pie: "El pastel", alt: "Dos compañeras cortando juntas un pastel" },
    { src: "assets/img/foto5.jpg", pie: "Noche criolla", alt: "Grupo posando de pie frente al cartel de una noche criolla" },
    { src: "assets/img/foto6.jpg", pie: "Juntos en cada evento", alt: "Grupo posando en un evento cultural frente a una pantalla" },
    { src: "assets/img/foto7.jpg", pie: "Buena mesa, buena compañía", alt: "Grupo alrededor de una mesa larga en un restaurante" },
    { src: "assets/img/foto8.jpg", pie: "Sonrisas que iluminan", alt: "Grupo sonriendo alrededor de una mesa durante un almuerzo" },
    { src: "assets/img/foto9.jpg", pie: "De paseo", alt: "Grupo reunido junto a un árbol en la calle" },
    { src: "assets/img/foto10.jpg", pie: "El gran equipo", alt: "Foto grupal numerosa al aire libre con chalecos morados" },
    { src: "assets/img/foto11.jpg", pie: "Siempre con la palabra justa", alt: "Una compañera habla con micrófono ante el público de un auditorio" }
  ],

  velas: 5, // entre 1 y 7

  deseos: [
    { icono: "🌷", titulo: "Salud", texto: "Te deseamos un año con el cuerpo y el corazón fuertes y en calma." },
    { icono: "✨", titulo: "Sueños", texto: "Que cada meta que guardas encuentre su momento. Cuenta con nosotros." },
    { icono: "💞", titulo: "Amor", texto: "Que nunca te falten abrazos sinceros ni personas que te acompañen." },
    { icono: "🌞", titulo: "Alegría", texto: "Que sigamos compartiendo risas, incluso en los días de más trabajo." }
  ],

  // Frases cortas que aparecen flotando por la pantalla.
  mensajesFlotantes: [
    "¡Que seas muy feliz!",
    "Tu equipo te quiere mucho 💕",
    "Un año lleno de luz ✨",
    "¡Feliz día de parte de Geomática! 🗺️",
    "Abrazo gigante 🤗",
    "Que se cumplan tus sueños 🌟"
  ],

  carta: {
    saludo: "Querida Bertha:",
    parrafos: [
      "Hoy hacemos una pausa entre mapas y capas para decirte lo importante que eres para nosotros. Tu forma de estar, de escuchar y de sonreír hace mejores los días de todo el equipo.",
      "Deseamos que este nuevo año de vida llegue con calma cuando la necesites, con aventuras cuando las busques y con muchísimas razones para celebrar.",
      "Gracias por compartir el camino con nosotros. ¡Feliz cumpleaños!"
    ],
    firma: "Con cariño, todo el equipo de la División de Geomática de la Oficina Técnica de Informática (OTIN) 💗"
  },

  cierre: {
    titulo: "Gracias por celebrar",
    texto: "Que la alegría de hoy te acompañe todo el año. Un abrazo de todo el equipo de Geomática.",
    boton: "Celebrar otra vez"
  }
};
