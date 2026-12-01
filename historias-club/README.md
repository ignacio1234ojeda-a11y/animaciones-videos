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

Demanda (chequeo de outliers antes de elegir):
- #3 Goto: "El jefe yakuza que consiguió un hígado nuevo gracias al FBI" (Conspiraciones Ocultas, 2,3K subs) 26,3K vistas, 2502x (vidIQ outliers, Shorts, es, 2026-11-30).
  Whitey Bulger y Kim Philby: sin outliers en español (solo en inglés) -> descartados por ahora.
- #4 Lustig: TikTok @datzorvix "¿Sabías que el hombre que vendió la Torre Eiffel intentó venderla otra vez?" 1,1M vistas,
  9,8x su mediana (vidIQ outliers TikTok/IG, es, 2026-12-01). Médico de fertilidad de Indiana: sin outliers en español.

Caption TikTok #4 (lo sube el usuario; YouTube ya no se usa desde 2026-11-30):
- "Este hombre vendió la Torre Eiffel… y después estafó a Al Capone 🗼 #historias #historiareal #estafador #alcapone #torreeiffel"

Datos para publicar #3 (los sube el usuario a mano):
- Título YouTube: "El jefe yakuza que cambió secretos por un hígado 🕵️ #shorts" · categoría 24 · público.
- Descripción: "Un jefe de la yakuza le ofreció secretos al FBI a cambio de una visa… para salvar su hígado.
  Lo que pasó después nadie se lo esperaba. Historia real. Seguí a Historias Club para más.
  #historias #misterio #historiareal #shorts #yakuza"
- Tags: historias, historia real, yakuza, mafia japonesa, Tadamasa Goto, FBI, misterio, shorts
- TikTok: "Un jefe de la yakuza cambió secretos por un hígado 🕵️ #historias #historiareal #misterio #fyp #yakuza"

## Ideas pendientes
- Otras opciones propuestas: Whitey Bulger (mafioso informante del FBI), Kim Philby (MI6 / espía soviético),
  médico de fertilidad de Indiana con 94 hijos.

## Animación
Receta completa en historias-club/PROMPT.md (estilo aprobado: historias-club/tests/test-office-1941.png).
