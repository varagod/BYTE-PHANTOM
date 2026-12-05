(function () {
  "use strict";

  const canvas = document.getElementById("phantomBackdrop");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const source = new Image();
  source.src = "assets/brand/mark.svg";
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const names = [
    "IDENTITY TRACE", "LEFT GLANCE", "RIGHT GLANCE", "LEFT PROFILE", "RIGHT PROFILE",
    "ASCII RECONSTRUCT", "SIGNAL CORRUPTION", "GHOST ECHO ARRAY", "DITHER COLLAPSE", "PHANTOM CORE"
  ];
  const glyphs = " .,:;irsXA253hMHGS#9B&@";
  const matrix = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  const pageScenes = { dashboard:0, operations:6, terminal:5, profiles:7, logs:8, settings:9 };

  let width = 0, height = 0, ratio = 1, scene = 0, sceneStarted = performance.now();
  let paused = false, frameStamp = 0, raf = 0, autoTimer = 0, ready = false;
  const dither = document.createElement("canvas");
  const ascii = document.createElement("canvas");
  const size = 144;

  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 1.45);
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function buildImageFields() {
    if (!source.complete || !source.naturalWidth) return;
    const raw = document.createElement("canvas");
    raw.width = size;
    raw.height = size;
    const rawCtx = raw.getContext("2d", { willReadFrequently: true });
    rawCtx.fillStyle = "#000";
    rawCtx.fillRect(0, 0, size, size);
    rawCtx.drawImage(source, 0, 0, size, size);
    const pixels = rawCtx.getImageData(0, 0, size, size).data;

    dither.width = size;
    dither.height = size;
    const dctx = dither.getContext("2d");
    const monochrome = dctx.createImageData(size, size);

    ascii.width = size * 3;
    ascii.height = size * 3;
    const actx = ascii.getContext("2d");
    actx.fillStyle = "#020308";
    actx.fillRect(0, 0, ascii.width, ascii.height);
    actx.font = "5px Consolas, monospace";
    actx.textAlign = "center";
    actx.textBaseline = "middle";

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        const luminance = (pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114) / 255;
        const threshold = (matrix[y % 4][x % 4] / 16 - 0.5) * 0.25;
        const value = luminance + threshold;
        const bit = value > 0.43 ? 255 : 0;
        monochrome.data[i] = bit;
        monochrome.data[i + 1] = bit;
        monochrome.data[i + 2] = bit;
        monochrome.data[i + 3] = 255;

        if (luminance > 0.10) {
          const index = Math.max(0, Math.min(glyphs.length - 1, Math.floor(luminance * (glyphs.length - 1))));
          actx.fillStyle = luminance > 0.66 ? "rgba(238,246,248,.94)" : "rgba(144,166,178,.76)";
          actx.fillText(glyphs[index], x * 3 + 1.5, y * 3 + 1.5);
        }
      }
    }
    dctx.putImageData(monochrome, 0, 0);
    ready = true;
  }

  source.onload = buildImageFields;
  if (source.complete && source.naturalWidth) buildImageFields();

  function drawArchitecture(time) {
    ctx.save();
    ctx.globalAlpha = 0.10;
    ctx.strokeStyle = "#62bdce";
    ctx.lineWidth = 1;
    const originX = width * 0.73;
    const originY = height * 0.51;
    const drift = (time * 0.006) % 42;
    for (let i = -10; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(originX + i * 19, originY);
      ctx.lineTo(originX + i * 68 + drift, height);
      ctx.stroke();
    }
    for (let i = 1; i < 10; i++) {
      const y = originY + (height - originY) * Math.pow(i / 10, 1.7);
      ctx.beginPath();
      ctx.moveTo(width * 0.32, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHead(time, pose, centerX, centerY, drawSize) {
    if (!ready) return;
    const yaw = [0,-1,1,-1.7,1.7,0,0,0,0,0][pose];
    const tilt = [0,-0.035,0.035,-0.10,0.10,0,0,0,0,0][pose];
    const drawWidth = drawSize * ((pose === 3 || pose === 4) ? 0.86 : 1);
    const band = 2;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(tilt + Math.sin(time * 0.00042 + pose) * 0.009);
    ctx.transform(1, 0, yaw * 0.16, 1, 0, 0);

    for (let y = 0; y < size; y += band) {
      const curved = Math.sin((y / size) * Math.PI);
      let offset = yaw * drawSize * 0.105 * curved;
      if (pose === 1 || pose === 2) offset += Math.sin(time * 0.0014 + y * 0.12) * drawSize * 0.009;
      if (pose === 6 && Math.random() > 0.72) offset += (Math.random() - 0.5) * drawSize * 0.13;
      if (pose === 8) offset += Math.sin(y * 0.5 + time * 0.002) * drawSize * 0.014;
      const bandHeight = Math.min(band, size - y);
      ctx.globalAlpha = pose === 6 ? 0.70 : pose === 8 ? 0.84 : 0.92;
      ctx.drawImage(dither, 0, y, size, bandHeight,
        -drawWidth / 2 + offset, -drawSize / 2 + (y / size) * drawSize,
        drawWidth, (bandHeight / size) * drawSize + 1);
    }

    if (pose === 6 || pose === 8 || pose === 9) {
      for (let i = 0; i < 11; i++) {
        const sourceY = Math.random() * size;
        const sliceHeight = 1 + Math.random() * 4;
        const offset = (Math.random() - 0.5) * drawSize * (pose === 6 ? 0.16 : 0.065);
        ctx.globalAlpha = 0.48;
        ctx.drawImage(dither, 0, sourceY, size, sliceHeight,
          -drawWidth / 2 + offset, -drawSize / 2 + (sourceY / size) * drawSize,
          drawWidth, (sliceHeight / size) * drawSize + 1);
      }
    }
    ctx.restore();
  }

  function drawAscii(time, centerX, centerY, drawSize) {
    if (!ready) return;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.drawImage(ascii, centerX - drawSize / 2, centerY - drawSize / 2, drawSize, drawSize);
    ctx.globalAlpha = 0.20;
    ctx.fillStyle = "#98f2ff";
    for (let i = 0; i < 9; i++) {
      const y = centerY - drawSize / 2 + ((i * 43 + time * 0.07) % drawSize);
      ctx.fillRect(centerX - drawSize / 2, y, drawSize, 1);
    }
    ctx.restore();
  }

  function drawEchoes(time, centerX, centerY, drawSize) {
    if (!ready) return;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 5; col++) {
        const x = width * 0.49 + col * drawSize * 0.145 + (row % 2) * drawSize * 0.06;
        const y = height * 0.19 + row * drawSize * 0.22;
        ctx.save();
        ctx.globalAlpha = 0.07 + (col === 2 ? 0.10 : 0);
        ctx.translate(x, y);
        ctx.drawImage(dither, -drawSize * 0.09, -drawSize * 0.09, drawSize * 0.18, drawSize * 0.18);
        ctx.restore();
      }
    }
    drawHead(time, 0, centerX, centerY, drawSize * 0.76);
  }

  function drawCity(time) {
    ctx.save();
    const base = height * 0.79;
    ctx.globalAlpha = 0.20;
    for (let i = 0; i < 20; i++) {
      const x = i * width / 19;
      const h = height * (0.055 + ((i * 17) % 12) / 100);
      ctx.fillStyle = "rgba(5,9,15,.8)";
      ctx.fillRect(x, base - h, width / 28, h);
      ctx.strokeStyle = "rgba(110,200,215,.46)";
      ctx.strokeRect(x, base - h, width / 28, h);
      for (let y = base - h + 8; y < base - 4; y += 12) {
        ctx.fillStyle = (i + y) % 3 ? "rgba(113,225,230,.38)" : "rgba(187,116,255,.52)";
        ctx.fillRect(x + 5, y, 2, 3);
      }
    }
    ctx.restore();
  }

  function drawScene(time) {
    ctx.fillStyle = "#05060b";
    ctx.fillRect(0, 0, width, height);
    drawArchitecture(time);

    const centerX = width * 0.72 + Math.sin(time * 0.00022) * width * 0.016;
    const centerY = height * 0.51 + Math.sin(time * 0.00039) * height * 0.021;
    const drawSize = Math.min(width * 0.46, height * 0.70);

    if (scene === 5) drawAscii(time, centerX, centerY, drawSize * 0.98);
    else if (scene === 7) drawEchoes(time, centerX, centerY, drawSize);
    else {
      if (scene === 7) drawCity(time);
      if (scene === 9 && ready) {
        ctx.save();
        ctx.globalAlpha = 0.22;
        ctx.filter = "grayscale(1) contrast(2)";
        ctx.drawImage(source, centerX - drawSize * 0.45, centerY - drawSize * 0.45, drawSize * 0.90, drawSize * 0.90);
        ctx.restore();
        drawHead(time, 0, centerX, centerY, drawSize * 0.74);
      } else {
        drawHead(time, scene, centerX, centerY, drawSize);
      }
    }

    if (scene === 6 || scene === 8) {
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = "#d75e74";
      for (let i = 0; i < 15; i++) {
        const y = (i * height / 15 + time * 0.032) % height;
        ctx.fillRect(0, y, width, 1 + Math.random() * 2);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha = 0.31;
    ctx.strokeStyle = "#65d8e9";
    ctx.setLineDash([2, 8]);
    ctx.strokeRect(width * 0.48, height * 0.14, width * 0.46, height * 0.69);
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(128,223,238,.67)";
    ctx.font = "10px Consolas, monospace";
    ctx.fillText("BP / GENERATED IDENTITY NODE", width * 0.49, height * 0.115);
    ctx.fillText("POSE " + String(scene + 1).padStart(2, "0") + " / " + names[scene], width * 0.49, height * 0.875);
    const reticle = 25 + Math.sin(time * 0.001) * 3;
    ctx.beginPath();
    ctx.arc(centerX, centerY, reticle, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function transitionFlash() {
    const layer = document.getElementById("phantomTransition");
    const burst = document.getElementById("phantomCodeBurst");
    if (!layer || !burst) return;
    layer.style.setProperty("--glitch-y", (18 + Math.random() * 62) + "%");
    layer.style.setProperty("--glitch-height", (12 + Math.random() * 34) + "px");
    burst.replaceChildren();
    const lines = [
      "01001000 01000001 01000011",
      "0xBP :: SIGNAL REBUILD",
      "[PHANTOM] ROUTE SHIFT",
      "// IDENTITY NODE UPDATED",
      "10110101 / GHOST PROTOCOL",
      ":: DATA SHARD / REASSEMBLY ::"
    ];
    for (let i = 0; i < 19; i++) {
      const line = document.createElement("span");
      line.textContent = lines[i % lines.length];
      line.style.setProperty("--line-shift", ((Math.random() - 0.5) * 260) + "px");
      burst.appendChild(line);
    }
    layer.classList.remove("fire");
    burst.classList.remove("fire");
    void layer.offsetWidth;
    layer.classList.add("fire");
    burst.classList.add("fire");
  }

  function updateHud() {
    const text = "BACKGROUND " + String(scene + 1).padStart(2, "0") + " / 10";
    const state = document.getElementById("phantomSceneState");
    const button = document.getElementById("phantomEffectsToggle");
    if (state) state.textContent = text + " · " + names[scene];
    if (button) button.textContent = paused ? "RESUME LOGO" : "PAUSE LOGO";
  }

  function setScene(next, transition) {
    scene = (next + names.length) % names.length;
    sceneStarted = performance.now();
    updateHud();
    if (transition) transitionFlash();
  }

  function navigate(page) {
    const active = document.querySelector(".page.active");
    if (active && active.id === "page-" + page) return;
    const index = Object.prototype.hasOwnProperty.call(pageScenes, page) ? pageScenes[page] : scene;
    setScene(index, true);
    document.body.classList.add("phantom-page-transition");
    window.setTimeout(() => document.body.classList.remove("phantom-page-transition"), 650);
  }

  function nextScene() { setScene(scene + 1, true); }
  function togglePause() { paused = !paused; updateHud(); }

  function render(time) {
    raf = window.requestAnimationFrame(render);
    if (time - frameStamp < 32) return;
    frameStamp = time;
    if (!paused) {
      drawScene(time);
      const age = time - sceneStarted;
      if (age < 850) {
        const progress = 1 - age / 850;
        ctx.save();
        ctx.globalAlpha = progress * 0.20;
        ctx.fillStyle = "#ad7aff";
        ctx.fillRect(width * (1 - progress), 0, width * progress, height);
        ctx.fillStyle = "#baf5f3";
        ctx.font = "11px Consolas, monospace";
        for (let i = 0; i < 45; i++) {
          const x = width * (1 - progress) + (i * 43) % Math.max(1, width * progress);
          const y = (i * 61 + time * 0.15) % height;
          ctx.fillText(["01", "0xBP", "//", "A7"][i % 4], x, y);
        }
        ctx.restore();
      }
    }
  }

  document.getElementById("phantomSceneNext")?.addEventListener("click", nextScene);
  document.getElementById("phantomEffectsToggle")?.addEventListener("click", togglePause);
  window.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") nextScene();
    else if (event.key === "ArrowLeft") setScene(scene - 1, true);
    else if (event.key.toLowerCase() === "p") togglePause();
  });

  window.addEventListener("resize", resize, { passive: true });
  resize();
  updateHud();
  requestAnimationFrame(render);
  autoTimer = window.setInterval(function () {
    if (!paused && !document.hidden) setScene(scene + 1, true);
  }, reducedMotion ? 18000 : 8500);

  window.bytePhantomBackground = Object.freeze({ navigate, next: nextScene, togglePause, setScene: function (n) { setScene(n, true); } });
})();
