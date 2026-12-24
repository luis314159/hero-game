/** The thread that ties the missions together: a short scene before and after each one. */
export type Speaker = "luis" | "fany" | "adela" | "yuuki" | "jupy" | "jaleita" | "lobito" | "nahual" | "alien" | "payaso" | "pc" | "robo" | "narrador";
export type Line = [Speaker, string];

export const SPEAKERS: Record<Speaker, { name: string; emoji?: string }> = {
  luis: { name: "Luis" }, fany: { name: "Fany" }, adela: { name: "Adela, la mensa" },
  yuuki: { name: "Yuuki" }, jupy: { name: "Jupy" }, jaleita: { name: "Jaleita" }, lobito: { name: "Lobito" },
  nahual: { name: "El Nahual", emoji: "👹" }, alien: { name: "Alien", emoji: "👽" },
  payaso: { name: "El Payaso", emoji: "🤡" }, pc: { name: "La Máquina", emoji: "🤖" },
  robo: { name: "El Robo-Nahual", emoji: "🐺" },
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
  22: {
    intro: [["narrador", "Tanto festejo cansa. Esa noche Luis se quedó dormido con los tenis puestos…"], ["luis", "¿Por qué el pasto está arriba?"], ["adela", "Porque estás de cabeza, menso."]],
    outro: [["luis", "¡Soñé que corría por el techo!"], ["fany", "Por eso no hay que cenar tan tarde."]],
  },
  23: {
    intro: [["fany", "Se me cayó la gorra a la laguna."], ["luis", "¿Cuál?"], ["fany", "LA gorra."], ["luis", "…Voy."]],
    outro: [["luis", "*glu* Aquí está. *glu*"], ["fany", "¡Mi gorra! ❤ Oye, hueles a pescado."]],
  },
  24: {
    intro: [["fany", "Escogí la película: «El Ataque del Tamal Gigante»."], ["luis", "¿Está buena?"], ["fany", "Malísima. Por eso."]],
    outro: [["luis", "Una estrella de cinco."], ["fany", "¿Entonces vemos la segunda parte?"], ["luis", "Obvio."]],
  },
  25: {
    intro: [["pc", "Entrenando modelo: 1% … quedan 9 000 horas."], ["luis", "Ah no. Me meto y lo arreglo a mano."]],
    outro: [["pc", "100%. La pérdida bajó a cero."], ["luis", "Y yo bajé tres kilos. Aquí adentro hace 80 grados."]],
  },
  26: {
    intro: [["narrador", "La pesadilla de todo ingeniero: el examen es HOY."], ["luis", "¿No era la próxima semana?"], ["adela", "Suerte, mensito."]],
    outro: [["narrador", "Calificación: 10."], ["luis", "La última pregunta estaba regalada. ❤"]],
  },
  27: {
    intro: [["yuuki", "¡Guau!"], ["jupy", "¡Auuu!"], ["luis", "Manada, ¿listos para jalar? ¿Qué es ese ruido allá arriba?…"], ["lobito", "*corre sin esperar*"]],
    outro: [["luis", "¡Le ganamos a la avalancha!"], ["jaleita", "*se sacude toda la nieve encima de Luis*"]],
  },
  28: {
    intro: [["adela", "Se me fue el papalote."], ["luis", "Compra otro."], ["adela", "Tarde. Ya te amarré al hilo."]],
    outro: [["adela", "¡Volaste bien bonito!"], ["luis", "Ya bájame."], ["adela", "Al ratito."]],
  },
  29: {
    intro: [["robo", "NAHUAL 2.0. AHORA CON WIFI."], ["luis", "Me perseguiste dos veces. Ahora te persigo yo."], ["robo", "ERROR. ESO NO ESTABA EN EL PLAN."]],
    outro: [["robo", "BATERÍA… BAJA… auch."], ["luis", "Se acabó. Ahora sí, tengo una cita."]],
  },
  30: {
    intro: [["narrador", "Sin monstruos, sin prisa, sin reloj. Solo una tarde bonita."], ["fany", "¿A dónde vamos?"], ["luis", "A caminar. El lugar es lo de menos."]],
    outro: [["fany", "¿Y si nos quedamos otro ratito?"], ["luis", "Todos los ratitos que quieras, chaparrita. 🌷"], ["narrador", "Fin. (Ahora sí.)"]],
  },
  31: {
    intro: [["adela", "¿Alguien ha visto mis llaves? ¿Y mi celular? ¿Y mis lentes?"], ["luis", "Los lentes los traes puestos."], ["adela", "¡LOS OTROS! Lobito, ven. Tú sí me quieres."], ["lobito", "*snif snif* ¡Woof!"]],
    outro: [["adela", "¡Las encontramos! Lobito, eres mi favorito."], ["luis", "¿Y yo?"], ["adela", "Tú no encontraste nada, menso."]],
  },
  32: {
    intro: [["fany", "Llegó un pedido grande para Ithza. ¡Qué emoción!"], ["luis", "¿Para cuándo?"], ["fany", "Para hace cinco minutos."], ["luis", "…Te detengo la puerta."]],
    outro: [["fany", "¡Todo entregado! Ithza no falla."], ["luis", "Estoy orgulloso de ti, jefa. ❤"], ["fany", "Acaba de llegar otro pedido. Es del doble."]],
  },
  33: {
    intro: [["luis", "Un espresso y un taco, por favor."], ["narrador", "Nadie leyó la letra chiquita del menú. Ni la grandota."]],
    outro: [["luis", "Rompí cuatro muros y cupe en una coladera."], ["fany", "¿Y pagaste el taco?"], ["luis", "…"]],
  },
  34: {
    intro: [["luis", "Yuuki, no te metas ahí. Yuuki. YUUKI."], ["yuuki", "¡Guau!"], ["narrador", "¡PUM!"]],
    outro: [["yuuki", "*aterriza con estilo*"], ["luis", "Casi me da un infarto."], ["yuuki", "*quiere otra vez*"]],
  },
  35: {
    intro: [["narrador", "Lunes. 6:00 a. m. Suena la alarma."], ["luis", "Cinco minutitos más…"], ["narrador", "Y el tiempo, por una vez, le hizo caso."]],
    outro: [["luis", "¡Llegué puntual!"], ["adela", "Hoy es día festivo."], ["luis", "…"]],
  },
  36: {
    intro: [["fany", "¡Se fue la luz! ¿Quién trae lámpara?"], ["jupy", "¡GUAU!"], ["luis", "¿Vieron eso? ¡Cuando ladra, alumbra!"]],
    outro: [["narrador", "Jupy llegó hasta el interruptor y lo apretó con la nariz."], ["fany", "¡Mi lamparita con patas!"], ["jupy", "*colita feliz*"]],
  },
  37: {
    intro: [["luis", "Yo me encargo del carbón. Soy ingeniero."], ["adela", "La última vez incendiaste el toldo."], ["luis", "Detalles."]],
    outro: [["fany", "¿Y la carne?"], ["luis", "Se me olvidó ponerla."], ["lobito", "*eructo* …woof."]],
  },
  38: {
    intro: [["adela", "Le hice una mejora a tu control. 😇"], ["luis", "¿Qué mejora?"], ["adela", "Ya verás. O no verás. Jijiji."]],
    outro: [["luis", "Lo pasé al revés y con los ojos cerrados."], ["adela", "Mentiroso. Te grabé."]],
  },
  39: {
    intro: [["jaleita", "*mira su sombra*"], ["narrador", "La sombra la miró de regreso. Y empezó a correr."]],
    outro: [["jaleita", "*le enseña la lengua a la sombra*"], ["luis", "¿A quién le ladras, bonita?"], ["narrador", "La sombra movió la cola. Solo quería jugar."]],
  },
  40: {
    intro: [["fany", "Es Nochebuena. ¡Vamos a pedir posada!"], ["adela", "Yo quiero la piñata."], ["luis", "En el nombre del cielo… ¡todos juntos!"]],
    outro: [["narrador", "Detrás de la última puerta había un pesebre, y con eso bastaba."], ["fany", "Feliz Navidad, amor. ❤"], ["adela", "Feliz Navidad, menso."], ["luis", "Feliz Navidad, familia. ¡Viva Cristo Rey!"]],
  },
};
