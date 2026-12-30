(() => {
  "use strict";

  const CFG = window.CONFIG;
  const $ = (sel) => document.querySelector(sel);
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
  const movil = window.matchMedia("(max-width: 600px)");
  const COLORES = ["#FFB3C6", "#FF8FAB", "#FFC2D1", "#D9B56B", "#C98BB9"];
  const PLACEHOLDER = "assets/img/placeholder.svg";

  if (!CFG) {
    $("#portada-texto").textContent = "No se pudo leer js/config.js. Revisa comillas y comas.";
    return;
  }

  const azar = (min, max) => min + Math.random() * (max - min);
  const elegir = (lista) => lista[Math.floor(Math.random() * lista.length)];
  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  };

  /* =================== Textos =================== */
  const saludo = `¡Feliz cumpleaños, ${CFG.nombre}!`;

  function pintarTextos() {
    $("#portada-titulo").textContent = CFG.portada.titulo;
    $("#portada-texto").textContent = CFG.portada.texto;
    $("#btn-abrir").textContent = CFG.portada.boton;
    $("#saludo-lector").textContent = saludo;
    $("#subtitulo").textContent = CFG.subtitulo;
    if (CFG.fecha) {
      $("#fecha").textContent = CFG.fecha;
      $("#fecha").hidden = false;
    }
    $("#cierre-titulo").textContent = CFG.cierre.titulo;
    $("#cierre-texto").textContent = CFG.cierre.texto;
    $("#btn-otra").textContent = CFG.cierre.boton;
  }

  let relojEscritura;
  function escribirSaludo() {
    const destino = $("#saludo-visible");
    const letras = Array.from(saludo);
    let i = 0;
    clearTimeout(relojEscritura);
    destino.classList.remove("terminado");
    if (reducir.matches) {
      destino.textContent = saludo;
      destino.classList.add("terminado");
      return;
    }
    destino.textContent = "";
    (function paso() {
      destino.textContent = letras.slice(0, ++i).join("");
      if (i < letras.length) relojEscritura = setTimeout(paso, 90);
      else relojEscritura = setTimeout(() => destino.classList.add("terminado"), 1500);
    })();
  }

  /* =================== Galería =================== */
  function ponerImagen(img, src) {
    img.addEventListener("error", () => { img.src = PLACEHOLDER; }, { once: true });
    img.src = src;
  }

  function pintarGaleria() {
    const visor = $("#visor");
    const visorImg = $("#visor-img");

    CFG.fotos.forEach((foto) => {
      const li = crear("li");
      const boton = crear("button", "foto");
      boton.type = "button";
      const marco = crear("span", "polaroid");
      const img = crear("img");
      img.alt = foto.alt || foto.pie;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 800;
      img.height = 600;
      // La orientación real de la foto decide cuánto espacio ocupa
      img.addEventListener("load", () => {
        li.style.setProperty("--r", (img.naturalWidth / img.naturalHeight).toFixed(3));
      });
      ponerImagen(img, foto.src);
      marco.append(img, crear("span", "foto__pie", foto.pie));
      boton.append(marco);
      boton.addEventListener("click", () => {
        visorImg.src = img.currentSrc || img.src;
        visorImg.alt = img.alt;
        $("#visor-pie").textContent = foto.pie;
        visor.showModal();
      });
      li.append(boton);
      $("#fotos").append(li);
    });

    $("#visor-cerrar").addEventListener("click", () => visor.close());
    // Tocar fuera de la foto también cierra
    visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
  }

  /* =================== Pastel =================== */
  const totalVelas = Math.min(7, Math.max(1, Number(CFG.velas) || 5));

  function pintarVelas() {
    for (let i = 1; i <= totalVelas; i++) {
      const vela = crear("button", "vela");
      vela.type = "button";
      vela.setAttribute("aria-label", `Apagar la vela ${i}`);
      vela.append(crear("span", "vela__cuerpo"), crear("span", "vela__llama"));
      vela.addEventListener("click", () => apagar(vela, i));
      $("#velas").append(vela);
    }
    $("#btn-encender").addEventListener("click", () => {
      encenderVelas();
      $("#velas").firstElementChild.focus();
    });
  }

  function apagar(vela, numero) {
    if (vela.classList.contains("vela--apagada")) return;
    vela.classList.add("vela--apagada");
    vela.setAttribute("aria-label", `Vela ${numero} apagada`);
    const quedan = totalVelas - document.querySelectorAll(".vela--apagada").length;
    if (quedan > 0) {
      $("#deseo").textContent = quedan === 1 ? "¡Falta una!" : `Faltan ${quedan}`;
      return;
    }
    $("#deseo").textContent = "¡Pide un deseo! 🌟";
    $("#btn-encender").hidden = false;
    lluviaConfeti();
    fuegosArtificiales(5);
  }

  function encenderVelas() {
    document.querySelectorAll(".vela").forEach((vela, i) => {
      vela.classList.remove("vela--apagada");
      vela.setAttribute("aria-label", `Apagar la vela ${i + 1}`);
    });
    $("#deseo").textContent = "";
    $("#btn-encender").hidden = true;
  }

  /* =================== Tarjetas =================== */
  function pintarTarjetas() {
    CFG.deseos.forEach((deseo) => {
      const li = crear("li");
      const tarjeta = crear("button", "tarjeta");
      tarjeta.type = "button";

      const interior = crear("span", "tarjeta__interior");
      const frente = crear("span", "tarjeta__cara tarjeta__cara--frente");
      const icono = crear("span", "tarjeta__icono", deseo.icono);
      icono.setAttribute("aria-hidden", "true");
      frente.append(icono, crear("span", "tarjeta__titulo", deseo.titulo));
      const dorso = crear("span", "tarjeta__cara tarjeta__cara--dorso", deseo.texto);
      interior.append(frente, dorso);
      tarjeta.append(interior);

      tarjeta.voltear = (abierta) => {
        tarjeta.setAttribute("aria-pressed", String(abierta));
        frente.setAttribute("aria-hidden", String(abierta));
        dorso.setAttribute("aria-hidden", String(!abierta));
      };
      tarjeta.voltear(false);
      tarjeta.addEventListener("click", () => tarjeta.voltear(tarjeta.getAttribute("aria-pressed") !== "true"));

      li.append(tarjeta);
      $("#tarjetas").append(li);
    });
  }

  /* =================== Carta =================== */
  let relojCarta;
  function pintarCarta() {
    const carta = $("#carta");
    carta.append(crear("h3", "", CFG.carta.saludo));
    CFG.carta.parrafos.forEach((p) => carta.append(crear("p", "", p)));
    carta.append(crear("p", "carta__firma", CFG.carta.firma));

    $("#sobre").addEventListener("click", () => {
      const abrir = $("#sobre").getAttribute("aria-expanded") !== "true";
      moverSobre(abrir);
    });
  }

  function moverSobre(abrir) {
    const sobre = $("#sobre");
    const carta = $("#carta");
    clearTimeout(relojCarta);
    sobre.classList.toggle("sobre--abierto", abrir);
    sobre.setAttribute("aria-expanded", String(abrir));
    $("#sobre-texto").textContent = abrir ? "Cerrar la carta" : "Abrir la carta";
    if (!abrir) {
      carta.hidden = true;
      return;
    }
    relojCarta = setTimeout(() => {
      carta.hidden = false;
      carta.focus({ preventScroll: true });
      carta.scrollIntoView({ behavior: reducir.matches ? "auto" : "smooth", block: "nearest" });
    }, reducir.matches ? 0 : 900);
  }

  /* =================== Confeti y fuegos =================== */
  // Si el CDN no carga, la página sigue funcionando sin confeti.
  function lanzar(opciones) {
    if (typeof window.confetti !== "function" || reducir.matches) return;
    window.confetti({ colors: COLORES, zIndex: 120, disableForReducedMotion: true, ...opciones });
  }

  function lluviaConfeti() {
    const n = movil.matches ? 60 : 110;
    lanzar({ particleCount: n, spread: 80, origin: { y: 0.65 } });
    lanzar({ particleCount: n / 2, angle: 60, spread: 60, origin: { x: 0, y: 0.75 } });
    lanzar({ particleCount: n / 2, angle: 120, spread: 60, origin: { x: 1, y: 0.75 } });
  }

  let relojesFuegos = [];
  function fuegosArtificiales(cantidad) {
    relojesFuegos.forEach(clearTimeout);
    relojesFuegos = Array.from({ length: cantidad }, (_, i) => setTimeout(() => {
      lanzar({
        particleCount: movil.matches ? 40 : 70,
        spread: 360,
        startVelocity: 25,
        gravity: 0.8,
        ticks: 70,
        shapes: ["circle", "star"],
        colors: ["#D9B56B", "#FF6F97", "#FFFFFF", "#B766A8"],
        origin: { x: azar(0.15, 0.85), y: azar(0.1, 0.45) }
      });
    }, 500 + i * 450));
  }

  /* =================== Globos, pétalos, corazones, mensajes =================== */
  const capa = $("#efectos");
  let relojesAmbiente = [];

  function efimero(padre, el) {
    el.addEventListener("animationend", () => el.remove());
    padre.append(el);
  }

  function globo() {
    const el = crear("span", "globo");
    el.style.left = `${azar(2, 88)}%`;
    el.style.setProperty("--tam", `${azar(30, movil.matches ? 46 : 62)}px`);
    el.style.setProperty("--color", elegir(COLORES));
    el.style.setProperty("--dur", `${azar(9, 15)}s`);
    efimero(capa, el);
  }

  function caida() {
    const corazon = Math.random() < 0.4;
    const el = crear("span", corazon ? "caida" : "caida caida--petalo", corazon ? "♥" : "");
    el.style.left = `${azar(0, 97)}%`;
    el.style.setProperty("--tam", `${azar(10, 20)}px`);
    el.style.setProperty("--color", corazon ? "#F46A93" : elegir(["#FFB3C6", "#FF9DB8", "#F6A5C0"]));
    el.style.setProperty("--dur", `${azar(6, 11)}s`);
    el.style.setProperty("--dx", `${azar(-80, 80)}px`);
    el.style.setProperty("--giro", `${azar(-360, 360)}deg`);
    efimero(capa, el);
  }

  let indiceMensaje = 0;
  function mensaje() {
    const lista = CFG.mensajesFlotantes;
    if (!lista || !lista.length) return;
    const i = indiceMensaje++;
    const el = crear("span", `mensaje mensaje--${i % 2 ? "der" : "izq"}`, lista[i % lista.length]);
    efimero($("#mensajes"), el);
  }

  function detenerAmbiente() {
    relojesAmbiente.forEach(clearInterval);
    relojesAmbiente = [];
  }

  function iniciarAmbiente() {
    detenerAmbiente();
    if (reducir.matches || document.hidden) return;
    relojesAmbiente = [
      setInterval(globo, movil.matches ? 2600 : 1600),
      setInterval(caida, movil.matches ? 900 : 500),
      setInterval(mensaje, 5500)
    ];
  }

  function bienvenidaAmbiente() {
    if (reducir.matches) return;
    const n = movil.matches ? 6 : 12;
    for (let i = 0; i < n; i++) setTimeout(globo, i * 180);
    setTimeout(mensaje, 4500);
  }

  /* Destellos que siguen el cursor o el dedo */
  let ultimoDestello = 0;
  function destello(e) {
    if (reducir.matches || e.timeStamp - ultimoDestello < 60) return;
    const punto = e.touches ? e.touches[0] : e;
    if (!punto) return;
    ultimoDestello = e.timeStamp;
    const el = crear("span", "destello");
    el.style.left = `${punto.clientX}px`;
    el.style.top = `${punto.clientY}px`;
    efimero(capa, el);
  }

  /* =================== Música =================== */
  const Musica = (() => {
    const boton = $("#btn-musica");
    const control = $("#volumen");
    let volumen = Math.min(1, Math.max(0, CFG.musica.volumen ?? 0.6));
    let ctx = null;
    let maestro = null;     // volumen general (Web Audio)
    let audio = null;       // archivo mp3
    let sintetizar = false; // true si no hay archivo
    let sonando = false;
    let pista = null;       // salida de la melodía en curso
    let relojBucle;

    // Melodía de "Feliz cumpleaños": [frecuencia en Hz, duración en pulsos]
    const G4 = 392, A4 = 440, B4 = 493.88, C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99;
    const MELODIA = [
      [G4, .75], [G4, .25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
      [G4, .75], [G4, .25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
      [G4, .75], [G4, .25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2],
      [F5, .75], [F5, .25], [E5, 1], [C5, 1], [D5, 1], [C5, 2]
    ];
    const PULSO = 0.5; // segundos

    function prepararContexto() {
      const Contexto = window.AudioContext || window.webkitAudioContext;
      if (!Contexto) return;
      if (!ctx) {
        ctx = new Contexto();
        maestro = ctx.createGain();
        maestro.gain.value = volumen;
        maestro.connect(ctx.destination);
      }
      if (ctx.state !== "running") ctx.resume();
    }

    function prepararArchivo() {
      if (audio || sintetizar) return;
      if (!CFG.musica.archivo) { sintetizar = true; return; }
      audio = new Audio(CFG.musica.archivo);
      audio.loop = true;
      audio.volume = volumen;
      audio.addEventListener("error", usarSintetizador);
      // En iPhone audio.volume no funciona, por eso pasa por Web Audio.
      // Con file:// no se puede: el navegador silenciaría el archivo.
      if (ctx && location.protocol.startsWith("http")) {
        ctx.createMediaElementSource(audio).connect(maestro);
        audio.volume = 1;
      }
    }

    function usarSintetizador() {
      if (sintetizar) return;
      sintetizar = true;
      audio = null;
      if (sonando) tocarMelodia();
    }

    function nota(frecuencia, inicio, duracion, salida) {
      const osc = ctx.createOscillator();
      const gan = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = frecuencia;
      gan.gain.setValueAtTime(0.0001, inicio);
      gan.gain.exponentialRampToValueAtTime(0.35, inicio + 0.02);
      gan.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion);
      osc.connect(gan).connect(salida);
      osc.start(inicio);
      osc.stop(inicio + duracion + 0.05);
    }

    function tocarMelodia() {
      if (!ctx) return;
      pararMelodia();
      pista = ctx.createGain();
      pista.connect(maestro);
      let t = ctx.currentTime + 0.1;
      MELODIA.forEach(([frecuencia, pulsos]) => {
        nota(frecuencia, t, pulsos * PULSO * 0.95, pista);
        t += pulsos * PULSO;
      });
      relojBucle = setTimeout(tocarMelodia, (t - ctx.currentTime + 1) * 1000);
    }

    function pararMelodia() {
      clearTimeout(relojBucle);
      if (pista) pista.disconnect();
      pista = null;
    }

    function pintar() {
      $("#icono-musica").textContent = sonando ? "❚❚" : "▶";
      boton.setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
    }

    // Debe llamarse desde un clic o toque del usuario.
    function reproducir() {
      prepararContexto();
      prepararArchivo();
      sonando = true;
      pintar();
      if (sintetizar) { tocarMelodia(); return; }
      audio.play().catch((error) => {
        if (error.name === "NotSupportedError") usarSintetizador();
        else if (error.name !== "AbortError") { sonando = false; pintar(); }
      });
    }

    function pausar() {
      sonando = false;
      if (audio) audio.pause();
      pararMelodia();
      pintar();
    }

    function reiniciar() {
      pausar();
      if (audio) audio.currentTime = 0;
      reproducir();
    }

    function fijarVolumen(v) {
      volumen = v;
      if (maestro) maestro.gain.value = v;
      // Solo se usa audio.volume si el archivo no pasa por Web Audio
      if (audio && !(ctx && location.protocol.startsWith("http"))) audio.volume = v;
    }

    control.value = Math.round(volumen * 100);
    control.addEventListener("input", () => fijarVolumen(control.value / 100));
    boton.addEventListener("click", () => (sonando ? pausar() : reproducir()));

    let pausadaAlOcultar = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && sonando) { pausar(); pausadaAlOcultar = true; }
      else if (!document.hidden && pausadaAlOcultar) { pausadaAlOcultar = false; reproducir(); }
    });

    return { reproducir, reiniciar };
  })();

  /* =================== Flujo principal =================== */
  let abierta = false;

  function abrirSorpresa() {
    if (abierta) return;
    abierta = true;
    Musica.reproducir();
    $("#portada").classList.add("portada--abierta");
    $("#contenido").inert = false;
    document.body.classList.remove("cerrado");
    $("#reproductor").hidden = false;
    $("#saludo").focus({ preventScroll: true });
    celebrar();

    document.addEventListener("pointermove", destello, { passive: true });
    document.addEventListener("pointerdown", destello, { passive: true });
    // En celulares pointermove se cancela al desplazar; touchmove sigue
    document.addEventListener("touchmove", destello, { passive: true });
    document.addEventListener("visibilitychange", () => (document.hidden ? detenerAmbiente() : iniciarAmbiente()));
  }

  function celebrar() {
    setTimeout(escribirSaludo, reducir.matches ? 0 : 700);
    lluviaConfeti();
    fuegosArtificiales(4);
    bienvenidaAmbiente();
    iniciarAmbiente();
  }

  function celebrarOtraVez() {
    encenderVelas();
    document.querySelectorAll(".tarjeta").forEach((t) => t.voltear(false));
    moverSobre(false);
    Musica.reiniciar();
    window.scrollTo({ top: 0, behavior: reducir.matches ? "auto" : "smooth" });
    $("#saludo").focus({ preventScroll: true });
    celebrar();
  }

  function observarSecciones() {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-revelar");
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".revelar").forEach((s) => observador.observe(s));
  }

  pintarTextos();
  pintarGaleria();
  pintarVelas();
  pintarTarjetas();
  pintarCarta();
  observarSecciones();
  $("#btn-abrir").addEventListener("click", abrirSorpresa);
  $("#btn-otra").addEventListener("click", celebrarOtraVez);
  reducir.addEventListener?.("change", () => { if (abierta) iniciarAmbiente(); });
})();
