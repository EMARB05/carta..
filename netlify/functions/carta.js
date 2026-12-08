exports.handler = async function () {
  // 29 de enero de 2027 a las 23:00:00 hora de Perú (UTC-5)
  // En formato UTC equivale al 30 de enero de 2027 a las 04:00:00Z
  const fechaApertura = new Date("2026-12-29T23:00:00-05:00").getTime();
  const ahora = Date.now(); // Hora real del servidor de Netlify

  if (ahora < fechaApertura) {
    return {
      statusCode: 403,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        abierta: false,
        faltanMs: fechaApertura - ahora
      })
    };
  }

  // Cuando ya pasó la hora, devuelve el HTML de tus párrafos
  const parrafos = `
    <p>Hola, esta talvez sea la última cartita que te escribe este hombre enamorado que aún no descubre al 100% lo que es amar, siempre pensé q el amor era como en las novelas o los cuentos que leía de pequeño el príncipe busca a su princesa se enamoran se casan tienen hijos y viven felices x siempre, lo curioso es pq el ser humano creó esa historias o q se les pasó por la cabeza al crear esas historias un claro ejemplo podría ser la bella y la bestia, te suena?, un hombre que tuvo una maldición y quedó transformado en una bestia literalmente y que vivió solo muchos años, hasta q un dia conoció a Bella, ella al principio le tenía miedo x su aspecto, ella lo va conociendo y se da cuenta q es amable paciente y generoso y transforma ese miedo en cariño, bueno y el final de la historia supongo q ya lo sabes y sino míralo jsjsjs, en conclusión siento q deja un bonito mensaje, la verdadera belleza está en el interior y no en las apariencias, y entonces mi respuesta final al porque me gustas, sería que me enamoré de vos por tu belleza interior, puedes estar desarreglada o bien presentable y siempre me parecerás la chica más hermosa de todas,</p>
    <p>pero si fuese un ciego y no te pudiese ver, estoy seguro que sentiría lo mismo que hasta hoy siento x tí ya que lo q más importa es tú belleza interior,</p>
    <p>me encanta cuando te ríes, me encanta escuchar tu voz, me gusta pasar el rato en llamada pq sé q ahí encuentro esa paz que tanto busco y q no hay en ningún otro lugar, vos ve sus defectos pero yo veo detalles, cosas secundarias que no cambian en nada lo increíble q sos para mí, hace más de 2 años no estaba seguro si lo q sentía era amor, pero hoy si lo sé, lo q aún me falta por aprender es saber amar y como aprendo a amarte si no podemos estar juntos, como podré decirte todos los días que me gustas y q nunca dejaré de amarte si no me lo permites..?</p>
    <p>Sé de tus miedos, sé que piensas q a futuro me voy aburrir o q te cambiaré por otra persona, pero si no lo hize hasta ahora pq tendría q cambiar a la mujer más maravillosa que he conocido?, no es q seas complicada, es que sientes muy profundo y te proteges para no sufrir. Déjame estar a tu lado para cuidar ese corazón, no quiero ser un miedo más en tu vida, quiero ser tu tranquilidad 😸, aceptas dejar tus miedos y confiar en mí para estar juntos y mantenernos juntos hasta que llegue el día en q nos reencontremos y sigamos escribiendo nuestra propia historia de amor?</p>
  `;

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      abierta: true,
      contenido: parrafos
    })
  };
};