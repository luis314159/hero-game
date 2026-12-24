/** The thread that ties the missions together: a short scene before and after each one. */
export type Speaker = "luis" | "fany" | "adela" | "yuuki" | "jupy" | "jaleita" | "lobito" | "nahual" | "alien" | "payaso" | "pc" | "narrador";
export type Line = [Speaker, string];

export const SPEAKERS: Record<Speaker, { name: string; emoji?: string }> = {
  luis: { name: "Luis" }, fany: { name: "Fany" }, adela: { name: "Adela, la mensa" },
  yuuki: { name: "Yuuki" }, jupy: { name: "Jupy" }, jaleita: { name: "Jaleita" }, lobito: { name: "Lobito" },
  nahual: { name: "El Nahual", emoji: "👹" }, alien: { name: "Alien", emoji: "👽" },
  payaso: { name: "El Payaso", emoji: "🤡" }, pc: { name: "La Máquina", emoji: "🤖" },
  narrador: { name: "Narrador", emoji: "📖" },
};

/** Keyed by level id. */
export const STORY: Record<number, { intro: Line[]; outro: Line[] }> = {
  1: {
    intro: [["narrador", "Amanece en la sierra. Luis deja el Civic al pie de la cumbre."], ["fany", "Te esperamos arriba. ¡Y no tardes, que me da frío!"], ["luis", "En el nombre de Dios… ¡vámonos!"]],
    outro: [["yuuki", "¡Guau! ¡Guau!"], ["luis", "¡Yuuki! Uno de la manada. Faltan tres."]],
  },
  2: {
    intro: [["luis", "Jupy, Jaleita y Lobito andan sueltos. Toca cruzar el desierto."], ["yuuki", "*jadea* 🥵"], ["luis", "Sí, ya sé. Sin sacrificio no hay gloria."]],
    outro: [["luis", "Puro polvo… pero encontré huellas rumbo al mar."]],
  },
  3: {
    intro: [["narrador", "Las olas rugen y las tablas no se quedan quietas."], ["luis", "Si Pedro caminó sobre el agua, yo brinco sobre ella."]],
    outro: [["luis", "Empapado, pero vivo. Se oye un ladrido en el valle."]],
  },
  4: {
    intro: [["jupy", "¡Auuu!"], ["luis", "¡Es Jupy! Aguanta, chaparro, el suelo se está cayendo."]],
    outro: [["jupy", "*cola a mil por hora*"], ["luis", "Dos de cuatro. ¡Al monte!"]],
  },
  5: {
    intro: [["luis", "Nieve, espinas y de todo junto. Que venga lo que venga."]],
    outro: [["fany", "Amor, ¿ya vienes? Te extraño."], ["luis", "Voy por el Civic. Llego volando."], ["narrador", "No sabía cuánta razón tenía…"]],
  },
  6: {
    intro: [["luis", "Mi nave blanca. Placa HERO. Abróchense."], ["narrador", "Primera parada: la laguna."]],
    outro: [["luis", "Ni un rayón. Bueno… casi."]],
  },
  7: {
    intro: [["luis", "Antes de seguir, una rolita."], ["adela", "Ay no, ¿otra vez la guitarra?"], ["luis", "Silencio, mensa. El público me pide."]],
    outro: [["adela", "…Bueno, sí sonó bien. Poquito."]],
  },
  17: {
    intro: [["luis", "Luces, neón… ¿alguien dijo TECTONIK?"], ["adela", "Si bailas eso, no te conozco."]],
    outro: [["luis", "Todavía lo traigo. 😎"], ["adela", "Borrando el video en 3, 2, 1…"]],
  },
  8: {
    intro: [["lobito", "¡Woof!"], ["luis", "Lobito se metió al gym. Hoy toca pierna."]],
    outro: [["luis", "¡Tres de cuatro! Y con camisetita y todo, qué elegancia."]],
  },
  9: {
    intro: [["fany", "Ten cuidado, ya está oscureciendo."], ["luis", "Tranquila. Voy rezando y manejando."]],
    outro: [["luis", "¿Y esos ojos rojos en el bosque?…"], ["nahual", "Grrrr…"]],
  },
  13: {
    intro: [["nahual", "Huelo a perrita golden…"], ["luis", "A Jaleita no la tocas. ¡Jaleita, corre conmigo!"]],
    outro: [["jaleita", "*lengüetazo*"], ["luis", "¡La manada completa! Pero el Nahual va a volver."]],
  },
  10: {
    intro: [["fany", "Se me ponchó la Fit. Es de noche y no se ve NADA."], ["luis", "No te muevas. Voy por ti."], ["fany", "¿A dónde me voy a mover, si está ponchada?"]],
    outro: [["fany", "¡Mi héroe! ❤"], ["luis", "Súbete, chaparrita."], ["nahual", "GRRRAAAA"]],
  },
  18: {
    intro: [["fany", "Dime que eso no es un nahual GIGANTE."], ["luis", "No voltees. Solo corre."], ["fany", "¡Eso no me tranquiliza!"]],
    outro: [["nahual", "*tropieza* …auch."], ["fany", "Para calmarme quiero ver aliens."], ["luis", "Lo que tú digas, mi vida."]],
  },
  11: {
    intro: [["fany", "¡Aliens! ¿Sí van a salir?"], ["luis", "Con fe, todo. Ojos al cielo."]],
    outro: [["alien", "Bip bop. Carrera. Tú. Yo. 🏁"], ["fany", "¡Acepta, acepta!"]],
  },
  19: {
    intro: [["alien", "Si gano, me quedo tu Civic."], ["luis", "Ni en tu planeta."], ["fany", "¿El Civic… vuela?"], ["luis", "Desde hoy, sí."]],
    outro: [["alien", "Bip… revancha… bop."], ["adela", "Oigan, yo me fui al mirador y ya no sé regresar."]],
  },
  16: {
    intro: [["adela", "Está precioso aquí en las barrancas. Pero estoy PERDIDA."], ["luis", "Cómo no, mensa. Voy."]],
    outro: [["adela", "Tardaste."], ["luis", "De nada, ¿eh?"], ["adela", "…Gracias. No le digas a nadie que te abracé."]],
  },
  14: {
    intro: [["payaso", "Fany se queda a ver la función. 🎪"], ["fany", "¡Sácame de aquí, los payasos NO!"], ["luis", "Aguanta, ya voy."]],
    outro: [["fany", "Nunca más un circo."], ["luis", "Prometido. Mejor nos vamos a la luna."]],
  },
  12: {
    intro: [["luis", "Un pequeño paso para el hombre…"], ["adela", "Ya, camínale."]],
    outro: [["narrador", "Desde arriba vieron una ciudad de luces que todavía no existe."]],
  },
  20: {
    intro: [["narrador", "Año 2099. Drones, neón y lluvia."], ["luis", "Aquí la IA hace todo… menos rezar."]],
    outro: [["pc", "Intruso detectado. Iniciando La Matriz."], ["luis", "Perfecto. Soy ingeniero."]],
  },
  21: {
    intro: [["pc", "No puedes depurarme."], ["luis", "Mírame. Con café, Monster y Claude tokens."]],
    outro: [["pc", "Error 0: la fe no se puede compilar."], ["narrador", "Luis vuelve a casa. Pero el cielo se pone muy negro…"]],
  },
  15: {
    intro: [["nahual", "¡Ahora sí, todos juntos me los como!"], ["fany", "No estás solo."], ["adela", "Ni modo, te ayudo."], ["yuuki", "¡Guau!"], ["luis", "Familia: a correr hasta la cima. ¡Viva Cristo Rey!"]],
    outro: [["narrador", "La tormenta se rindió antes que ellos."], ["fany", "Lo lograste."], ["luis", "Lo logramos. ¡A festejar!"]],
  },
};
