/* Recorrido del gimnasio: un solo tiempo T (0 a 9.8 s) controla todos los elementos,
   así cada momento se reproduce al revés al subir. */
(() => {
  const BASE = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
  const PLATE = BASE + 'hf_20261216_073007_fd088ed5-20f7-442a-bb2f-c7918a9896ce.png';
  const ATHLETES = BASE + 'hf_20261216_073050_dd53c3b9-fb22-4501-baad-2df28fde9e1d.png';
  const FILM = BASE + 'hf_20261216_075950_92b83b6a-b2f5-4cc9-8670-b633e9ff612d.mp4';
  const proxy = (url, w) => `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(url)}&w=${w}&q=85`;

  const $ = (s) => document.querySelector(s);
  const track = $('#track');
  if (!track) return;
  const plate = $('#plate'), canvas = $('#film'), ctx = canvas.getContext('2d'), scene = $('.scene');
  const signA = $('#signA'), signB = $('#signB'), wall = $('#wall'), zone = $('#zone'), plans = $('#plans');
  const cards = [...plans.children], hero = $('#hero'), s1 = $('#s1'), s2 = $('#s2');
  const arrows = [...document.querySelectorAll('.arrow')], dots = $('.dots');

  plate.style.backgroundImage = `url("${proxy(PLATE, innerWidth * (devicePixelRatio || 1) > 1920 ? 2560 : 1920)}")`;
  plans.style.setProperty('--ath', `url("${proxy(ATHLETES, 1600)}")`);

  const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, t) => a + (b - a) * t;
  const easeOut = (x) => 1 - (1 - x) ** 3;
  const easeIn = (x) => x ** 3;
  const easeIO = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  // Sin desenfoques por cuadro: eran lo que más trababa el desplazamiento
  const show = (el, opacity, transform) => {
    el.style.opacity = opacity;
    el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
    if (transform !== undefined) el.style.transform = transform;
  };

  /* ---------- Encuadre: igual que la película (cover) ---------- */
  let S = 1, VW = 1600, VX0 = 0, narrow = false, max = 1, boost = 1, drawn = -1;
  const resize = () => {
    S = Math.max(innerWidth / 1600, innerHeight / 900);
    document.documentElement.style.setProperty('--s', `${S}px`);
    scene.style.transform = `translate(${-800 * S}px, ${-450 * S}px) scale(${S})`;
    VW = innerWidth / S;
    VX0 = 800 - VW / 2;
    narrow = VW < 760;
    boost = innerHeight <= 500 ? 1.45 : 1; // teléfono en horizontal: tarjetas más grandes
    plans.classList.toggle('tight', VW < 560);
    max = Math.max(1, track.offsetHeight - innerHeight);
    drawn = -1;
  };
  const fx = (x, w, pad = 24) => Math.min(Math.max(x, VX0 + pad), VX0 + VW - w - pad);

  /* ---------- Letreros colgantes ---------- */
  const placeSign = (el, q, off, basePx, fadeIn, turn) => {
    const s = 1 / Math.max(0.06, 1 - q);
    const x = 800 + turn * 900 + off.x * s;
    const y = 455 + off.y * s;
    el.style.fontSize = `${basePx}px`;
    show(el, clamp(fadeIn) * (1 - lin(s, 5.5, 9)), `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`);
  };

  /* ---------- Película cuadro por cuadro ---------- */
  // Cuadros en 1080p cuando la pantalla lo aprovecha; en táctiles y equipos justos, 720p para no agotar memoria
  const needed = Math.max(innerWidth / 1600, innerHeight / 900) * 1600 * (devicePixelRatio || 1);
  if (needed > 1500 && !matchMedia('(pointer: coarse)').matches && (navigator.deviceMemory || 8) >= 4) { canvas.width = 1920; canvas.height = 1080; }
  const CACHE = canvas.width === 1920 ? 36 : 48;
  ctx.imageSmoothingQuality = 'high';
  const frames = [], bitmaps = new Map(), pending = new Set();
  let total = 0, fps = 25, lastKey = '', lastFrame = 0;

  const workerCode = () => {
    self.onmessage = async (e) => {
      try {
        importScripts('https://cdn.jsdelivr.net/npm/mp4box@0.5.2/dist/mp4box.all.min.js');
        const buffer = await (await fetch(e.data.url)).arrayBuffer();
        const file = MP4Box.createFile();
        const [W, H] = e.data.size;
        const off = new OffscreenCanvas(W, H);
        const octx = off.getContext('2d');
        let count = 0, jobs = [];
        file.onReady = (info) => {
          const track = info.videoTracks[0];
          file.setExtractionOptions(track.id, null, { nbSamples: 1e6 });
          file.onSamples = async (id, user, samples) => {
            const box = file.getTrackById(id).mdia.minf.stbl.stsd.entries[0].avcC;
            const stream = new DataStream(undefined, 0, DataStream.BIG_ENDIAN);
            box.write(stream);
            const decoder = new VideoDecoder({
              output: (frame) => {
                const i = count++;
                octx.drawImage(frame, 0, 0, W, H);
                frame.close();
                jobs.push(off.convertToBlob({ type: 'image/jpeg', quality: 0.92 }).then((blob) => postMessage({ i, blob })));
              },
              error: (err) => postMessage({ error: String(err) })
            });
            decoder.configure({ codec: track.codec, codedWidth: track.video.width, codedHeight: track.video.height, description: new Uint8Array(stream.buffer, 8) });
            postMessage({ meta: true, n: samples.length, fps: samples.length / (track.duration / track.timescale) });
            samples.forEach((s) => decoder.decode(new EncodedVideoChunk({
              type: s.is_sync ? 'key' : 'delta', timestamp: (s.cts * 1e6) / s.timescale, duration: (s.duration * 1e6) / s.timescale, data: s.data
            })));
            await decoder.flush();
            await Promise.all(jobs);
            postMessage({ done: true });
          };
          file.start();
        };
        buffer.fileStart = 0;
        file.appendBuffer(buffer);
        file.flush();
      } catch (err) {
        postMessage({ error: String(err) });
      }
    };
  };

  const startDecode = () => {
    // Sin VideoDecoder (o con ahorro de datos) se queda la fotografía fija
    if (!('VideoDecoder' in window) || !('OffscreenCanvas' in window) || navigator.connection?.saveData) return;
    const url = URL.createObjectURL(new Blob([`(${workerCode})()`], { type: 'text/javascript' }));
    const worker = new Worker(url);
    worker.onmessage = ({ data }) => {
      if (data.meta) { total = data.n; fps = data.fps; } else if (data.blob) { frames[data.i] = data.blob; }
      if (data.done || data.error) worker.terminate();
    };
    worker.postMessage({ url: FILM, size: [canvas.width, canvas.height] });
  };

  const request = (i) => {
    if (i < 0 || i >= total || bitmaps.has(i) || pending.has(i) || !frames[i]) return;
    pending.add(i);
    createImageBitmap(frames[i]).then((bmp) => {
      pending.delete(i);
      bitmaps.set(i, bmp);
      while (bitmaps.size > CACHE) {
        let far = null;
        bitmaps.forEach((_, k) => { if (far === null || Math.abs(k - lastFrame) > Math.abs(far - lastFrame)) far = k; });
        bitmaps.get(far).close();
        bitmaps.delete(far);
      }
    }, () => pending.delete(i));
  };

  const drawFilm = (time, dir) => {
    if (!total) return;
    const x = clamp(time * fps, 0, total - 1);
    const i0 = Math.floor(x), alpha = x - i0;
    lastFrame = i0;
    for (let k = 0; k <= 14; k++) request(i0 + k * dir);
    request(i0 - dir);
    request(i0 + 1);
    let b0 = bitmaps.get(i0), b1 = bitmaps.get(i0 + 1), base = i0;
    if (!b0) {
      // Mientras llega el cuadro exacto se muestra el más cercano ya listo
      let best = 9;
      bitmaps.forEach((bmp, k) => { if (Math.abs(k - x) < best) { best = Math.abs(k - x); b0 = bmp; base = k; } });
      if (!b0) return;
      b1 = null;
    }
    const key = `${base}:${alpha.toFixed(3)}:${b1 ? 1 : 0}`;
    if (key === lastKey) return;
    lastKey = key;
    ctx.globalAlpha = 1;
    ctx.drawImage(b0, 0, 0);
    if (b1 && alpha > 0) { ctx.globalAlpha = alpha; ctx.drawImage(b1, 0, 0); }
    canvas.classList.add('is-ready');
  };
  canvas.addEventListener('transitionend', () => { plate.style.visibility = 'hidden'; });

  /* Tiempo del carrete -> tiempo de la película */
  const KEYS = [[0, 0], [4.3, 3.62], [6, 3.95], [7, 4.3], [7.6, 4.45], [8.6, 5.96], [9.8, 6.12]];
  const filmTime = (T) => {
    const i = Math.max(1, KEYS.findIndex((k) => k[0] >= T));
    const [a, b] = [KEYS[i - 1], KEYS[i]];
    return mix(a[1], b[1], lin(T, a[0], b[0]));
  };

  let slideManual = null, slideMix = 0;
  const render = (T) => {
    const turn = easeIO(lin(T, 2.8, 4.3));
    placeSign(signA, easeIn(lin(T, 0, 1.65)) * 0.93, { x: 0, y: -70 }, 34, 1, turn);
    placeSign(signB, mix(-1.4, 0.93, easeIn(lin(T, 1.5, 3.4))), { x: 0, y: -60 }, 30, lin(T, 1.5, 1.9), turn);

    const heroOut = lin(T, 0.3, 1.3);
    hero.style.opacity = 1 - heroOut;
    hero.style.visibility = heroOut > 0.99 ? 'hidden' : 'visible';

    const wIn = easeOut(lin(T, 3.3, 4.2)), wOut = easeIn(lin(T, 6, 6.6));
    show(wall, wIn * (1 - wOut) * 0.92,
      `translate(${fx(1040, wall.offsetWidth) - wOut * 420 + (1 - wIn) * 260}px, 175px) perspective(900px) rotateY(-10deg)`);

    const zIn = easeOut(lin(T, 3.95, 4.3)), zOut = lin(T, 5.95, 6.3), zOp = zIn * (1 - zOut);
    show(zone, zOp,
      `translate(${fx(170, 330 * boost) - zOut * 160}px, ${narrow ? 390 : 330}px) perspective(1000px) rotateY(16deg) scale(${(0.94 + 0.06 * zIn) * boost})`);
    zone.style.pointerEvents = zOp > 0.5 ? 'auto' : 'none';

    const pOut = easeIn(lin(T, 7.35, 7.95));
    const tight = VW < 560, pw = tight ? 360 : 692, pfit = Math.min(boost, (VW - (tight ? 32 : 100)) / pw);
    plans.style.transform = `translate(${fx(250, pw * pfit, 20) - pOut * 40}px, ${250 + pOut * 60 + (boost > 1 ? 100 : (1 - pfit) * 120)}px) scale(${pfit * (1 - pOut * 0.45)})`;
    const live = T > 6.4 && T < 7.4;
    [6.15, 6.35, 6.75].forEach((t0, i) => {
      const k = easeOut(lin(T, t0, t0 + 0.3)), sc = tight ? 1 : [0.78, 0.89, 1][i];
      show(cards[i], k * (1 - lin(T, 7.6, 7.95)), `perspective(1200px) rotateY(${tight ? 0 : -16}deg) translateY(${(1 - k) * 30}px) scale(${sc})`);
      cards[i].style.pointerEvents = live ? 'auto' : 'none';
      if (!live) cards[i].classList.remove('lift');
    });

    const oIn = easeOut(lin(T, 7.7, 8.1));
    if (T < 8.8) slideManual = null;
    const goal = slideManual ?? lin(T, 8.85, 9.3);
    slideMix += (goal - slideMix) * (slideManual === null ? 1 : 0.12);
    const sm = slideMix;
    show(s1, oIn * (1 - sm), `translateY(-50%) scale(${1.25 - 0.25 * oIn})`);
    show(s2, oIn * sm, 'translateY(-50%)');
    s1.style.pointerEvents = s1.style.visibility === 'visible' && sm < 0.5 ? '' : 'none';
    s1.querySelector('.pill').style.pointerEvents = sm < 0.5 ? 'auto' : 'none';
    s2.querySelector('.pill').style.pointerEvents = sm >= 0.5 ? 'auto' : 'none';
    const arrowOp = lin(T, 8.75, 9);
    arrows.forEach((a) => show(a, arrowOp));
    show(dots, oIn);
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === (sm >= 0.5 ? 1 : 0)));
  };

  /* ---------- Interacciones ---------- */
  $('.arrow--next').addEventListener('click', () => { slideManual = 1; });
  $('.arrow--prev').addEventListener('click', () => { slideManual = 0; });
  zone.addEventListener('pointerenter', () => zone.classList.add('open'));
  zone.addEventListener('pointerleave', () => zone.classList.remove('open'));
  zone.addEventListener('focusin', () => zone.classList.add('open'));
  let lifting;
  const lift = (on) => {
    clearTimeout(lifting);
    cards[2].classList.add('lifting');
    cards[2].classList.toggle('lift', on);
    lifting = setTimeout(() => cards[2].classList.remove('lifting'), 550);
  };
  cards[2].addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') lift(true); });
  cards[2].addEventListener('pointerleave', () => lift(false));

  /* ---------- Bucle ---------- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let p = null, before = performance.now(), dir = 1;
  const loop = (now) => {
    const dt = Math.min((now - before) / 1000, 0.05);
    before = now;
    // Pasado el recorrido no hay nada que dibujar
    if (scrollY < max + innerHeight) {
      const target = clamp(scrollY / max);
      if (p === null || reduced.matches) p = target;
      else {
        if (Math.abs(target - p) > 1e-4) dir = target > p ? 1 : -1;
        p += (target - p) * (1 - Math.exp(-dt * 9));
      }
      if (Math.abs(target - p) < 1e-4) p = target;
      const T = p * 9.8;
      // Solo se vuelve a dibujar la escena cuando algo cambió
      const settling = slideManual !== null && Math.abs(slideManual - slideMix) > 0.005;
      if (T !== drawn || settling) { render(T); drawn = T; }
      drawFilm(filmTime(T), dir);
    }
    requestAnimationFrame(loop);
  };

  addEventListener('resize', resize);
  resize();
  // La película se prepara cuando la página ya respondió
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
  idle(startDecode, { timeout: 250 }); // sin esperar a las fotos
  requestAnimationFrame(loop);
})();
