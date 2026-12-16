import { agentRGB } from "./agentColors.mjs";
import { agentField } from "./agents.mjs";
import { field } from "./field.mjs";
const vertex = `
precision highp float;
attribute vec3 pos;
attribute vec3 origin;
attribute vec2 grain;
uniform float time;
uniform float scale;
uniform float progress;
uniform vec2 forms;
uniform vec2 tilt;
uniform float gather;
varying float opacity;
void main(){
 vec3 p=mix(origin,pos,smoothstep(.0,1.,progress));
 float k=smoothstep(0.,1.,progress);
 float wave=sin(time*.39);
 // Brain breathes, Workers scan the visor, Vault holds its edges.
 vec2 flowing=vec2(1.-step(.5,forms.x),1.-step(.5,forms.y));
 vec2 loopWeight=1.-abs(forms-1.);
 float breath=mix(flowing.x,flowing.y,k);
 float flow=mix(loopWeight.x,loopWeight.y,k);
 float a=.18*sin(time*.94)+tilt.x;
 float b=.115*sin(time*1.2)+tilt.y;
 p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
 p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz;
 float phase=grain.x*91.+grain.y*42.;
 float mist=1.-smoothstep(.14,.39,grain.x);
  p.xy+=mist*.069*(1.-gather)*vec2(sin(phase+time*1.12),cos(phase+time*.87));
  p.y+=.018*sin(time*1.42);
  float sweep=sin(time*2.+p.x*6.3);
  p.z+=flow*.057*sweep*(1.-gather*.8);
  p.xy*=1.+breath*.022*sin(time*1.7)*(1.-gather*.5);
  p.xy+=.019*wave*breath*(1.-gather)*vec2(cos(4.*p.y+time*.33),sin(4.*p.x+time*.36));
  // Data unifying: the grains settle onto the shape and draw slightly inward.
  p.xy*=1.-.048*gather;
 p.xy+=sin(progress*3.14159)*.28*vec2(sin(phase),cos(phase));
 gl_Position=vec4(p.x*.9142857,-p.y*1.032258,0.,1.);
 gl_PointSize=max(1.,scale*grain.y);
 opacity=grain.x*clamp(.88+.19*p.z+.24*sin(p.y*13.+p.x*7.+time*1.6)+flow*.24*sweep,.4,1.18);
}`;
const fragment = `
precision mediump float;
uniform vec3 ink;
uniform vec3 prior;
uniform highp float progress;
varying float opacity;
void main(){
 float a=opacity*(1.-smoothstep(.31,.50,length(gl_PointCoord-vec2(.5))));
 gl_FragColor=vec4(mix(prior,ink,smoothstep(.0,1.,progress))*a,a);
}`;
export type Scene = { index: number; dark: boolean; paused: boolean; gather?: number };
export type Renderer = { update: (scene: Scene) => void; dispose: () => void };
export function animate(
  canvas: HTMLCanvasElement,
  initial: Scene,
  onError: () => void,
): Renderer | void {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return onError();
  const program = gl.createProgram()!;
  for (const [type, text] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return onError();
  }
  gl.useProgram(program);
  // The same parameter coordinates are used for every shape. Blend between
  // corresponding points on the GPU, and keep only visited shapes in memory.
  const buffers = new Map<number, WebGLBuffer>();
  let count = 0;
  function bind(index: number, origin: boolean) {
    if (!buffers.has(index)) {
      const data =
        index < 3
          ? field(index)
          : index >= 3 + agentRGB.length
            ? field(index - agentRGB.length)
            : agentField(index - 3);
      count = data.length / 5;
      const buffer = gl!.createBuffer()!;
      buffers.set(index, buffer);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
      gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.STATIC_DRAW);
    }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffers.get(index)!);
    const attribute = (name: string, n: number, offset: number) => {
      const slot = gl!.getAttribLocation(program, name);
      gl!.vertexAttribPointer(slot, n, gl!.FLOAT, false, 20, offset);
      gl!.enableVertexAttribArray(slot);
    };
    if (origin) attribute("origin", 3, 0);
    else {
      attribute("pos", 3, 0);
      attribute("grain", 2, 12);
    }
  }
  let scene = initial,
    progress = 1;
  bind(scene.index, true);
  bind(scene.index, false);
  const loc = (name: string) => gl.getUniformLocation(program, name);
  const t = loc("time"),
    scale = loc("scale"),
    tilt = loc("tilt"),
    blend = loc("progress"),
    gatherLoc = loc("gather");
  const ink = loc("ink"),
    prior = loc("prior"),
    forms = loc("forms");
  const lightColors = [
    [0.025, 0.16, 0.79],
    [0.95, 0.24, 0.062],
    [0.055, 0.083, 0.14],
  ];
  const darkColors = [
    [0.51, 0.64, 1],
    [1, 0.44, 0.28],
    [0.87, 0.9, 0.97],
  ];
  let previous = initial.index;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const resize = () => {
    canvas.width = Math.min(
      1560,
      Math.max(
        740,
        Math.round(canvas.clientWidth * Math.max(1.8, devicePixelRatio)),
      ),
    );
    canvas.height = Math.round((canvas.width * 1240) / 1400);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(scale, (canvas.width / 1400) * 2.54);
    play();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let frame = 0,
    last = 0,
    elapsed = 0,
    visible = false,
    tx = 0,
    ty = 0,
    x = 0,
    y = 0,
    gv = 0,
    gT = 0;
  function draw(now: number) {
    if (!scene.paused) {
      frame = requestAnimationFrame(draw);
      if (now - last < 32) return;
      const dt = Math.min(0.055, (now - last) / 1000);
      elapsed += dt;
      progress = Math.min(
        1,
        progress +
          (scene.index < 3
            ? dt / 1.1
            : Math.min(0.13, (now - last) / 1000) / 0.58),
      );
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      gv += (gT - gv) * 0.07;
    }
    last = now;
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform1f(t, elapsed);
    gl!.uniform2f(tilt, x, y);
    gl!.uniform1f(gatherLoc, gv);
    gl!.uniform1f(blend, progress);
    gl!.drawArrays(gl!.POINTS, 0, count);
    if (!canvas.dataset.active) {
      canvas.dataset.active = "true";
    }
  }
  function play() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function update(next: Scene) {
    if (next.index !== scene.index) {
      previous = scene.index;
      bind(scene.index, true);
      bind(next.index, false);
      progress = next.paused ? 1 : 0;
      last = performance.now();
    }
    if (next.paused) progress = 1;
    gT = next.gather ?? 0;
    scene = next;
    const colors = next.dark ? darkColors : lightColors;
    const color = (index: number) =>
      index < 3
        ? colors[index]
        : index >= 3 + agentRGB.length
          ? colors[0]
          : agentRGB[index - 3][Number(next.dark)];
    gl!.uniform2f(forms, Math.min(previous, 2), Math.min(next.index, 2));
    gl!.uniform3fv(prior, color(previous));
    gl!.uniform3fv(ink, color(next.index));
    play();
  }
  resize();
  update(initial);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  io.observe(canvas);
  const move = (e: PointerEvent) => {
    tx = (e.offsetX / canvas.clientWidth - 0.5) * 0.47;
    ty = (e.offsetY / canvas.clientHeight - 0.5) * 0.39;
  };
  const reset = () => {
    tx = ty = 0;
  };
  document.addEventListener("visibilitychange", play);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", reset);
  canvas.addEventListener("webglcontextlost", onError);
  function dispose() {
    cancelAnimationFrame(frame);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", play);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("webglcontextlost", onError);
    buffers.forEach((buffer) => gl!.deleteBuffer(buffer));
    gl!.deleteProgram(program);
    delete canvas.dataset.active;
  }
  return { update, dispose };
}
