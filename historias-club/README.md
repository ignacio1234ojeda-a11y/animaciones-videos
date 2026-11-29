# Historias Club (canal de YouTube en español)

Segundo canal del proyecto. Comparte este repo con Culture With Data (engine/, specs/, videos/ en la raíz),
pero todo lo propio del canal vive en historias-club/ (repo) y en historias-club/ (docs del proyecto de claude.ai).
Los docs de Culture With Data quedan donde estaban (raíz del proyecto y cartoon-engine/publishing.md): no mezclar.
El motor (engine/) es compartido; si se cambia algo para este canal, no romper los specs de Culture With Data.

- Nombre: **Historias Club** · banner: "¡No vas a creer el final!" (branding/banner.png 2560x1440, avatar.png 800x800,
  generados con `node branding/brand.js ../../engine/scene/lib.js` + captura con Playwright).
- Personaje: pibe con buzo naranja ('#ff8a3d'), jeans ('#2b3a67'), auriculares rojos y celular (ver host() en brand.js).
- Idioma de los videos: español latino. Voz: Kokoro `em_alex` (masculina) con fonemas de espeak-ng `es-419`
  (pip install espeakng_loader phonemizer-fork; voces en huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/voices).
- Formato: shorts de 90 s o más, animados según la historia.
- Géneros elegidos por el usuario: secretos y traiciones, misterio/miedo, mafias de antes, traiciones de altos mandos en guerras.
- Historias de Reddit: contarlas con palabras propias y nombres cambiados, nunca copiar el post.
- Descripción del canal: "Historias reales e increíbles... siempre con un final que no vas a ver venir" (ver chat 2026-11-29).

## Historias
- Primera elegida (2026-11-29): Garbo / Joan Pujol, el español que engañó a Hitler (pendiente: guion + animación).
- Otras opciones propuestas: Whitey Bulger (mafioso informante del FBI), Kim Philby (MI6 / espía soviético),
  médico de fertilidad de Indiana con 94 hijos, mujer que vivía en un ropero (Japón 2008).

## Animación
El prompt de animación del canal va en historias-club/PROMPT.md (pendiente de que el usuario lo pase).
