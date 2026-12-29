// Todos los textos de la landing. Sin cifras, testimonios ni garantías.
// FEATURES = lo que Emissary ya hace (repo Emissary 1.7.0: app de escritorio para Windows, sin IA).
// Nunca prometer «sin bloqueos»: WhatsApp no lo garantiza (docs/guia-asesor.md).

export const META = {
  title: "Emissary | Tu WhatsApp responde solo, aunque estés ocupado",
  description:
    "Un bot de WhatsApp para emprendedores y uso personal: menús y respuestas que tú armas, catálogo con fotos por chat y cada contacto ordenado. Se instala en tu computador. Colombia y Latinoamérica.",
};

export const NAV = {
  links: [
    { href: "#demo", label: "Demo" },
    { href: "#funciones", label: "Funciones" },
    { href: "#cuidado", label: "Tu número" },
    { href: "#faq", label: "Preguntas" },
  ],
  cta: "Quiero probarlo",
};

export const HERO = {
  eyebrow: "Emissary · WhatsApp para emprendedores",
  title: "Tu WhatsApp responde solo, aunque estés ocupado.",
  subtitle:
    "Emissary contesta con el menú que tú armas, muestra tu catálogo con fotos, toma los pedidos y te deja cada contacto anotado. Cuando quieras atender tú, escribes y el bot se calla.",
  primary: "Quiero probarlo",
  secondary: "Escríbele al bot",
};

// Chat de ejemplo del hero (datos de prueba, el mismo flujo de la demo)
export const HERO_CHAT = {
  tag: "Ejemplo · Datos de prueba",
  business: "Antojos de Sofi",
  status: "en línea",
  messages: [
    { from: "cliente", text: "Hola, ¿tienen tortas para este sábado?" },
    { from: "bot", text: "¡Hola! 👋 Soy el asistente de *Antojos de Sofi*. ¿Qué quieres hacer?\n\n*1.* Ver la carta\n*2.* Hacer un pedido\n*3.* Horarios y domicilios\n*4.* Hablar con Sofi" },
    { from: "cliente", text: "2" },
    { from: "bot", text: "¿Qué quieres pedir? 🍰" },
  ],
  lead: { who: "Camila Rojas", what: "Torta de chocolate · sábado", when: "Nuevo contacto anotado" },
};

export const STEPS = {
  eyebrow: "Cómo funciona",
  title: "Listo en una tarde, sin saber programar.",
  items: [
    { title: "Instalas Emissary", body: "En tu computador con Windows. Le pones el nombre de tu negocio y eliges una plantilla o empiezas en blanco." },
    { title: "Vinculas tu WhatsApp", body: "Escaneas el código QR desde tu celular, como en WhatsApp Web. Tu número sigue siendo el mismo." },
    { title: "Armas tus respuestas", body: "Menú, preguntas y mensajes en un editor visual. Lo pruebas en un chat de simulación antes de activarlo." },
    { title: "Emissary atiende", body: "Responde, muestra el catálogo y anota cada contacto. Tú entras al chat cuando quieras." },
  ],
};

export const COMPARE = {
  eyebrow: "A mano o con Emissary",
  title: "Las mismas preguntas de siempre, contestadas solas.",
  head: ["", "Contestando a mano", "Con Emissary"],
  rows: [
    ["“¿Qué precio tiene?”", "Lo escribes diez veces al día", "El catálogo sale solo, con foto"],
    ["Mensajes mientras trabajas", "Se quedan en visto", "Se responden al momento"],
    ["Tomar un pedido", "Preguntas sueltas en el chat", "El bot pregunta qué, cuándo y a nombre de quién"],
    ["Tus contactos", "Perdidos entre chats", "Anotados con lo que pidieron y en qué van"],
    ["Avisar una promoción", "Uno por uno", "Lista armada por interés, sin quien pidió la baja"],
    ["Cuando quieres atender tú", "Siempre eres tú", "Escribes y el bot se calla en ese chat"],
  ],
};

export const PAIN = {
  eyebrow: "Si vendes por WhatsApp, esto te suena",
  title: "Tu negocio cabe en tu celular, pero tu tiempo no.",
  items: [
    { title: "Las mismas preguntas", body: "Precio, horario, domicilios. Las respondes todo el día y te quitan tiempo para producir y vender." },
    { title: "Clientes que se enfrían", body: "Si tardas en contestar, preguntan en otro lado y el pedido se va." },
    { title: "Pedidos regados", body: "Lo que pidió cada quien, para cuándo y a nombre de quién queda perdido en el chat." },
    { title: "Contactos que no vuelves a escribir", body: "Te escribieron una vez y no tienes cómo saber quién estaba interesado en qué." },
  ],
};

export const DEMO = {
  eyebrow: "Pruébalo aquí mismo",
  title: "Así funciona Emissary.",
  body: "Escríbele al bot en el simulador, cambia sus mensajes y mira cómo cada pedido queda anotado en tus contactos.",
  badge: "Datos de prueba",
  note: "Negocio, clientes y precios ficticios, solo para mostrar cómo funciona.",
};

export const FEATURES = {
  eyebrow: "Funciones",
  title: "Lo que necesita un negocio que vende por chat.",
  items: [
    { icon: "Workflow", title: "Editor visual de respuestas", body: "Armas el menú y las preguntas con bloques, sin programar. Deshacer, rehacer y un revisor que te avisa si algo quedó suelto." },
    { icon: "MessageSquareText", title: "Simulador antes de activar", body: "Pruebas el bot en un chat de práctica y ves exactamente lo que va a recibir tu cliente." },
    { icon: "ShoppingBag", title: "Catálogo con fotos", body: "Productos con versiones, precios y promoción. El bot envía la foto con el detalle. Lo importas desde Excel o lo traes de tu página web." },
    { icon: "Hand", title: "Tú tomas el chat cuando quieras", body: "Si respondes en una conversación, el bot deja de contestar ahí. Lo devuelves al bot con un clic." },
    { icon: "Users", title: "Contactos por etapa", body: "Nuevo, cotizando, negociación, cerrado o perdido, con lo que te pidieron y tus notas. Se exportan a Excel." },
    { icon: "Send", title: "Difusiones con cuidado", body: "Listas por etapa, interés o días sin contacto. Quien responde «BAJA» sale solo de todas las listas." },
    { icon: "LayoutDashboard", title: "Resumen de tu atención", body: "Mensajes por día, contactos nuevos y quién está pidiendo hablar contigo." },
    { icon: "HardDrive", title: "Tus datos en tu computador", body: "Conversaciones y contactos se guardan en tu equipo, con copia de seguridad, contraseña si la quieres y usuarios para quien te ayude." },
  ],
};

// Cómo cuida Emissary el número (docs/guia-asesor.md). Sin promesas de que nunca lo bloqueen.
export const CARE = {
  eyebrow: "Tu número",
  title: "Hecho para cuidar tu WhatsApp.",
  body: "Ningún programa puede garantizar que WhatsApp no bloquee un número. Por eso Emissary trabaja como lo haría una persona y te guía para usarlo bien.",
  items: [
    "Responde solo a quien te escribe primero",
    "Espera unos segundos y muestra «escribiendo…» antes de contestar",
    "Si escribes tú en un chat, el bot se calla ahí",
    "Las difusiones las envías tú desde WhatsApp Business",
    "La baja es automática cuando alguien escribe «BAJA»",
    "Te avisa si vas muy seguido con las difusiones",
    "Los envíos masivos vienen apagados",
    "Incluye una guía con las buenas prácticas",
  ],
};

export const AUDIENCE = {
  eyebrow: "Para quién",
  title: "Para el que atiende su negocio desde su propio WhatsApp.",
  items: [
    { title: "Emprendedores", body: "Repostería, comida, ropa, belleza o servicios: todo el que vende por chat y no da abasto con los mensajes." },
    { title: "Asesores independientes", body: "Vendedores de vehículos, seguros o finca raíz que atienden desde su número y necesitan saber quién está interesado." },
    { title: "Negocios pequeños", body: "Restaurantes y tiendas de barrio que quieren su carta y sus horarios respondidos solos." },
  ],
};

export const FAQ = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que nos suelen preguntar.",
  items: [
    { q: "¿Necesito saber programar?", a: "No. Eliges una plantilla, cambias los textos en el editor y lo pruebas en el simulador antes de activarlo." },
    { q: "¿Usa inteligencia artificial?", a: "No. Responde con el menú y las preguntas que tú armas, así sabes siempre qué va a decir. Si necesitas un agente con IA para tu empresa, mira Orbix." },
    { q: "¿Tengo que dejar el computador encendido?", a: "Sí. Emissary se instala en tu computador con Windows y responde mientras esté encendido y con internet. Puede arrancar solo al prender el equipo." },
    { q: "¿Me pueden bloquear el número?", a: "Nadie puede garantizar que no. Emissary responde solo a quien te escribe, se demora como una persona y deja las difusiones en tus manos para reducir ese riesgo, y te damos una guía de buenas prácticas." },
    { q: "¿Sigo usando WhatsApp en mi celular?", a: "Sí. Emissary se vincula como un dispositivo más. Puedes escribir desde el celular o desde Emissary y el bot se calla en ese chat." },
    { q: "¿Cuánto cuesta?", a: "Escríbenos y te contamos cómo empezar. Te respondemos en menos de 24 horas." },
  ],
};

export const FINAL = {
  title: "Deja que tu WhatsApp conteste lo de siempre.",
  body: "Cuéntanos qué vendes y te mostramos Emissary con tu menú y tu catálogo.",
};

export const DEMO_FORM = {
  title: "Quiero probar Emissary",
  subtitle: "Te mostramos Emissary con tu menú y tu catálogo",
  close: "Cerrar",
  fields: { firstname: "Nombre", lastname: "Apellido", business: "Negocio o actividad", type: "¿Qué haces?", phone: "WhatsApp", email: "Correo", message: "¿Qué te preguntan más por WhatsApp?" },
  placeholders: { business: "Antojos de Sofi", message: "Ej.: todo el día me preguntan precios y horarios de domicilio." },
  types: { emprendedor: "Emprendedor o negocio propio", asesor: "Asesor o vendedor independiente", negocio: "Restaurante o tienda", otro: "Otro" },
  errors: { missing: "Revisa estos campos", server: "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp." },
  submit: "Enviar solicitud",
  sending: "Enviando",
  sendingTitle: "Enviando tu solicitud…",
  footnote: "Respondemos en menos de 24 horas",
  sent: { badge: "Correo enviado", title: "¡Listo, {name}!", body: "Recibimos tu solicitud. Te escribimos en menos de 24 horas para mostrarte Emissary.", spam: "Te enviamos una confirmación a tu correo. Si no la ves en unos minutos, revisa Spam o Promociones y márcala como «No es spam» para no perder nuestra respuesta.", whatsapp: "¿Prefieres hablar ya? Escríbenos por WhatsApp" },
};

export const FOOTER = {
  by: "by Vyntra Orbit",
  privacy: "Política de tratamiento de datos",
  whatsappAria: "Escríbenos por WhatsApp",
};
