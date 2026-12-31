// Standalone preview of the same GLSL program used by React Three Fiber.
import { coords, scenes, vertexShader, fragmentShader } from "../app/field.ts";
function start() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { antialias: false });
  if (!gl) return;
  const program = gl.createProgram();
  function shader(kind, source) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, "precision highp float;\n" + source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  shader(
    gl.VERTEX_SHADER,
    "attribute vec3 position;uniform mat4 projectionMatrix,modelViewMatrix;" +
      vertexShader,
  );
  shader(gl.FRAGMENT_SHADER, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, coords, gl.STATIC_DRAW);
  const slot = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(slot);
  gl.vertexAttribPointer(slot, 3, gl.FLOAT, false, 0, 0);
  const loc = (k) => gl.getUniformLocation(program, k);
  const time = loc("time"),
    mode = loc("mode"),
    color = loc("tint");
  gl.uniformMatrix4fv(
    loc("modelViewMatrix"),
    false,
    [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  );
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const root = document.documentElement;
  const layer = document.createElement("div");
  layer.className = "space";
  layer.setAttribute("aria-hidden", "true");
  layer.append(canvas);
  document.body.append(layer);
  let level = 0,
    frames = 0,
    slow = 0,
    stamp = 0,
    raf;
  function resize() {
    const dpr = level === 0 ? Math.min(1.5, devicePixelRatio) : 0.8;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    gl.viewport(0, 0, canvas.width, canvas.height);
    const s = Math.min(innerWidth * 0.4, innerHeight * 0.68);
    gl.uniformMatrix4fv(loc("projectionMatrix"), false, [
      s / innerWidth,
      0,
      0,
      0,
      0,
      s / innerHeight,
      0,
      0,
      0,
      0,
      0.25,
      0,
      0.49,
      0,
      0,
      1,
    ]);
  }
  function paint(now) {
    const [m, hex] = scenes[root.dataset.scene] || scenes.home;
    gl.uniform1f(time, now / 1000);
    gl.uniform1f(mode, m);
    gl.uniform3fv(
      color,
      hex
        .slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16) / 255),
    );
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, level < 2 ? 6000 : 1800);
    frames++;
    if (now - stamp >= 2000) {
      slow = (frames * 1000) / (now - stamp) < 36 ? slow + 1 : 0;
      if (slow >= 2 && level < 3) {
        level++;
        slow = 0;
        resize();
      }
      root.dataset.quality = "WebGL " + (3 - level);
      root.classList.toggle("low", level === 3);
      stamp = now;
      frames = 0;
    }
    raf = requestAnimationFrame(paint);
  }
  function toggle() {
    cancelAnimationFrame(raf);
    layer.hidden = root.classList.contains("still") || document.hidden;
    if (!layer.hidden) {
      stamp = performance.now();
      frames = 0;
      raf = requestAnimationFrame(paint);
    }
  }
  canvas.addEventListener("webglcontextlost", () => {
    cancelAnimationFrame(raf);
    removeEventListener("resize", resize);
    removeEventListener("mo:settings", toggle);
    document.removeEventListener("visibilitychange", toggle);
    layer.remove();
    delete root.dataset.quality;
  });
  addEventListener("resize", resize);
  addEventListener("mo:settings", toggle);
  document.addEventListener("visibilitychange", toggle);
  resize();
  toggle();
}
function ready() {
  if (document.documentElement.classList.contains("still")) return;
  removeEventListener("mo:settings", ready);
  start();
}
addEventListener("mo:settings", ready);
ready();
