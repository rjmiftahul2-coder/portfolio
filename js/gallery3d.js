/* ============================================================
   Orbital project gallery — original Three.js implementation.

   Composition: three concentric, slightly tilted rings of
   project screens orbiting a central identity. Panels are
   billboarded so text stays readable while the rings turn.

   Interaction: drag (pointer/touch) with inertia, hover
   highlight, keyboard rotation through app.js, click to open.
   Falls back to `null` when WebGL cannot start.
   ============================================================ */

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js";

const TAU = Math.PI * 2;
const BLUE = 0x2e4de8;
const BG = 0x05080f;

/* ---------- screen texture ---------------------------------- */

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawScreen(project, index, variant) {
  const W = 720;
  const H = 450;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Base surface with a restrained vertical wash.
  const wash = ctx.createLinearGradient(0, 0, 0, H);
  wash.addColorStop(0, "#2a3a63");
  wash.addColorStop(0.5, "#1a2440");
  wash.addColorStop(1, "#0e1526");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, W, H);

  // Fine measure grid — a drafting surface, not decoration.
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
    ctx.stroke();
  }
  for (let y = 40; y < H; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }

  // Outer hairline.
  ctx.strokeStyle = "rgba(255,255,255,0.24)";
  ctx.strokeRect(0.5, 0.5, W - 1, H - 1);

  // Header row.
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = '500 17px "Geist", system-ui, sans-serif';
  ctx.textBaseline = "middle";
  ctx.fillText(String(index).padStart(2, "0"), 34, 40);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = '500 15px "Geist", system-ui, sans-serif';
  ctx.fillText(project.categoryLabel.toUpperCase(), W - 34, 40);
  ctx.textAlign = "left";

  // Blue rule.
  ctx.fillStyle = "#2E4DE8";
  ctx.fillRect(34, 62, 54, 3);

  if (variant === "cover") {
    // Title, wrapped to at most two lines.
    const maxWidth = W - 68;
    ctx.font = '400 62px "Instrument Serif", Georgia, serif';
    ctx.fillStyle = "#ffffff";
    const words = project.title.split(" ");
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);

    const startY = H - 132 - (lines.length - 1) * 62;
    lines.forEach((text, i) => {
      ctx.fillText(text, 34, startY + i * 62);
    });

    ctx.font = '400 19px "Geist", system-ui, sans-serif';
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillText(project.type, 34, H - 62);

    // Status chip.
    const chip = project.tag.toUpperCase();
    ctx.font = '500 14px "Geist", system-ui, sans-serif';
    const chipW = ctx.measureText(chip).width + 34;
    ctx.strokeStyle = "rgba(46,77,232,0.9)";
    ctx.lineWidth = 1;
    roundRect(ctx, W - 34 - chipW, H - 78, chipW, 32, 16);
    ctx.stroke();
    ctx.fillStyle = "#7d93f5";
    ctx.beginPath();
    ctx.arc(W - 34 - chipW + 17, H - 62, 3, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillText(chip, W - 34 - chipW + 28, H - 61);
  } else {
    // Spec panel: real values from the data, set as a compact sheet.
    ctx.fillStyle = "#ffffff";
    ctx.font = '400 40px "Instrument Serif", Georgia, serif';
    ctx.fillText(project.title, 34, 120);

    const rows = [
      ["STACK", project.tech.join(" / ")],
      ["STATUS", project.status.replace(" — not published", "")],
      ["SCREENS", project.screens.split(".")[0]]
    ];

    let y = 186;
    rows.forEach(([key, value]) => {
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.moveTo(34, y);
      ctx.lineTo(W - 34, y);
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.font = '500 13px "Geist", system-ui, sans-serif';
      ctx.fillText(key, 34, y + 26);

      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.font = '400 19px "Geist", system-ui, sans-serif';
      const clipped = value.length > 44 ? `${value.slice(0, 43)}…` : value;
      ctx.fillText(clipped, 130, y + 26);
      y += 64;
    });

    ctx.fillStyle = "#2E4DE8";
    ctx.fillRect(34, y + 18, 8, 34);
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.font = '400 17px "Geist", system-ui, sans-serif';
    ctx.fillText(project.idea.slice(0, 62), 56, y + 36);
  }

  return canvas;
}

/* ---------- helpers ----------------------------------------- */

function shortestAngle(from, to) {
  return ((((to - from) % TAU) + TAU + Math.PI) % TAU) - Math.PI;
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch (error) {
    return false;
  }
}

/* ---------- gallery ----------------------------------------- */

export function createGallery(options) {
  const { canvas, projects, reducedMotion } = options;
  const onHover = options.onHover || (() => {});
  const onSelect = options.onSelect || (() => {});

  if (!isWebGLAvailable()) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setClearColor(0x000000, 0);
  } catch (error) {
    return null;
  }

  const scene = new THREE.Scene();
  scene.background = null;
  scene.fog = new THREE.FogExp2(BG, 0.0085);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 160);
  camera.position.set(0, 7.6, 22);

  const world = new THREE.Group();
  scene.add(world);

  const mobile = window.matchMedia("(max-width: 719px)");
  const dprCap = () => (mobile.matches ? 1.5 : 2);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap()));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  /* --- particle field --------------------------------------- */
  const particleCount = mobile.matches ? 90 : 280;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 58;
    positions[i * 3 + 1] = (Math.random() - 0.3) * 34;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 46;
  }
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x2e4de8,
    size: 0.075,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* --- textures --------------------------------------------- */
  const textureCache = new Map();
  const disposeTextures = () => {
    textureCache.forEach((texture) => texture.dispose());
    textureCache.clear();
  };

  function textureFor(project, index, variant) {
    const key = `${project.id}-${variant}`;
    if (!textureCache.has(key)) {
      const texture = new THREE.CanvasTexture(
        drawScreen(project, index, variant)
      );
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      textureCache.set(key, texture);
    }
    return textureCache.get(key);
  }

  /* --- rings ------------------------------------------------ */
  const rings = [];
  let panels = [];
  let layoutMode = "";

  const ringMeta = [
    { radius: 9.7, y: 1.15, speed: 0.05, phase: 0.9 },
    { radius: 13.3, y: -0.6, speed: -0.038, phase: 2.5 },
    { radius: 16.7, y: 2.05, speed: 0.028, phase: 4.6 }
  ];

  const panelW = 4.0;
  const panelH = panelW / 1.6;
  const geometry = new THREE.PlaneGeometry(panelW, panelH);

  function buildPanels() {
    panels.forEach((panel) => {
      panel.mesh.geometry.dispose();
      panel.mesh.material.dispose();
      panel.frame.geometry.dispose();
      panel.frame.material.dispose();
    });
    rings.forEach((ring) => world.remove(ring.group));
    rings.length = 0;
    panels = [];

    const isMobile = mobile.matches;
    const isTablet = !isMobile && window.innerWidth < 1100;

    const specs = isMobile
      ? projects.map((project, i) => ({ project, i, variant: "cover" }))
      : projects.flatMap((project, i) => [
          { project, i, variant: "cover" },
          { project, i, variant: "spec" }
        ]);

    const ringTotal = isMobile ? 2 : 3;
    const buckets = Array.from({ length: ringTotal }, () => []);
    specs.forEach((spec, index) => {
      buckets[index % ringTotal].push(spec);
    });

    // Distribute evenly, then position each bucket on its own ring.
    const perRingCounts = buckets.map((bucket) => bucket.length);
    const ordered = [];
    const maxCount = Math.max(...perRingCounts);
    for (let column = 0; column < maxCount; column++) {
      buckets.forEach((bucket, ringIndex) => {
        if (bucket[column]) ordered.push({ ...bucket[column], ringIndex });
      });
    }

    ringMeta.slice(0, ringTotal).forEach((meta, ringIndex) => {
      const group = new THREE.Group();
      group.rotation.y = meta.phase;
      world.add(group);

      const ring = {
        group,
        radius: meta.radius * (isMobile ? 0.82 : isTablet ? 0.94 : 1),
        y: meta.y,
        speed: reducedMotion ? 0 : meta.speed,
        velocity: 0,
        target: null
      };
      rings.push(ring);
    });

    const totals = rings.map(() => 0);
    ordered.forEach(({ project, i, variant, ringIndex }) => {
      totals[ringIndex] += 1;
    });

    const seen = rings.map(() => 0);
    ordered.forEach(({ project, i, variant, ringIndex }) => {
      const ring = rings[ringIndex];
      const count = totals[ringIndex];
      const slot = seen[ringIndex]++;
      const angle = (slot / count) * TAU;
      const mesh = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({
          map: textureFor(project, i + 1, variant),
          transparent: true,
          opacity: 1,
          fog: true,
          side: THREE.DoubleSide
        })
      );
      const z = Math.cos(angle) * ring.radius;
      const x = Math.sin(angle) * ring.radius;
      mesh.position.set(x, ring.y + Math.sin(angle * 2) * 0.32, z);
      mesh.userData = { projectIndex: i, id: project.id };

      const halfW = panelW / 2 + 0.012;
      const halfH = panelH / 2 + 0.012;
      const frameGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-halfW, -halfH, 0),
        new THREE.Vector3(halfW, -halfH, 0),
        new THREE.Vector3(halfW, halfH, 0),
        new THREE.Vector3(-halfW, halfH, 0),
        new THREE.Vector3(-halfW, -halfH, 0)
      ]);
      const frame = new THREE.Line(
        frameGeo,
        new THREE.LineBasicMaterial({
          color: BLUE,
          transparent: true,
          opacity: 0,
          depthWrite: false
        })
      );
      mesh.add(frame);

      ring.group.add(mesh);
      panels.push({
        mesh,
        frame,
        ring,
        angle,
        variant,
        projectIndex: i,
        baseOpacity: 0.92
      });
    });

    layoutMode = isMobile ? "mobile" : isTablet ? "tablet" : "desktop";
    fitCamera(true);
  }

  /* --- camera fit ------------------------------------------- */
  let baseDistance = 22;

  function fitCamera(immediate) {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    const aspect = width / Math.max(height, 1);
    camera.aspect = aspect;

    const outer = rings.length ? rings[rings.length - 1].radius : 12;
    const vFov = (camera.fov * Math.PI) / 180;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    const neededH = (outer * 1.98) / 2 / Math.tan(hFov / 2);
    const neededV = (outer * 1.16) / 2 / Math.tan(vFov / 2);
    baseDistance = Math.max(neededH, neededV, 17);

    camera.updateProjectionMatrix();
    if (immediate) applyScroll(scrollProgress, true);
  }

  /* --- scroll ----------------------------------------------- */
  let scrollProgress = 0;

  function applyScroll(progress, immediate) {
    scrollProgress = progress;
    const targetY = 7.6 + progress * 4.6;
    const targetZ = baseDistance + progress * 7.5;
    if (immediate) {
      camera.position.set(0, targetY, targetZ);
      camera.lookAt(0, 0.1, 0);
      camera.updateMatrixWorld();
    }
    camTarget.set(0, targetY, targetZ);
    lookTarget.set(0, 0.1 - progress * 0.4, 0);
  }

  const camTarget = new THREE.Vector3(0, 7.6, 22);
  const lookTarget = new THREE.Vector3(0, 0.1, 0);
  const SCALE_VEC = new THREE.Vector3(1, 1, 1);
  const parentQuat = new THREE.Quaternion();

  /* --- pointer ---------------------------------------------- */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-10, -10);
  let pointerInside = false;
  let hovered = null;
  let activeRing = null;
  let dragging = false;
  let dragMoved = 0;
  let lastX = 0;
  let lastY = 0;
  let pointerType = "mouse";
  let lastInteraction = 0;

  function updatePointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick() {
    if (!panels.length) return null;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(
      panels.map((panel) => panel.mesh),
      false
    );
    if (!hits.length) return null;
    const mesh = hits[0].object;
    return panels.find((panel) => panel.mesh === mesh) || null;
  }

  function setHovered(panel) {
    if (hovered === panel) return;
    hovered = panel;
    if (panel) {
      onHover(panel.projectIndex);
      canvas.style.cursor = dragging ? "grabbing" : "pointer";
    } else {
      onHover(-1);
      canvas.style.cursor = "grab";
    }
  }

  canvas.style.cursor = "grab";
  canvas.style.touchAction = "pan-y";

  canvas.addEventListener("pointerdown", (event) => {
    pointerType = event.pointerType;
    dragging = true;
    dragMoved = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    activeRing = (hovered && hovered.ring) || rings[rings.length - 1] || null;
    if (activeRing) activeRing.target = null;
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
    lastInteraction = performance.now();
  });

  canvas.addEventListener("pointermove", (event) => {
    updatePointer(event);
    pointerInside = true;
    if (dragging && activeRing) {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      lastX = event.clientX;
      lastY = event.clientY;
      activeRing.velocity = dx * 0.0042;
      activeRing.targetAngle = null;
      lastInteraction = performance.now();
    }
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;
    canvas.style.cursor = hovered ? "pointer" : "grab";
    if (event && event.pointerId !== undefined && canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (dragMoved < 7 && pointerInside) {
      updatePointer(event);
      const panel = pick();
      if (panel) {
        setSelected(panel.projectIndex, false);
        onSelect(panel.projectIndex);
      }
    }
  }

  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("pointerleave", () => {
    pointerInside = false;
    if (!dragging) setHovered(null);
  });

  /* --- selection -------------------------------------------- */
  let selected = 0;

  function setSelected(index, animate) {
    if (index < 0 || index >= projects.length) return;
    selected = index;
    panels.forEach((panel) => {
      const isTarget = panel.projectIndex === index;
      panel.targetOpacity = isTarget ? 1 : 0.84;
      panel.targetScale = isTarget ? 1.045 : 1;
      if (isTarget) {
        const ring = panel.ring;
        ring.velocity = 0;
        if (animate) {
          ring.targetAngle =
            ring.group.rotation.y +
            shortestAngle(ring.group.rotation.y, -panel.angle);
        }
      }
    });
  }

  function nudge(direction) {
    if (!rings.length) return;
    const ring = rings[0];
    ring.targetAngle = null;
    ring.velocity += direction * 0.09;
    lastInteraction = performance.now();
  }

  /* --- loop -------------------------------------------------- */
  let running = true;
  let visible = true;
  let lastTime = performance.now();
  const clockStart = lastTime;

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (running && visible) {
      // Rings: passive drift, drag inertia, and targeted easing.
      rings.forEach((ring) => {
        if (ring.targetAngle !== null && ring.targetAngle !== undefined) {
          const delta = shortestAngle(ring.group.rotation.y, ring.targetAngle);
          ring.group.rotation.y += delta * Math.min(1, dt * 4.2);
          if (Math.abs(delta) < 0.004) ring.targetAngle = null;
        }
        ring.group.rotation.y += ring.velocity;
        ring.velocity *= 0.93;
        if (Math.abs(ring.velocity) < 0.00002) ring.velocity = 0;
        ring.group.rotation.y += ring.speed * dt;
      });

      // Camera easing toward scroll-derived target.
      camera.position.lerp(camTarget, 1 - Math.pow(0.001, dt));
      camera.lookAt(lookTarget);
      camera.updateMatrixWorld();

      particles.rotation.y += dt * 0.014;
      particles.position.y = Math.sin((now - clockStart) / 9000) * 0.6;

      // Hover / selection weighting.
      panels.forEach((panel) => {
        const isHovered = hovered === panel;
        const wantsBlue = isHovered || panel.projectIndex === selected;
        panel.mesh.material.opacity +=
          ((isHovered ? 1 : panel.targetOpacity || 0.9) - panel.mesh.material.opacity) * 0.12;
        const scale = isHovered ? 1.07 : panel.targetScale || 1;
        panel.mesh.scale.lerp(SCALE_VEC.set(scale, scale, 1), 0.14);
        panel.frame.material.opacity +=
          ((wantsBlue ? (isHovered ? 1 : 0.45) : 0) - panel.frame.material.opacity) * 0.12;

        // Billboard so screen text stays legible through rotation.
        // Compensate for the ring's world rotation, otherwise panels
        // on the far side present their back face and read mirrored.
        if (panel.mesh.parent) {
          panel.mesh.parent.getWorldQuaternion(parentQuat);
          parentQuat.invert();
          panel.mesh.quaternion.copy(parentQuat).multiply(camera.quaternion);
        }

        // Gentle bob.
        if (!reducedMotion) {
          panel.mesh.position.y =
            panel.ring.y +
            Math.sin(panel.angle * 2) * 0.32 +
            Math.sin(now / 2600 + panel.angle) * 0.07;
        }
      });

      if (pointerInside && !dragging && pointerType === "mouse") {
        setHovered(pick());
      }

      renderer.render(scene, camera);
    }

    requestAnimationFrame(frame);
  }

  /* --- lifecycle -------------------------------------------- */
  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap()));
    renderer.setSize(width, height, false);
    fitCamera(false);
  }

  const nextMode = () =>
    mobile.matches ? "mobile" : window.innerWidth < 1100 ? "tablet" : "desktop";

  const onResize = () => {
    if (nextMode() !== layoutMode) buildPanels();
    resize();
  };

  window.addEventListener("resize", onResize, { passive: true });

  const heroObserver = new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    },
    { threshold: 0.02 }
  );
  heroObserver.observe(canvas);

  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    lastTime = performance.now();
  });

  /* --- initial layout --------------------------------------- */
  resize();
  buildPanels();
  panels.forEach((panel) => {
    panel.targetOpacity = panel.projectIndex === 0 ? 1 : 0.84;
    panel.targetScale = panel.projectIndex === 0 ? 1.045 : 1;
  });
  setSelected(0, true);

  // Textures must be redrawn once webfonts resolve, or canvas type
  // falls back to system serif.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      disposeTextures();
      panels.forEach((panel) => {
        panel.mesh.material.map = textureFor(
          projects[panel.projectIndex],
          panel.projectIndex + 1,
          panel.variant
        );
        panel.mesh.material.needsUpdate = true;
      });
    });
  }

  requestAnimationFrame(frame);

  return {
    setScroll: (progress) => applyScroll(progress, false),
    prev: () => nudge(1),
    next: () => nudge(-1),
    select: (index) => setSelected(index, true),
    focus: () => canvas.focus(),
    dispose: () => {
      window.removeEventListener("resize", onResize);
      heroObserver.disconnect();
      cancelAnimationFrame(frame);
      disposeTextures();
      geometry.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    }
  };
}
