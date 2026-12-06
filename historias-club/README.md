# Historias Club (canal de YouTube en español)

Segundo canal del proyecto. Comparte este repo con Culture With Data (engine/, specs/, videos/ en la raíz),
pero todo lo propio del canal vive en historias-club/ (repo) y en historias-club/ (docs del proyecto de claude.ai).
Los docs de Culture With Data quedan donde estaban (raíz del proyecto y cartoon-engine/publishing.md): no mezclar.
El motor (engine/) es compartido; si se cambia algo para este canal, no romper los specs de Culture With Data.

- Nombre: **Historias Club** · banner: "¡No vas a creer el final!" (branding/banner.png 2560x1440, avatar.png 800x800,
  generados con `node branding/brand.js ../../engine/scene/lib.js` + captura con Playwright).
- Personaje: pibe con buzo naranja ('#ff8a3d'), jeans ('#2b3a67'), auriculares rojos y celular (ver host() en brand.js).
- Idioma de los videos: español latino. Voz: **Gemini "Orus"** (elegida por el usuario el 2026-11-29; Kokoro em_alex
  sonaba robótica). Usa la clave de Google del usuario: pedirla en cada sesión nueva y guardarla en ~/.config/hc/google_key,
  nunca en el repo (es público). Ver PROMPT.md sección 1.
- Formato: shorts de 90 s o más, animados según la historia.
- Géneros elegidos por el usuario: secretos y traiciones, misterio/miedo, mafias de antes, traiciones de altos mandos en guerras.
- Historias de Reddit: contarlas con palabras propias y nombres cambiados, nunca copiar el post.
- Descripción del canal: "Historias reales e increíbles... siempre con un final que no vas a ver venir" (ver chat 2026-11-29).

## Historias usadas (no repetir)
| # | Fecha | Historia | Título | Archivos | Vistas |
|---|-------|----------|--------|----------|--------|
| 1 | 2026-11-29 | Garbo / Joan Pujol García, el doble agente que engañó a Hitler | El espía que engañó a Hitler… y Hitler lo premió 🕵️ | videos/garbo-1080p.mp4 (106 s), specs/garbo.py | subido por el usuario (2026-11-30) |
| 2 | 2026-11-29 | La mujer que vivió un año en el ropero de un desconocido (Fukuoka, Japón, 2008) | Alguien vivía en su casa… y él no lo sabía 😱 | videos/ropero-1080p.mp4 (100 s), specs/ropero.py | subido por el usuario (2026-11-30) |
| 3 | 2026-11-30 | Tadamasa Goto, el jefe de la yakuza que cambió secretos por un hígado (FBI, UCLA 2001) y terminó monje budista | El jefe yakuza que cambió secretos por un hígado 🕵️ | videos/goto-1080p.mp4 (102 s), specs/goto.py | listo — lo sube el usuario (recordatorio 2026-11-30 20:15) |
| 4 | 2026-12-01 | Victor Lustig, el estafador que vendió la Torre Eiffel (París 1925) y después estafó a Al Capone; murió preso en 1947 | (solo TikTok) | videos/lustig-1080p.mp4 (122 s), specs/lustig.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-01 08:15) |
| 5 | 2026-12-01 | "Cicerón" / Elyesa Bazna, el mayordomo del embajador británico en Ankara que le vendió secretos a los nazis (1943-44) y cobró con libras falsas de la Operación Bernhard (Sachsenhausen) | (solo TikTok) | videos/cicero-1080p.mp4 (112 s), specs/cicero.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-01 20:15) |
| 6 | 2026-12-02 | D. B. Cooper: secuestró el vuelo 305 (Portland 1971), saltó en paracaídas con US$200.000 y nunca lo encontraron; en 1980 un niño halló US$5.800 podridos en el río Columbia; "D. B." fue un error de un periodista | (solo TikTok) | videos/cooper-1080p.mp4 (117 s), specs/cooper.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-02 08:15) |
| 7 | 2026-12-02 | La caída de Al Capone (1931): no fue Eliot Ness — el agente de impuestos Frank Wilson encontró un cuaderno de cuentas («Frank pagó $17.500 por Al»), el contador de Capone declaró, el agente Mike Malone vivió casi 2 años infiltrado en la habitación 724 del hotel Lexington y el juez cambió el jurado sobornado; 11 años, Alcatraz, murió en 1947 | (solo TikTok) | videos/capone-1080p.mp4 (125 s), specs/capone.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-02 20:15) |
| 8 | 2026-12-03 | El paso Diátlov (Urales, 1-2 feb 1959): nueve excursionistas cortaron su carpa desde adentro y huyeron sin botas a -25 °C; huesos rotos "como en un choque de auto" sin heridas por fuera, rastros de radiación, caso cerrado por "una fuerza natural irresistible"; en 2021 Gaume y Puzrin (EPFL / ETH Zúrich) lo explicaron con una avalancha de placa demorada usando el código de la nieve de "Frozen" (Disney) y pruebas de choque de GM de los 70 | (solo TikTok) | videos/dyatlov-1080p.mp4 (130 s), specs/dyatlov.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-03 08:15) |
| 9 | 2026-12-03 | Frank Abagnale ("Atrápame si puedes"): decía que entre los 16 y 21 años fue piloto de Pan Am, médico en Georgia, abogado en Luisiana y cobró US$2,5 millones en cheques falsos; en 2020 el investigador Alan C. Logan halló en los archivos de Nueva York que fue el recluso n.º 25367 de Great Meadow del 26-07-1965 al 24-12-1968 (justo esos años); su caso federal: 10 cheques, < US$1.500; lo real: piloto falso de TWA (Baton Rouge 1969), ~3 meses preso en Francia; en 2002 admitió "médico y abogado unos días"; él niega haber mentido; hace de policía francés en la película | (solo TikTok) | videos/abagnale-1080p.mp4 (103 s), specs/abagnale.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-03 20:15) |
| 10 | 2026-12-04 | La fuga de Alcatraz (11-12 jun 1962): Frank Morris y los hermanos John y Clarence Anglin (ladrones de bancos) cavaron con cucharas afiladas y un taladro hecho con un motor de aspiradora, taparon los agujeros con rejillas de cartón, dejaron cabezas falsas (jabón, papel higiénico, pelo real) y se fueron en una balsa de 50 impermeables inflada con un acordeón; Allen West no pudo sacar su rejilla; aparecieron un remo y fotos de la familia cerca de la isla Ángel; el FBI concluyó que se ahogaron; Alcatraz cerró en 1963; en 2013 llegó a la policía de San Francisco una carta firmada "John Anglin" (83 años, cáncer, "todos lo logramos esa noche, pero apenas", pedía 1 año de cárcel y médico); FBI (huellas, ADN, letra): inconcluso; foto de Brasil 1975 nunca confirmada; caso abierto (US Marshals) | (solo TikTok) | videos/alcatraz-1080p.mp4 (105 s), specs/alcatraz.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-04 08:15) |
| 11 | 2026-12-04 | El robo de la Mona Lisa (París, lunes 21-08-1911, Louvre cerrado): Vincenzo Peruggia, ex empleado italiano que había ayudado a armar su vitrina, entró con bata blanca de obrero, la descolgó de sus 4 ganchos, le sacó el marco en una escalera de servicio y un plomero le abrió la puerta creyéndolo empleado; nadie lo notó hasta el día siguiente (un pintor que iba a copiarla; los guardias creían que la estaban fotografiando); el Louvre cerró una semana y al reabrir la gente hacía fila para ver la pared vacía; arrestaron a Apollinaire e interrogaron a Picasso; su huella quedó en el vidrio y estaba en los archivos policiales (arresto de 1909) pero nadie la comparó; un detective lo interrogó en su habitación y escribió su informe apoyado en la mesa debajo de la cual estaba escondida; en dic. 1913 le escribió al comerciante Alfredo Geri (Florencia) firmando "Leonardo", Giovanni Poggi (Uffizi) la autenticó y lo arrestaron en su hotel; dijo que fue para devolverla a Italia; condena 1 año y 15 días, cumplió 7 meses; volvió al Louvre como la pintura más famosa del mundo | (solo TikTok) | videos/monalisa-1080p.mp4 (99 s), specs/monalisa.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-04 20:15) |
| 12 | 2026-12-05 | Anna Anderson, la mujer que juró ser Anastasia Románov: tras el fusilamiento de los Románov (sótano de Ekaterimburgo, julio 1918) corrió el rumor de que Anastasia sobrevivió; en Berlín (27-02-1920) la policía sacó a una joven del canal Landwehr, sin papeles y sin decir su nombre ("señorita Desconocida", manicomio de Dalldorf); otra paciente dijo que era una gran duquesa rusa y ella dijo ser Anastasia (cicatrices en la cabeza; según ella, un soldado la salvó); muchos le creyeron; su tía Olga la visitó (1925) y lo negó; en 1927 el detective Martin Knopf, contratado por el tío de Anastasia (gran duque de Hesse), la identificó como Franziska Schanzkowska, obrera polaca desaparecida en 1920 (una granada se le cayó en una fábrica de municiones y la hirió en la cabeza); su hermano Felix: "gran parecido"; ella lo negó; en Nueva York (1928) se registró en un hotel como "Mrs. Anderson"; juicio 1938-1970 (el más largo de Alemania): "ni probado ni refutado"; murió en Virginia (12-02-1984) y la cremaron ese día; una muestra de tejido de su operación de 1979 (Martha Jefferson Hospital) dio en 1994 ADN distinto al de los Románov e igual al de la familia Schanzkowska; en 2007 aparecieron los restos de Alexei y de la última hermana: ninguna hija sobrevivió | (solo TikTok) | videos/anastasia-1080p.mp4 (111 s), specs/anastasia.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-05 08:15) |
| 13 | 2026-12-05 | Mata Hari (Margaretha Zelle, holandesa): bailarina en París desde 1905 que decía haber aprendido danzas sagradas en un templo de Oriente; en la Primera Guerra un cónsul alemán le ofreció 20.000 francos (agente "H-21") y el capitán francés Georges Ladoux le prometió un millón de francos (nunca pagado); en Madrid conoció al oficial alemán Arnold Kalle, que mandó a Berlín mensajes con los datos de la agente H-21 en un código que Francia ya había descifrado (los interceptó la estación de radio de la Torre Eiffel; según historiadores, los alemanes sabían que el código estaba roto); arrestada el 13-02-1917 en el hotel Élysée Palace (París); juicio desde el 24-07-1917, pruebas casi todas indirectas, el tribunal militar la condenó en menos de una hora; fusilada al amanecer del 15-10-1917 en Vincennes (12 soldados), rechazó la venda y según la leyenda tiró un beso; el fiscal Mornet admitió después que no había "ni para castigar a un gato"; Ladoux también fue arrestado acusado de doble agente (luego absuelto); su cabeza, guardada en el museo de anatomía de París, desapareció (inventario ~2000); Francia abrió los archivos en 2017 | (solo TikTok) | videos/matahari-1080p.mp4 (109 s), specs/matahari.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-05 20:15) |
| 14 | 2026-12-06 | Hiroo Onoda, el soldado japonés que siguió en guerra 29 años de más: llegó a la isla de Lubang (Filipinas) el 26-12-1944 con la orden de no rendirse nunca ("vamos a volver por ti"); se escondió en la selva con 3 soldados; en oct-1945 creyó que el volante "la guerra terminó" era una trampa ("si terminó, ¿por qué nos disparan?"), a fines de 1945 juzgó falsa la orden de rendición del general Yamashita y en 1952 las cartas y fotos de sus familias; Akatsu se fue en 1949, Shimada murió en 1954 y Kozuka en 1972 (Onoda quedó solo); se les atribuyen hasta 30 muertes de isleños; en feb-1974 lo encontró Norio Suzuki, un mochilero japonés que buscaba "al teniente Onoda, un oso panda y el Yeti, en ese orden"; Onoda solo aceptaba una orden de su comandante: el mayor Taniguchi (ya librero) viajó a la isla en marzo de 1974 y lo relevó; entregó su espada, su rifle y 500 balas (10-03-1974) y Marcos lo indultó; Suzuki murió en una avalancha en el Himalaya (nov-1986) buscando al Yeti | (solo TikTok) | videos/onoda-1080p.mp4 (117 s), specs/onoda.py | listo — lo sube el usuario a TikTok (recordatorio 2026-12-06 08:15) |

Demanda (chequeo de outliers antes de elegir):
- #3 Goto: "El jefe yakuza que consiguió un hígado nuevo gracias al FBI" (Conspiraciones Ocultas, 2,3K subs) 26,3K vistas, 2502x (vidIQ outliers, Shorts, es, 2026-11-30).
  Whitey Bulger y Kim Philby: sin outliers en español (solo en inglés) -> descartados por ahora.
- #4 Lustig: TikTok @datzorvix "¿Sabías que el hombre que vendió la Torre Eiffel intentó venderla otra vez?" 1,1M vistas,
  9,8x su mediana (vidIQ outliers TikTok/IG, es, 2026-12-01). Médico de fertilidad de Indiana: sin outliers en español.
- #5 Cicerón / Operación Bernhard: TikTok @curiocidades5 "¡Los prisioneros que crearon dinero británico falso perfecto!" 1,1M vistas,
  44x su mediana (2026-11-06); Lucky Luciano en la guerra: sin outliers propios en español (vidIQ outliers TikTok/IG, es, 2026-12-01).
- #6 D. B. Cooper: vidIQ sin créditos (2026-12-02), sin cifras de outliers. Evidencia por búsqueda web: TikTok de @abc.es en español
  ("el único secuestro de avión sin resolver en la historia de EE. UU.") + página de tema "D B Cooper" en TikTok; encaja con la
  búsqueda en alza "historias sin resolver" (119K, ▲1.000%+).
- #7 Al Capone: vidIQ sin créditos (2026-12-02). Evidencia: outlier ya visto en vidIQ el 2026-12-01 ("la caída de Al Capone por impuestos y
  un traidor", 3,4M vistas en TikTok, animado) + TikTok @revistacelebra "En 1931, Al Capone ... fue a la cárcel por... ¡evadir impuestos!" +
  página de búsqueda de TikTok "irs al capone". Hombre de Somerton: en TikTok solo aparecieron videos en inglés -> sigue pendiente.
- #8 Paso Diátlov: vidIQ sin créditos (2026-12-03). Evidencia por búsqueda web: página de TikTok "dylatov pass" en español (lang=es) +
  TikToks en español sobre el caso (p. ej. "El paso del diablo..." @manuelaperezl_) + notas de 2026 en El Imparcial y La República sobre las
  teorías que siguen circulando en redes; encaja con "historias sin resolver" (▲1.000%+) y "terror historias" (362K). Mary Celeste: poca
  evidencia en español en TikTok -> sigue pendiente.
- #9 Frank Abagnale: vidIQ sin créditos (2026-12-03). Evidencia por búsqueda web: página de TikTok "atrapame si puedes" en español (lang=es) +
  TikToks en español sobre la historia real (p. ej. @cinefiloboliviano, "la increíble historia de Frank Abagnale Jr.") + notas en español de 2026
  (iProfesional, "Frank Abagnale: la historia que inspiró Atrápame si puedes"; Espinof: "el mayor engaño... hacer creer a Spielberg que su historia
  era verdad"). Operación Mincemeat (Huelva 1943): en TikTok solo aparecieron videos del musical en inglés -> pendiente.
- #10 Fuga de Alcatraz: vidIQ sin créditos (2026-12-04). Evidencia por búsqueda web: TikToks en español sobre la fuga real de 1962 (@noticias.ilustradas
  "La fuga de ALCATRAZ (1962)" partes 1 y 2, animado, re-subido por @cineclublatam; @eventosquemarcaron "La fuga de Alcatraz en 1962 #historiareal") + notas en
  español sobre la carta de 2013 (BBC Mundo, Telemundo, La Nación "las 3 incógnitas que rodean la famosa fuga de Alcatraz 60 años después"); encaja con
  "historias sin resolver" (▲1.000%+).
- #11 Robo de la Mona Lisa: vidIQ sin créditos (2026-12-04). Evidencia por búsqueda web: el TikTok viral "robaron la Mona Lisa" (broma de enero 2023, millones de
  vistas, en inglés; notas de Know Your Meme, Fox News, Business Insider) + mucha prensa en español sobre el robo de 1911 después del robo de joyas del Louvre de
  oct-2025 (BBC Mundo vía El Observador, National Geographic en español, El Debate, TVN, Pauta 2026, Caretas "115 años", Billiken). No apareció un TikTok en español
  puntual (la búsqueda web no indexa bien TikTok): evidencia más floja que otras -> mirar su retención.
- #12 Anna Anderson / Anastasia: vidIQ sin créditos (2026-12-05). Evidencia por búsqueda web: página de tema de TikTok "La historia de Anastasia Romanov" (en
  español) + TikToks en español (@la_memoria_historica "Anastasia Románov: mito y realidad", @dradyanabunny "¿Quién fue Anna Anderson? ¿La verdadera Anastasia
  Romanov?") + nota de Noticias Caracol en "lo más trinado" sobre el mito; historia muy conocida por la película (gancho de 3 pasos).
- #13 Mata Hari: vidIQ sin créditos (2026-12-05). Evidencia por búsqueda web: YouTube Short en español "Mata Hari: La espía más famosa de la historia - Curiosidades Históricas #Shorts" (Mira la Historia, serie que el mismo canal repite en portugués, italiano y alemán = formato que funciona) + prensa en español que vuelve al tema todos los años (Canal26 abr-2025 y sep-2026, La Nación, Billiken, BBC Mundo sobre los archivos de 2017). Sin cifras de TikTok (la búsqueda web no indexa TikTok): evidencia media -> mirar su retención. Encaja con el género del canal "traiciones de altos mandos y espías en la guerra".
- #14 Hiroo Onoda: vidIQ sin créditos (2026-12-06). Evidencia por búsqueda web en TikTok: videos en español (@golden_anecdotes "Hiroo Onoda, El soldado que no se enteró que había terminado la segunda guerra mundial...", @condestactical "Hiro Onoda, el militar japonés que se negó a rendirse") + páginas de tema de TikTok ("Hiro Onada", "Hiroo Onoda Now 2024") y el meme viral "Japanese soldier fought for 30 years" (4 páginas de tema distintas) + notas en español (Cooperativa.cl, Diario Panorama, Vistazo). Historia muy conocida -> gancho de 3 pasos con el ángulo poco conocido (Suzuki y el Yeti).

Captions TikTok (los sube el usuario; YouTube ya no se usa desde 2026-11-30):
- #4: "Este hombre vendió la Torre Eiffel… y después estafó a Al Capone 🗼 #historias #historiareal #estafador #alcapone #torreeiffel"
- #5: "Hitler le pagó 300.000 libras a un mayordomo… pero ese dinero escondía un secreto 💷 #historiareal #espionaje #segundaguerramundial #operacionbernhard #historias"
- #6: "Secuestró un avión, saltó con el dinero… y nunca lo encontraron ✈️ #historiassinresolver #dbcooper #misterio #historiareal #casosreales"
- #7: "Eliot Ness no atrapó a Al Capone… lo hundió un cuaderno y un espía en su propio hotel 📒 #alcapone #historiareal #eliotness #historiasverdaderas #chicago"
- #8: "Nueve excursionistas huyeron de su carpa sin botas… y la mejor explicación llegó gracias a Frozen ❄️ #historiassinresolver #pasodiatlov #misterio #historiasdeterror #historiareal"
- #9: "El estafador más famoso del mundo… nos estafó a todos ✈️ #atrapamesipuedes #frankabagnale #historiareal #historiasverdaderas #dicaprio"
- #10: "50 años después de la fuga de Alcatraz, la policía recibió esta carta ✉️ #historiassinresolver #alcatraz #fugadealcatraz #historiareal #misterio"
- #11: "La Mona Lisa no era famosa… hasta que alguien la robó 🖼️ #monalisa #historiareal #louvre #historiasverdaderas #arte"
- #12: "Durante 60 años juró ser la princesa Anastasia… y un frasco de hospital la delató 👑 #historiasverdaderas #anastasiaromanov #romanov #historiareal #misterio"
- #13: "La espía más famosa de la historia… quizás nunca espió nada 💃 #historiasverdaderas #matahari #espionaje #historiareal #primeraguerramundial"
- #14: "Siguió en guerra 29 años de más… y lo encontró un chico que buscaba al Yeti 🪖 #hirooonoda #segundaguerramundial #japon #historiareal #historiasincreibles"

Datos para publicar #3 (los sube el usuario a mano):
- Título YouTube: "El jefe yakuza que cambió secretos por un hígado 🕵️ #shorts" · categoría 24 · público.
- Descripción: "Un jefe de la yakuza le ofreció secretos al FBI a cambio de una visa… para salvar su hígado.
  Lo que pasó después nadie se lo esperaba. Historia real. Seguí a Historias Club para más.
  #historias #misterio #historiareal #shorts #yakuza"
- Tags: historias, historia real, yakuza, mafia japonesa, Tadamasa Goto, FBI, misterio, shorts
- TikTok: "Un jefe de la yakuza cambió secretos por un hígado 🕵️ #historias #historiareal #misterio #fyp #yakuza"

## Búsquedas en TikTok (Creator Search Insights, capturas del usuario 2026-12-01)
Volumen de búsqueda (llama) y tendencia. Solo lo que encaja con el canal:
- "historias sin resolver" 119K, ▲1.000%+  -> la mejor señal: casos reales sin resolver (o resueltos décadas después).
- "terror historias" 362K, ▲38%  -> historias reales de miedo/misterio.
- "historiasverdaderas" 39,9K, ▲1.000%+  -> sirve como hashtag (#historiasverdaderas).
- "casos no resueltos" 1,1K, ▲57% (chico). "historical story time" 295K, ▲89% (inglés).
- Descartados: "mafia" (lo que se busca es ficción: mafia pov/edit, juego Mafia 2, dramas "mafia boss", Mafia weddings) y
  "espías" (series infantiles, fandoms, memes): en el caption usar nombres reales (Al Capone, Hitler…), no esas palabras.
  "historias reales" trae sobre todo vlogs de viaje, superación y amor propio: no es nuestro público.

- Otras opciones propuestas: Whitey Bulger (mafioso informante del FBI), Kim Philby (MI6 / espía soviético),
  médico de fertilidad de Indiana con 94 hijos (los tres sin outliers en español todavía).
- Para "historias sin resolver" (chequear demanda antes, como siempre): el Hombre de Somerton / "Tamam Shud" (Australia 1948, identificado recién en 2022; sin demanda en español vista el 2026-12-02),
  el Mary Celeste (barco hallado intacto y sin tripulación, 1872).
- Otra candidata: Operación Mincemeat / "el hombre que nunca existió" (cadáver con documentos falsos en Huelva, 1943; identificado recién en 1996) — buscar demanda en español.

## Animación
Receta completa en historias-club/PROMPT.md (estilo aprobado: historias-club/tests/test-office-1941.png).
