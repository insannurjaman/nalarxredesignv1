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
varying float hue;
void main(){
 float seed=fract(grain.y*131.56+grain.x*37.9);
 float k=smoothstep(0.,1.,clamp((progress-.25*seed)/.75,0.,1.));
 hue=k;
 float pulse=sin(k*3.14159265);
 vec3 p=mix(origin,pos,k);
 float mist=1.-smoothstep(.18,.49,grain.x);
 float phase=grain.x*91.+grain.y*42.;
 float brain=mix(1.-step(.5,forms.x),1.-step(.5,forms.y),k);
 float worker=mix(1.-abs(forms.x-1.),1.-abs(forms.y-1.),k);
 float vault=1.-brain-worker;
 float blink=1.-smoothstep(.015,.135,abs(time-5.16));
 blink+=1.-smoothstep(.015,.115,abs(time-6.39));
 float ux=(p.x*.98723-p.y*.15932)+.078125;
 float uy=(p.x*.15932+p.y*.98723)-.05625;
 float eye=1.-smoothstep(.063,.186,abs(abs(ux)-.21875));
 float move=worker*blink*eye*sign(uy)*.112*(1.-smoothstep(.125,.31,abs(uy)));
 p.xy-=vec2(.15932,.9872)*move;
 float wave=sin(time*2.3);
 float a=.19*sin(time*1.46)*(1.-.81*vault)+tilt.x;
 float b=.095*sin(time*2.15)*(1.-vault)+tilt.y;
 p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
 p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz;
 p.xy*=1.+.14*p.z;
 p.xy+=mist*.055*(1.-gather)*vec2(sin(phase+time*1.4),cos(phase+time*1.3));
 p.y+=.029*sin(time*2.24)*worker;
 p.xy*=1.+brain*.022*wave;
 p.xy+=brain*.013*vec2(cos(4.*p.y+time),sin(4.*p.x+time*.36));
 float movement=.045+mist*.22+seed*seed*.119;
 p.xy+=pulse*movement*vec2(sin(phase),cos(phase));
 p.xy+=pulse*.12*vec2(-p.y,p.x);
 p.xy*=1.-.04*gather-.04*pulse;
 gl_Position=vec4(p.x*.9142857,-p.y*1.032258,0.,1.);
 float scan=1.-smoothstep(.02,.19,abs(p.y-(time-5.85)*2.));
 float neural=1.-smoothstep(.01,.15,abs(length(p.xy)-fract(time*.76)));
 float lock=1.-smoothstep(.03,.18,abs(p.y-(time-8.78)*2.1));
 float flash=brain*neural+worker*scan+vault*lock;
 gl_PointSize=max(1.,scale*grain.y*(1.+.22*flash+.10*p.z));
 opacity=grain.x*clamp(.92+.41*p.z+.14*sin(p.y*13.+p.x*7.+time*1.6)+.43*flash,.42,1.24);
}
`;
const fragment = `
precision mediump float;
uniform vec3 ink;
uniform vec3 prior;
varying float opacity;
varying float hue;
void main(){
 float a=opacity*(1.-smoothstep(.30,.50,length(gl_PointCoord-vec2(.5))));
 gl_FragColor=vec4(mix(prior,ink,hue)*a,a);
}
`;
const day = [
  [0.055, 0.19, 0.92],
  [1, 0.235, 0.035],
  [0.058, 0.078, 0.11],
];
const night = [
  [0.425, 0.609, 1],
  [1, 0.415, 0.179],
  [0.89, 0.94, 1],
];
function smooth(time: number, start: number, duration: number) {
  const f = Math.max(0, Math.min(1, (time - start) / duration));
  return f * f * (3 - 2 * f);
}

// The DOM and the shader read the same playhead, including on tab restore.
export function heroParticles(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniforms = Object.fromEntries(
    [
      "time",
      "progress",
      "forms",
      "scale",
      "gather",
      "prior",
      "ink",
      "tilt",
    ].map((n) => [n, gl.getUniformLocation(program, n)]),
  );
  const origin = gl.getAttribLocation(program, "origin"),
    pos = gl.getAttribLocation(program, "pos"),
    grain = gl.getAttribLocation(program, "grain");
  for (const slot of [origin, pos, grain]) gl.enableVertexAttribArray(slot);
  const buffers: WebGLBuffer[] = [];
  let count = 0,
    bound = -1;
  const worker = new Worker(
    new URL("./hero-points.worker.ts", import.meta.url),
  );
  worker.onmessage = ({ data }: MessageEvent<Float32Array>) => {
    const buffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    count = data.length / 5;
    buffers.push(buffer);
    if (buffers.length === 3) worker.terminate();
  };
  const hide = () => {
    delete canvas.dataset.active;
  };
  canvas.addEventListener("webglcontextlost", hide);
  return {
    draw(t: number, dark: boolean) {
      if (buffers.length < 3 || gl.isContextLost()) return;
      const from = t < 7.98 ? 0 : t < 12 ? 1 : 2;
      const to = (from + 1) % 3;
      if (bound !== from) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[from]);
        gl.vertexAttribPointer(origin, 3, gl.FLOAT, false, 20, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[to]);
        gl.vertexAttribPointer(pos, 3, gl.FLOAT, false, 20, 0);
        gl.vertexAttribPointer(grain, 2, gl.FLOAT, false, 20, 12);
        bound = from;
      }
      const blend = smooth(t, [4, 7.98, 12][from], [0.84, 0.82, 0.8][from]);
      const color = dark ? night : day;
      const idle =
        t < 9.2 ? t : 9.2 + 0.6 * (1 - Math.max(0, 1 - (t - 9.2) / 1.2) ** 2);
      gl.uniform1f(uniforms.time, from === 2 ? idle * (1 - blend) : idle);
      gl.uniform1f(uniforms.progress, blend);
      gl.uniform1f(uniforms.scale, 1.73 * (dark ? 1.25 : 1.12));
      gl.uniform2f(uniforms.forms, from, to);
      gl.uniform2f(
        uniforms.tilt,
        0.035 + 0.12 * (smooth(t, 4.6, 0.69) - smooth(t, 6.55, 0.55)),
        0.025,
      );
      gl.uniform1f(
        uniforms.gather,
        (smooth(t, 1.68, 0.43) - smooth(t, 2.32, 0.45)) * 0.78 +
          (smooth(t, 8.58, 0.45) - smooth(t, 12, 0.8)) * 0.75,
      );
      gl.uniform3fv(uniforms.prior, color[from]);
      gl.uniform3fv(uniforms.ink, color[to]);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
      if (!canvas.dataset.active) canvas.dataset.active = "true";
    },
    dispose() {
      worker.terminate();
      canvas.removeEventListener("webglcontextlost", hide);
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
      hide();
    },
  };
}
