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
| 1 | 2026-11-29 | Garbo / Joan Pujol García, el doble agente que engañó a Hitler | El espía que engañó a Hitler… y Hitler lo premió 🕵️ | videos/garbo-1080p.mp4 (106 s), specs/garbo.py | pendiente de publicar (re-cortado 2026-11-30 sin intro) |
| 2 | 2026-11-29 | La mujer que vivió un año en el ropero de un desconocido (Fukuoka, Japón, 2008) | Alguien vivía en su casa… y él no lo sabía 😱 | videos/ropero-1080p.mp4 (100 s), specs/ropero.py | pendiente de publicar (re-cortado 2026-11-30 sin intro) |

## Ideas pendientes
- Otras opciones propuestas: Whitey Bulger (mafioso informante del FBI), Kim Philby (MI6 / espía soviético),
  médico de fertilidad de Indiana con 94 hijos.

## Animación
Receta completa en historias-club/PROMPT.md (estilo aprobado: historias-club/tests/test-office-1941.png).
