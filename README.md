# 🎁 Cumpleaños de Bertha

Página de celebración hecha con HTML, CSS y JavaScript puro. No necesita compilación ni servidor propio.

Dirección una vez publicada: <https://yrojasurbano.github.io/cumple_bertha/>

## Estructura

```
index.html
css/style.css
js/config.js      ← aquí se personaliza todo
js/main.js
assets/img/       ← fotos, favicon e imagen para compartir
assets/audio/     ← canción
```

## Verla en tu computadora

Puedes abrir `index.html` con doble clic. Para probarla igual que en internet:

```bash
python -m http.server 8000
```

y entra a <http://localhost:8000>.

## Cambiar textos

Edita solo `js/config.js`: nombre, fecha, mensajes, carta, deseos, número de velas y rutas de fotos.
Respeta las comillas y las comas. Si la portada dice que no se pudo leer la configuración, hay un error de escritura en ese archivo.

## Cambiar las fotos

1. Copia cuatro fotos en `assets/img/` con los nombres `foto1.jpg`, `foto2.jpg`, `foto3.jpg` y `foto4.jpg`.
2. Deben ser horizontales (proporción 4:3, por ejemplo 1600 × 1200 px) y pesar menos de 300 KB cada una. Con otra proporción, la miniatura recorta los bordes; al ampliarla se ve completa.
3. Cambia el pie (`pie`) y la descripción (`alt`) de cada foto en `js/config.js`.

GitHub distingue mayúsculas: `Foto1.JPG` no es lo mismo que `foto1.jpg`.
Si falta una foto, aparece una imagen de reemplazo.

## Cambiar la música

1. Copia tu canción en `assets/audio/` con el nombre `cancion.mp3`.
2. Usa música que tengas derecho a publicar.

Sin ese archivo suena la melodía de "Feliz cumpleaños" generada con Web Audio API.
La música empieza al pulsar "Abrir sorpresa", porque los navegadores bloquean el autoplay.

## Publicar en GitHub Pages

1. Sube el proyecto:

   ```bash
   git add .
   git commit -m "Página de cumpleaños"
   git push -u origin main
   ```

2. En GitHub, abre el repositorio y entra a **Settings → Pages**.
3. En **Build and deployment → Source** elige **Deploy from a branch**.
4. En **Branch** elige `main` y la carpeta `/ (root)`, y pulsa **Save**.
5. Espera un par de minutos y abre la dirección que muestra esa misma pantalla.

En el plan gratuito, GitHub Pages requiere que el repositorio sea público.
**Las fotos, la carta y el nombre quedarán visibles para cualquiera que tenga el enlace o visite el repositorio.**

### Si `git push` falla con "TLS connect error"

En algunas redes con proxy, la variable `https_proxy` está definida con `https://` cuando el proxy habla `http://`. Corrígela solo para ese comando (Git Bash):

```bash
https_proxy="$http_proxy" git push -u origin main
```

## Vista previa al compartir el enlace

Las etiquetas Open Graph están en `index.html`, porque WhatsApp y las redes sociales no ejecutan JavaScript.
La imagen es `assets/img/og-image.png` (1200 × 630). Si cambias el nombre del repositorio o del usuario, actualiza `og:url` y `og:image`.

## Accesibilidad

Todo se puede usar con teclado, las fotos tienen texto alternativo y, si el dispositivo pide reducir el movimiento (`prefers-reduced-motion`), se desactivan las animaciones y las partículas.
