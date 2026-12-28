(() => {
  const canvas = document.getElementById('scene');
  if (!canvas) return;

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = reducedQuery.matches;
  const isMobileProfile = () =>
    window.innerWidth <= 820 || window.matchMedia('(pointer: coarse)').matches;
  const mobileInit = isMobileProfile();

  const CONFIG = {
    filaments: mobileInit ? 340 : 600,
    perFilament: mobileInit ? 320 : 600,
    coreRadius: 1.83,
    maxRadius: 15,
    radialExpo: 1.75,
    swirl: 0.8,
    spread: 0.89,
    depth: 2.8,
    curlAmp: 0,
    curlScale: 0.04,
    curlGrow: 1.45,
    flowSpeed: 0.22,
    streamSpeed: 3.8,
    pulseFreq: 8,
    coreFall: 0.02,
    twinkleSpeed: 2.75,
    flipSpeed: 4,
    glyphMix: 0.4,
    pointSize: mobileInit ? 2.85 : 2.4,
    coreBoost: 8,
    brightness: mobileInit ? 2.52 : 2.3,
    saturation: 0.56,
    digitSharp: 1.5,
    haloAmt: 0.8,
    haloFalloff: 1,
    coreColor: '#eaf3ff',
    strandColor: '#aecbff',
    sparkColor: '#bfe6ff',
    coreGlow: 0.35,
    coreSize: 8.7,
    coreSpikes: 0.74,
    autoSpin: 0.105,
    tilt: 0.58,
    parallax: 0.6,
    opacity: 1,
    bgColor: '#0a1326',
    bgColor2: '#04060f',
    coreBg: '#16213f',
    flameColor: '#3a78ff',
    flameColor2: '#9fe0ff',
    flameAmt: 0.22,
    starCount: mobileInit ? 200 : 320,
    starColor: '#cfe2ff',
    starSize: 2,
    starTwinkle: 1.2,
    atmoColor: '#bcd6ff',
    atmoCount: mobileInit ? 96 : 160,
    atmoSize: 14,
    atmoSpeed: 1,
  };

  /* Per-section 3D scroll choreography keyframes */
  const STAGE_KEYFRAMES = {
    hero: {
      posX: 0.0, posY: 0.0, camZ: 17.0, rotX: 0.0, rotY: 0.0,
      curlAmp: 0.0, swirl: 0.8, spread: 0.89, depth: 2.8,
      brightMul: 1.0, coreGlow: 0.35, flameAmt: 0.22,
    },
    workbench: {
      posX: 4.2, posY: 0.1, camZ: 18.2, rotX: -0.52, rotY: 0.36,
      curlAmp: 0.95, swirl: 0.75, spread: 0.96, depth: 4.4,
      brightMul: 0.84, coreGlow: 0.3, flameAmt: 0.19,
    },
    services: {
      posX: 0.0, posY: 0.15, camZ: 20.4, rotX: -0.95, rotY: -0.22,
      curlAmp: 1.25, swirl: 0.54, spread: 1.14, depth: 5.4,
      brightMul: 0.82, coreGlow: 0.29, flameAmt: 0.18,
    },
    work: {
      posX: -3.8, posY: 0.2, camZ: 18.8, rotX: -0.38, rotY: -0.58,
      curlAmp: 1.5, swirl: 1.05, spread: 0.95, depth: 4.8,
      brightMul: 0.84, coreGlow: 0.3, flameAmt: 0.19,
    },
    builders: {
      posX: 3.4, posY: 0.55, camZ: 19.6, rotX: 0.68, rotY: 0.42,
      curlAmp: 1.05, swirl: 0.68, spread: 1.04, depth: 5.8,
      brightMul: 0.8, coreGlow: 0.29, flameAmt: 0.18,
    },
    faq: {
      posX: -3.0, posY: -0.35, camZ: 20.8, rotX: -0.64, rotY: -0.3,
      curlAmp: 0.8, swirl: 0.64, spread: 1.08, depth: 5.0,
      brightMul: 0.76, coreGlow: 0.27, flameAmt: 0.17,
    },
    cta: {
      posX: 0.0, posY: -0.1, camZ: 17.6, rotX: -0.24, rotY: 0.0,
      curlAmp: 0.5, swirl: 0.95, spread: 0.88, depth: 3.4,
      brightMul: 0.9, coreGlow: 0.32, flameAmt: 0.21,
    },
  };

  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return new Float32Array([((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]);
  }

  const lerp = (a, b, t) => a + (b - a) * t;
  const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep01 = (t) => t * t * (3 - 2 * t);

  /* Minimal column-major 4x4 matrix math (matches Three.js PerspectiveCamera + XYZ Euler) */
  function mat4Perspective(out, fovDeg, aspect, near, far) {
    const f = 1 / Math.tan((fovDeg * Math.PI) / 360);
    const nf = 1 / (near - far);
    out.fill(0);
    out[0] = f / Math.max(0.0001, aspect);
    out[5] = f;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[14] = 2 * far * near * nf;
    return out;
  }

  function mat4LookAt(out, ex, ey, ez, tx, ty, tz) {
    let zx = ex - tx;
    let zy = ey - ty;
    let zz = ez - tz;
    let zl = Math.hypot(zx, zy, zz) || 1;
    zx /= zl; zy /= zl; zz /= zl;
    // up = (0, 1, 0)
    let xx = zz;
    let xy = 0;
    let xz = -zx;
    let xl = Math.hypot(xx, xy, xz) || 1;
    xx /= xl; xz /= xl;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * ex + xy * ey + xz * ez);
    out[13] = -(yx * ex + yy * ey + yz * ez);
    out[14] = -(zx * ex + zy * ey + zz * ez);
    out[15] = 1;
    return out;
  }

  function mat4FromEulerXYZ(out, rx, ry, rz, px, py, pz) {
    const a = Math.cos(rx), b = Math.sin(rx);
    const c = Math.cos(ry), d = Math.sin(ry);
    const e = Math.cos(rz), f = Math.sin(rz);
    const ae = a * e, af = a * f, be = b * e, bf = b * f;
    out[0] = c * e;        out[4] = -c * f;       out[8] = d;       out[12] = px;
    out[1] = af + be * d;  out[5] = ae - bf * d;  out[9] = -b * c;  out[13] = py;
    out[2] = bf - ae * d;  out[6] = be + af * d;  out[10] = a * c;  out[14] = pz;
    out[3] = 0;            out[7] = 0;            out[11] = 0;      out[15] = 1;
    return out;
  }

  function mat4Multiply(out, a, b) {
    for (let c = 0; c < 4; c++) {
      const bc = c * 4;
      const b0 = b[bc], b1 = b[bc + 1], b2 = b[bc + 2], b3 = b[bc + 3];
      out[bc]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[bc + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[bc + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[bc + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }

  function compileProgram(gl, vsSrc, fsSrc) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function getUniforms(gl, prog, names) {
    const out = {};
    for (let i = 0; i < names.length; i++) {
      out[names[i]] = gl.getUniformLocation(prog, names[i]);
    }
    return out;
  }

  function init() {
    const opts = {
      alpha: false,
      depth: false,
      stencil: false,
      antialias: !mobileInit,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    };
    const gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    if (!gl) return;

    const lkBg = document.getElementById('lkBg');
    const getSize = () => ({
      w: (lkBg && lkBg.clientWidth) || window.innerWidth,
      h: (lkBg && lkBg.clientHeight) || window.innerHeight,
    });
    const getCappedDpr = () =>
      isMobileProfile() ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);

    let { w, h } = getSize();
    let dpr = getCappedDpr();

    const projMat = new Float32Array(16);
    const viewMat = new Float32Array(16);
    const modelMat = new Float32Array(16);
    const mvMat = new Float32Array(16);
    const atmoViewMat = new Float32Array(16);

    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);

    /* 1. Background + volumetric flame full-screen pass (drawn first, opaque) */
    const bgProg = compileProgram(
      gl,
      `attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,
      `precision mediump float;
uniform float iTime;
uniform vec2 uCoreOffset;
uniform vec3 uBg, uBg2, uCoreBg, uFlameA, uFlameB;
uniform float uFlameAmt;
varying vec2 vUv;
vec3 warp3d(vec3 pos, float t){
  float curv=0.8, a=1.9, b=0.7; pos*=2.0;
  pos.x+=curv*sin(t+a*pos.y)+t*b; pos.y+=curv*cos(t+a*pos.x);
  pos.y+=curv*sin(t+a*pos.z)+t*b; pos.z+=curv*cos(t+a*pos.y);
  pos.z+=curv*sin(t+a*pos.x)+t*b; pos.x+=curv*cos(t+a*pos.z);
  return 0.5+0.5*cos(pos.xyz+vec3(1.0,2.0,4.0));
}
void main(){
  vec2 uv = 2.0*vUv - 1.0;
  vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime*1.5), vec3(1.5));
  vec3 flame = 1.5*uFlameA*w.x; flame*=w.y; flame += uFlameB*w.z;
  flame *= smoothstep(0.25, 1.0, abs(uv.y));
  float md = smoothstep(-0.7, 1.0, -uv.y*uv.x); flame *= md*md;
  float r = length(uv);
  float rCore = length(uv - uCoreOffset);
  vec3 bg = mix(uBg2, uBg, vUv.y) * (1.0 - 0.30 * r);
  bg += uCoreBg * exp(-rCore*rCore*2.2) * 0.6;
  gl_FragColor = vec4(bg + flame*uFlameAmt, 1.0);
}`
    );

    /* 2. Binary glyph vortex filaments (interleaved VBO, no unused position vec3) */
    const filProg = compileProgram(
      gl,
      `attribute float aAngle, aFil, aS, aSeed, aGlyph;
uniform mat4 uProj, uMV;
uniform float iTime, uAlpha;
uniform vec2 uRes;
uniform float uCoreR, uMaxR, uExpo, uSwirl, uSpread, uDepth, uCurlAmp, uCurlScale, uCurlGrow, uFlowSpeed;
uniform float uStreamSpeed, uPulseFreq, uCoreFall, uTwinkle, uFlipSpeed, uGlyphMix, uSize, uCoreBoost, uBright, uSat;
uniform vec3 uCore, uStrand, uSpark;
varying vec3 vCol; varying float vBright, vGlyph, vDigit;
#define TAU 6.2831853
vec3 flow(vec3 p, float t){
  vec3 q = p;
  q.x += 0.9 * sin(t + 1.7 * p.y);
  q.y += 0.9 * cos(t + 1.7 * p.z);
  q.z += 0.9 * sin(t + 1.7 * p.x);
  q.x += 0.5 * cos(t * 1.3 + 2.9 * q.z);
  q.z += 0.5 * sin(t * 1.1 + 2.9 * q.y);
  return q - p;
}
float hash(float n){ return fract(sin(n) * 43758.5453123); }
void main(){
  if (uAlpha <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vBright = 0.0; vGlyph = 0.0; vDigit = 0.0; vCol = vec3(0.0);
    return;
  }
  float s = aS;
  float radius = uCoreR + (uMaxR - uCoreR) * pow(s, uExpo);
  float ang = aAngle + uSwirl * radius * (0.6 + 0.4 * aFil);
  ang += sin(s * 6.0 + aFil * 30.0) * uSpread * (0.25 + 0.75 * s);
  vec3 pos = vec3(cos(ang) * radius, sin(ang) * radius, (aFil - 0.5) * uDepth * (0.4 + radius * 0.12));
  if (uCurlAmp > 0.001) {
    vec3 fp = pos * uCurlScale + vec3(0.0, 0.0, aFil * 12.0);
    pos += flow(fp, iTime * uFlowSpeed) * uCurlAmp * (0.18 + uCurlGrow * s);
  }
  vec4 mv = uMV * vec4(pos, 1.0);
  float coreGlow = exp(-radius * radius * uCoreFall);
  float pulse = 0.5 + 0.5 * sin(TAU * uPulseFreq * s - iTime * uStreamSpeed + aFil * 6.0);
  float tw = 0.7 + 0.3 * sin(iTime * uTwinkle + aSeed * 40.0);
  float tip = smoothstep(1.0, 0.72, s);
  vBright = (0.22 + 0.95 * coreGlow) * (0.45 + 0.75 * pulse) * tw * tip * uBright * uAlpha;
  float hue = fract(aFil * 1.7 + s * 0.35);
  vec3 rainbow = 0.5 + 0.5 * cos(TAU * (hue + vec3(0.0, 0.33, 0.67)));
  vec3 spark = mix(uSpark, rainbow, uSat);
  vec3 col = mix(uStrand, spark, step(0.72, aSeed) * (0.4 + 0.6 * uSat));
  vCol = mix(col, uCore, coreGlow * 0.85);
  float tick = floor(iTime * uFlipSpeed + aGlyph * 7.0);
  vGlyph = step(0.5, hash(aGlyph * 91.7 + tick * 13.3));
  vDigit = (aSeed < uGlyphMix) ? 1.0 : 0.0;
  float size = uSize * (0.55 + uCoreBoost * coreGlow) * (0.7 + 0.6 * pulse);
  gl_PointSize = clamp(size * uRes.y / 1000.0 / -mv.z, 1.0, 64.0);
  gl_Position = uProj * mv;
}`,
      `precision mediump float;
uniform sampler2D uGlyphTex;
uniform float uDigitSharp, uHaloAmt, uHaloFall;
varying vec3 vCol; varying float vBright, vGlyph, vDigit;
void main(){
  vec2 pc = gl_PointCoord;
  float d = length(pc - 0.5);
  float halo = d < 0.5 ? pow(1.0 - d * 2.0, uHaloFall) * uHaloAmt : 0.0;
  float mask = halo;
  if (vDigit > 0.5) {
    vec2 guv = vec2((pc.x + vGlyph) * 0.5, pc.y);
    float g = texture2D(uGlyphTex, guv).r;
    mask = halo * 0.45 + g * uDigitSharp;
  }
  if (mask <= 0.001) discard;
  gl_FragColor = vec4(vCol * vBright, mask);
}`
    );

    /* 3. Anamorphic core cross-flare billboard */
    const coreProg = compileProgram(
      gl,
      `attribute vec2 aPos;
uniform mat4 uProj, uView;
uniform vec3 uGroupPos;
uniform float uScale;
varying vec2 vUv;
void main(){
  vUv = aPos + 0.5;
  vec4 c = uView * vec4(uGroupPos, 1.0);
  gl_Position = uProj * vec4(c.xy + aPos * uScale, c.z, 1.0);
}`,
      `precision mediump float;
uniform vec3 uColor;
uniform float uGlow, uSpikes, uAlpha;
varying vec2 vUv;
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float core = pow(max(0.0, 1.0 - r), 3.0);
  float halo = exp(-r * r * 3.0) * 0.7;
  float sx = exp(-abs(p.y) * 90.0) * exp(-abs(p.x) * 1.6);
  float sy = exp(-abs(p.x) * 90.0) * exp(-abs(p.y) * 1.6);
  float i = (core * 2.0 + halo + (sx + sy) * uSpikes) * uGlow;
  gl_FragColor = vec4(uColor * i, i * uAlpha);
}`
    );

    /* 4. Background stars */
    const starProg = compileProgram(
      gl,
      `attribute vec3 aPos;
attribute float aSize, aSeed;
uniform mat4 uProj, uMV;
uniform float uTime, uTwinkle;
uniform vec2 uRes;
varying float vA;
void main(){
  vec4 mv = uMV * vec4(aPos, 1.0);
  vA = 0.4 + 0.6 * (0.5 + 0.5 * sin(uTime * uTwinkle + aSeed * 60.0));
  gl_PointSize = max(1.0, aSize * uRes.y / 900.0 / -mv.z);
  gl_Position = uProj * mv;
}`,
      `precision mediump float;
uniform vec3 uColor;
varying float vA;
void main(){
  float l = length(gl_PointCoord - 0.5);
  if (l > 0.5) discard;
  float tex = smoothstep(0.5, 0.0, l);
  gl_FragColor = vec4(uColor * tex, tex * vA * 0.7);
}`
    );

    /* 5. Atmospheric drifting dust motes */
    const atmoProg = compileProgram(
      gl,
      `attribute vec3 aPos;
attribute float aSize, aSeed;
uniform mat4 uProj, uViewRot;
uniform float uTime;
uniform vec2 uRes;
varying float vA;
vec3 warp(vec3 p, float t){
  float c=0.9, a=1.9, b=0.02, s=0.05; p*=2.0;
  p.x+=c*sin(s*t+a*p.y)+t*b; p.y+=c*cos(s*t+a*p.x);
  p.y+=c*sin(s*t+a*p.z)+t*b; p.z+=c*cos(s*t+a*p.y);
  p.z+=c*sin(s*t+a*p.x)+t*b; p.x+=c*cos(s*t+a*p.z);
  return cos(p+vec3(1.0,2.0,4.0));
}
void main(){
  vec3 v = aPos * 4.0 + warp(aPos, uTime) * 1.2;
  vec4 mv = uViewRot * vec4(v, 1.0);
  float r = length(v);
  vA = (1.0 - smoothstep(5.0, 6.5, r)) * smoothstep(0.0, 0.5, -mv.z);
  gl_PointSize = max(1.0, aSize * uRes.y / 900.0 / -mv.z);
  gl_Position = uProj * mv;
}`,
      `precision mediump float;
uniform vec3 uColor;
varying float vA;
void main(){
  float l = length(gl_PointCoord - 0.5);
  if (l > 0.5) discard;
  float tex = smoothstep(0.5, 0.0, l);
  gl_FragColor = vec4(uColor * tex, tex * vA * 0.4);
}`
    );

    if (!bgProg || !filProg || !coreProg || !starProg || !atmoProg) return;

    const bgU = getUniforms(gl, bgProg, ['iTime', 'uCoreOffset', 'uBg', 'uBg2', 'uCoreBg', 'uFlameA', 'uFlameB', 'uFlameAmt']);
    const bgA = { aPos: gl.getAttribLocation(bgProg, 'aPos') };

    const filU = getUniforms(gl, filProg, [
      'uProj', 'uMV', 'iTime', 'uAlpha', 'uRes', 'uGlyphTex',
      'uCoreR', 'uMaxR', 'uExpo', 'uSwirl', 'uSpread', 'uDepth',
      'uCurlAmp', 'uCurlScale', 'uCurlGrow', 'uFlowSpeed',
      'uStreamSpeed', 'uPulseFreq', 'uCoreFall', 'uTwinkle', 'uFlipSpeed', 'uGlyphMix',
      'uSize', 'uCoreBoost', 'uBright', 'uSat',
      'uDigitSharp', 'uHaloAmt', 'uHaloFall',
      'uCore', 'uStrand', 'uSpark',
    ]);
    const filA = {
      aAngle: gl.getAttribLocation(filProg, 'aAngle'),
      aFil: gl.getAttribLocation(filProg, 'aFil'),
      aS: gl.getAttribLocation(filProg, 'aS'),
      aSeed: gl.getAttribLocation(filProg, 'aSeed'),
      aGlyph: gl.getAttribLocation(filProg, 'aGlyph'),
    };

    const coreU = getUniforms(gl, coreProg, ['uProj', 'uView', 'uGroupPos', 'uScale', 'uColor', 'uGlow', 'uSpikes', 'uAlpha']);
    const coreA = { aPos: gl.getAttribLocation(coreProg, 'aPos') };

    const starU = getUniforms(gl, starProg, ['uProj', 'uMV', 'uTime', 'uTwinkle', 'uRes', 'uColor']);
    const starA = {
      aPos: gl.getAttribLocation(starProg, 'aPos'),
      aSize: gl.getAttribLocation(starProg, 'aSize'),
      aSeed: gl.getAttribLocation(starProg, 'aSeed'),
    };

    const atmoU = getUniforms(gl, atmoProg, ['uProj', 'uViewRot', 'uTime', 'uRes', 'uColor']);
    const atmoA = {
      aPos: gl.getAttribLocation(atmoProg, 'aPos'),
      aSize: gl.getAttribLocation(atmoProg, 'aSize'),
      aSeed: gl.getAttribLocation(atmoProg, 'aSeed'),
    };

    /* Full-screen quad buffer */
    const fsBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    /* Core billboard quad buffer [-0.5..0.5] */
    const coreBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, coreBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0.5]),
      gl.STATIC_DRAW
    );

    /* Binary glyph atlas texture (matches Three.js CanvasTexture flipY = true) */
    const glyphCanvas = document.createElement('canvas');
    const S = 128;
    glyphCanvas.width = S * 2;
    glyphCanvas.height = S;
    const gc = glyphCanvas.getContext('2d');
    gc.clearRect(0, 0, S * 2, S);
    gc.fillStyle = '#fff';
    gc.textAlign = 'center';
    gc.textBaseline = 'middle';
    gc.font = 'bold ' + Math.floor(S * 0.82) + 'px ui-monospace, Menlo, monospace';
    gc.fillText('0', S * 0.5, S * 0.54);
    gc.fillText('1', S * 1.5, S * 0.54);

    const glyphTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, glyphTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, glyphCanvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    /* Fast deterministic PRNG (avoids 544k Math.random() calls on init) */
    let rngState = 0x9e3779b9;
    function fastRand() {
      rngState ^= rngState << 13;
      rngState ^= rngState >>> 17;
      rngState ^= rngState << 5;
      return (rngState >>> 0) / 4294967296;
    }

    /* Interleaved filament buffer: [aAngle, aFil, aS, aSeed, aGlyph] */
    const filCount = Math.round(CONFIG.filaments) * Math.round(CONFIG.perFilament);
    const filData = new Float32Array(filCount * 5);
    const perFil = Math.round(CONFIG.perFilament);
    let fk = 0;
    for (let f = 0; f < Math.round(CONFIG.filaments); f++) {
      const ang = fastRand() * Math.PI * 2;
      const filSeed = fastRand();
      for (let p = 0; p < perFil; p++) {
        filData[fk++] = ang;
        filData[fk++] = filSeed;
        filData[fk++] = perFil > 1 ? p / (perFil - 1) : 0;
        filData[fk++] = fastRand();
        filData[fk++] = fastRand();
      }
    }
    const filBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, filBuf);
    gl.bufferData(gl.ARRAY_BUFFER, filData, gl.STATIC_DRAW);

    /* Interleaved stars buffer: [x, y, z, size, seed] */
    const starN = Math.round(CONFIG.starCount);
    const starData = new Float32Array(starN * 5);
    for (let i = 0; i < starN; i++) {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const rr = Math.sqrt(1 - u * u);
      const R = 60 + Math.random() * 30;
      const o = i * 5;
      starData[o] = rr * Math.cos(th) * R;
      starData[o + 1] = rr * Math.sin(th) * R;
      starData[o + 2] = -Math.abs(u * R) - 20;
      starData[o + 3] = CONFIG.starSize * (0.5 + Math.random());
      starData[o + 4] = Math.random();
    }
    const starBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
    gl.bufferData(gl.ARRAY_BUFFER, starData, gl.STATIC_DRAW);

    /* Interleaved atmosphere buffer: [x, y, z, size, seed] */
    const atmoN = Math.round(CONFIG.atmoCount);
    const atmoData = new Float32Array(atmoN * 5);
    for (let i = 0; i < atmoN; i++) {
      const o = i * 5;
      atmoData[o] = 2 * Math.random() - 1;
      atmoData[o + 1] = 2 * Math.random() - 1;
      atmoData[o + 2] = 2 * Math.random() - 1;
      atmoData[o + 3] = CONFIG.atmoSize * (0.4 + Math.random());
      atmoData[o + 4] = Math.random();
    }
    const atmoBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, atmoBuf);
    gl.bufferData(gl.ARRAY_BUFFER, atmoData, gl.STATIC_DRAW);

    /* Set constant uniforms once per program */
    gl.useProgram(bgProg);
    gl.uniform3fv(bgU.uBg, hexToRgb(CONFIG.bgColor));
    gl.uniform3fv(bgU.uBg2, hexToRgb(CONFIG.bgColor2));
    gl.uniform3fv(bgU.uCoreBg, hexToRgb(CONFIG.coreBg));
    gl.uniform3fv(bgU.uFlameA, hexToRgb(CONFIG.flameColor));
    gl.uniform3fv(bgU.uFlameB, hexToRgb(CONFIG.flameColor2));

    gl.useProgram(filProg);
    gl.uniform1i(filU.uGlyphTex, 0);
    gl.uniform1f(filU.uCoreR, CONFIG.coreRadius);
    gl.uniform1f(filU.uMaxR, CONFIG.maxRadius);
    gl.uniform1f(filU.uExpo, CONFIG.radialExpo);
    gl.uniform1f(filU.uCurlScale, CONFIG.curlScale);
    gl.uniform1f(filU.uCurlGrow, CONFIG.curlGrow);
    gl.uniform1f(filU.uFlowSpeed, CONFIG.flowSpeed);
    gl.uniform1f(filU.uPulseFreq, Math.round(CONFIG.pulseFreq));
    gl.uniform1f(filU.uCoreFall, CONFIG.coreFall);
    gl.uniform1f(filU.uTwinkle, CONFIG.twinkleSpeed);
    gl.uniform1f(filU.uFlipSpeed, CONFIG.flipSpeed);
    gl.uniform1f(filU.uGlyphMix, CONFIG.glyphMix);
    gl.uniform1f(filU.uSize, CONFIG.pointSize);
    gl.uniform1f(filU.uCoreBoost, CONFIG.coreBoost);
    gl.uniform1f(filU.uSat, CONFIG.saturation);
    gl.uniform1f(filU.uDigitSharp, CONFIG.digitSharp);
    gl.uniform1f(filU.uHaloAmt, CONFIG.haloAmt);
    gl.uniform1f(filU.uHaloFall, CONFIG.haloFalloff);
    gl.uniform3fv(filU.uCore, hexToRgb(CONFIG.coreColor));
    gl.uniform3fv(filU.uStrand, hexToRgb(CONFIG.strandColor));
    gl.uniform3fv(filU.uSpark, hexToRgb(CONFIG.sparkColor));

    gl.useProgram(coreProg);
    gl.uniform1f(coreU.uScale, CONFIG.coreSize * 2.0);
    gl.uniform3fv(coreU.uColor, hexToRgb(CONFIG.coreColor));
    gl.uniform1f(coreU.uSpikes, CONFIG.coreSpikes);

    gl.useProgram(starProg);
    gl.uniform3fv(starU.uColor, hexToRgb(CONFIG.starColor));
    gl.uniform1f(starU.uTwinkle, CONFIG.starTwinkle);

    gl.useProgram(atmoProg);
    gl.uniform3fv(atmoU.uColor, hexToRgb(CONFIG.atmoColor));

    /* Scroll stage measurement */
    const stageEls = Array.from(document.querySelectorAll('[data-vortex-stage]'));
    let stageAnchors = [];

    function measureStages() {
      const sy = window.scrollY || document.documentElement.scrollTop || 0;
      const vh = Math.max(1, window.innerHeight);
      const docH = Math.max(vh, document.documentElement.scrollHeight);
      const maxViewportCenter = docH - vh * 0.45;
      stageAnchors = stageEls.map((el, idx) => {
        const key = el.getAttribute('data-vortex-stage') || 'hero';
        const kf = STAGE_KEYFRAMES[key] || STAGE_KEYFRAMES.hero;
        const rect = el.getBoundingClientRect();
        let cy = rect.top + sy + rect.height * 0.5;
        if (idx === 0) cy = vh * 0.5;
        if (idx === stageEls.length - 1) cy = Math.min(cy, maxViewportCenter);
        return { y: cy, kf };
      });
      for (let i = 1; i < stageAnchors.length; i++) {
        if (stageAnchors[i].y <= stageAnchors[i - 1].y + 40) {
          stageAnchors[i].y = stageAnchors[i - 1].y + 40;
        }
      }
    }

    const blendedKf = { ...STAGE_KEYFRAMES.hero };
    const liveState = {
      posX: 0, posY: 0, camZ: 17, rotX: 0, rotY: 0,
      curlAmp: 0, swirl: CONFIG.swirl, spread: CONFIG.spread, depth: CONFIG.depth,
      brightMul: 1, coreGlow: CONFIG.coreGlow, flameAmt: CONFIG.flameAmt,
    };

    function sampleScrollKeyframe(scrollY) {
      if (!stageAnchors.length) return STAGE_KEYFRAMES.hero;
      const vc = scrollY + window.innerHeight * 0.5;
      if (vc <= stageAnchors[0].y) return stageAnchors[0].kf;
      const last = stageAnchors[stageAnchors.length - 1];
      if (vc >= last.y) return last.kf;
      for (let i = 0; i < stageAnchors.length - 1; i++) {
        const a = stageAnchors[i];
        const b = stageAnchors[i + 1];
        if (vc >= a.y && vc <= b.y) {
          const s = smoothstep01(clamp((vc - a.y) / Math.max(1, b.y - a.y), 0, 1));
          blendedKf.posX = lerp(a.kf.posX, b.kf.posX, s);
          blendedKf.posY = lerp(a.kf.posY, b.kf.posY, s);
          blendedKf.camZ = lerp(a.kf.camZ, b.kf.camZ, s);
          blendedKf.rotX = lerp(a.kf.rotX, b.kf.rotX, s);
          blendedKf.rotY = lerp(a.kf.rotY, b.kf.rotY, s);
          blendedKf.curlAmp = lerp(a.kf.curlAmp, b.kf.curlAmp, s);
          blendedKf.swirl = lerp(a.kf.swirl, b.kf.swirl, s);
          blendedKf.spread = lerp(a.kf.spread, b.kf.spread, s);
          blendedKf.depth = lerp(a.kf.depth, b.kf.depth, s);
          blendedKf.brightMul = lerp(a.kf.brightMul, b.kf.brightMul, s);
          blendedKf.coreGlow = lerp(a.kf.coreGlow, b.kf.coreGlow, s);
          blendedKf.flameAmt = lerp(a.kf.flameAmt, b.kf.flameAmt, s);
          return blendedKf;
        }
      }
      return last.kf;
    }

    function applySize() {
      const next = getSize();
      w = Math.max(1, next.w);
      h = Math.max(1, next.h);
      dpr = getCappedDpr();
      const cw = Math.max(1, Math.floor(w * dpr));
      const ch = Math.max(1, Math.floor(h * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      gl.viewport(0, 0, cw, ch);
      mat4Perspective(projMat, 52, w / h, 0.1, 240);

      gl.useProgram(filProg);
      gl.uniformMatrix4fv(filU.uProj, false, projMat);
      gl.uniform2f(filU.uRes, cw, ch);

      gl.useProgram(coreProg);
      gl.uniformMatrix4fv(coreU.uProj, false, projMat);

      gl.useProgram(starProg);
      gl.uniformMatrix4fv(starU.uProj, false, projMat);
      gl.uniform2f(starU.uRes, cw, ch);

      gl.useProgram(atmoProg);
      gl.uniformMatrix4fv(atmoU.uProj, false, projMat);
      gl.uniform2f(atmoU.uRes, cw, ch);
    }

    function drawFrame(tSec, alpha, camX, camY, camZ, gx, gy, grx, gry, grz, curlAmp, swirl, spread, depth, brightMul, coreGlow, flameAmt, streamSpeed, starRx, starRy) {
      mat4LookAt(viewMat, camX, camY, camZ, 0, 0, 0);

      /* 1. Opaque bg + flame */
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
      gl.enableVertexAttribArray(bgA.aPos);
      gl.vertexAttribPointer(bgA.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(bgU.iTime, tSec);
      gl.uniform1f(bgU.uFlameAmt, flameAmt);
      gl.uniform2f(
        bgU.uCoreOffset,
        clamp(gx / Math.max(1, camZ * 0.65), -0.78, 0.78),
        clamp(gy / Math.max(1, camZ * 0.48), -0.78, 0.78)
      );
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.disableVertexAttribArray(bgA.aPos);

      /* Enable additive blending (matches Three.js AdditiveBlending) */
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

      /* 2. Filament vortex points */
      if (alpha > 0.001) {
        mat4FromEulerXYZ(modelMat, grx, gry, grz, gx, gy, 0);
        mat4Multiply(mvMat, viewMat, modelMat);
        gl.useProgram(filProg);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, glyphTex);
        gl.bindBuffer(gl.ARRAY_BUFFER, filBuf);
        const stride = 20;
        gl.enableVertexAttribArray(filA.aAngle);
        gl.vertexAttribPointer(filA.aAngle, 1, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(filA.aFil);
        gl.vertexAttribPointer(filA.aFil, 1, gl.FLOAT, false, stride, 4);
        gl.enableVertexAttribArray(filA.aS);
        gl.vertexAttribPointer(filA.aS, 1, gl.FLOAT, false, stride, 8);
        gl.enableVertexAttribArray(filA.aSeed);
        gl.vertexAttribPointer(filA.aSeed, 1, gl.FLOAT, false, stride, 12);
        gl.enableVertexAttribArray(filA.aGlyph);
        gl.vertexAttribPointer(filA.aGlyph, 1, gl.FLOAT, false, stride, 16);
        gl.uniformMatrix4fv(filU.uMV, false, mvMat);
        gl.uniform1f(filU.iTime, tSec);
        gl.uniform1f(filU.uAlpha, alpha);
        gl.uniform1f(filU.uBright, CONFIG.brightness * brightMul);
        gl.uniform1f(filU.uCurlAmp, curlAmp);
        gl.uniform1f(filU.uSwirl, swirl);
        gl.uniform1f(filU.uSpread, spread);
        gl.uniform1f(filU.uDepth, depth);
        gl.uniform1f(filU.uStreamSpeed, streamSpeed);
        gl.drawArrays(gl.POINTS, 0, filCount);
        gl.disableVertexAttribArray(filA.aAngle);
        gl.disableVertexAttribArray(filA.aFil);
        gl.disableVertexAttribArray(filA.aS);
        gl.disableVertexAttribArray(filA.aSeed);
        gl.disableVertexAttribArray(filA.aGlyph);

        /* 3. Anamorphic core flare billboard */
        gl.useProgram(coreProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, coreBuf);
        gl.enableVertexAttribArray(coreA.aPos);
        gl.vertexAttribPointer(coreA.aPos, 2, gl.FLOAT, false, 0, 0);
        gl.uniformMatrix4fv(coreU.uView, false, viewMat);
        gl.uniform3f(coreU.uGroupPos, gx, gy, 0);
        gl.uniform1f(coreU.uGlow, coreGlow);
        gl.uniform1f(coreU.uAlpha, alpha);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        gl.disableVertexAttribArray(coreA.aPos);
      }

      /* 4. Background stars */
      mat4FromEulerXYZ(modelMat, starRx, starRy, 0, 0, 0, 0);
      mat4Multiply(mvMat, viewMat, modelMat);
      gl.useProgram(starProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
      gl.enableVertexAttribArray(starA.aPos);
      gl.vertexAttribPointer(starA.aPos, 3, gl.FLOAT, false, 20, 0);
      gl.enableVertexAttribArray(starA.aSize);
      gl.vertexAttribPointer(starA.aSize, 1, gl.FLOAT, false, 20, 12);
      gl.enableVertexAttribArray(starA.aSeed);
      gl.vertexAttribPointer(starA.aSeed, 1, gl.FLOAT, false, 20, 16);
      gl.uniformMatrix4fv(starU.uMV, false, mvMat);
      gl.uniform1f(starU.uTime, tSec);
      gl.drawArrays(gl.POINTS, 0, starN);
      gl.disableVertexAttribArray(starA.aPos);
      gl.disableVertexAttribArray(starA.aSize);
      gl.disableVertexAttribArray(starA.aSeed);

      /* 5. Atmospheric motes centered at camera position (rotation-only view matrix) */
      atmoViewMat.set(viewMat);
      atmoViewMat[12] = 0; atmoViewMat[13] = 0; atmoViewMat[14] = 0;
      gl.useProgram(atmoProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, atmoBuf);
      gl.enableVertexAttribArray(atmoA.aPos);
      gl.vertexAttribPointer(atmoA.aPos, 3, gl.FLOAT, false, 20, 0);
      gl.enableVertexAttribArray(atmoA.aSize);
      gl.vertexAttribPointer(atmoA.aSize, 1, gl.FLOAT, false, 20, 12);
      gl.enableVertexAttribArray(atmoA.aSeed);
      gl.vertexAttribPointer(atmoA.aSeed, 1, gl.FLOAT, false, 20, 16);
      gl.uniformMatrix4fv(atmoU.uViewRot, false, atmoViewMat);
      gl.uniform1f(atmoU.uTime, tSec * CONFIG.atmoSpeed * 8.0);
      gl.drawArrays(gl.POINTS, 0, atmoN);
      gl.disableVertexAttribArray(atmoA.aPos);
      gl.disableVertexAttribArray(atmoA.aSize);
      gl.disableVertexAttribArray(atmoA.aSeed);
    }

    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'touch') return;
        target.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        target.y = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      },
      { passive: true }
    );

    const appearStart = performance.now();
    let prevT = appearStart / 1000;
    let spin = 0;
    let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    let scrollSpinVel = 0;
    let camX = 0;
    let camY = 0;
    let rafId = 0;

    function renderStaticFrame() {
      const t = performance.now() / 1000;
      const sy = window.scrollY || document.documentElement.scrollTop || 0;
      const kf = sampleScrollKeyframe(sy);
      const xScale = clamp((w / Math.max(1, h) - 0.6) / 0.9, 0.22, 1.0);
      drawFrame(
        t, CONFIG.opacity, 0, 0, kf.camZ,
        kf.posX * xScale, kf.posY, kf.rotX, kf.rotY, 0.35,
        kf.curlAmp, kf.swirl, kf.spread, kf.depth,
        kf.brightMul, kf.coreGlow, kf.flameAmt, CONFIG.streamSpeed, 0, 0
      );
    }

    function animate() {
      rafId = 0;
      if (document.hidden || prefersReduced) return;
      rafId = requestAnimationFrame(animate);

      const now = performance.now();
      const t = now / 1000;
      const dt = Math.min(0.05, Math.max(0.001, t - prevT));
      prevT = t;

      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const dScroll = scrollY - lastScrollY;
      lastScrollY = scrollY;
      if (dScroll !== 0) {
        scrollSpinVel = clamp(scrollSpinVel + dScroll * 0.0022, -1.75, 1.75);
      }
      scrollSpinVel *= Math.exp(-4.2 * dt);

      const targetKf = sampleScrollKeyframe(scrollY);
      const lateralScale = clamp((w / Math.max(1, h) - 0.6) / 0.9, 0.22, 1.0);

      liveState.posX = damp(liveState.posX, targetKf.posX * lateralScale, 4.6, dt);
      liveState.posY = damp(liveState.posY, targetKf.posY, 4.6, dt);
      liveState.camZ = damp(liveState.camZ, targetKf.camZ, 4.2, dt);
      liveState.rotX = damp(liveState.rotX, targetKf.rotX, 4.0, dt);
      liveState.rotY = damp(liveState.rotY, targetKf.rotY, 4.0, dt);
      liveState.curlAmp = damp(liveState.curlAmp, targetKf.curlAmp, 3.8, dt);
      liveState.swirl = damp(liveState.swirl, targetKf.swirl, 3.8, dt);
      liveState.spread = damp(liveState.spread, targetKf.spread, 3.8, dt);
      liveState.depth = damp(liveState.depth, targetKf.depth, 3.8, dt);
      liveState.brightMul = damp(liveState.brightMul, targetKf.brightMul, 5.0, dt);
      liveState.coreGlow = damp(liveState.coreGlow, targetKf.coreGlow, 5.0, dt);
      liveState.flameAmt = damp(liveState.flameAmt, targetKf.flameAmt, 4.5, dt);

      mouse.x = damp(mouse.x, target.x, 4.2, dt);
      mouse.y = damp(mouse.y, target.y, 4.2, dt);

      const el = now - appearStart;
      const a = clamp((el - 300) / 1800, 0, 1) * CONFIG.opacity;

      spin += dt * (CONFIG.autoSpin + scrollSpinVel);
      camX = damp(camX, mouse.x * CONFIG.parallax, 3.6, dt);
      camY = damp(camY, mouse.y * CONFIG.parallax - ((scrollY * 0.0004) % 0.6), 3.6, dt);

      drawFrame(
        t, a, camX, camY, liveState.camZ,
        liveState.posX, liveState.posY,
        liveState.rotX - mouse.y * CONFIG.tilt,
        liveState.rotY + mouse.x * CONFIG.tilt,
        spin,
        liveState.curlAmp, liveState.swirl, liveState.spread, liveState.depth,
        liveState.brightMul, liveState.coreGlow, liveState.flameAmt,
        CONFIG.streamSpeed + Math.abs(scrollSpinVel) * 1.9,
        liveState.rotX * 0.14, spin * 0.06
      );
    }

    function onResize() {
      applySize();
      measureStages();
      if (prefersReduced) renderStaticFrame();
    }

    applySize();
    measureStages();
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', measureStages, { once: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(measureStages).observe(document.body);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !prefersReduced && !rafId) {
        prevT = performance.now() / 1000;
        lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;
        rafId = requestAnimationFrame(animate);
      }
    });

    if (typeof reducedQuery.addEventListener === 'function') {
      reducedQuery.addEventListener('change', (e) => {
        prefersReduced = e.matches;
        if (prefersReduced) {
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          renderStaticFrame();
        } else if (!rafId) {
          prevT = performance.now() / 1000;
          rafId = requestAnimationFrame(animate);
        }
      });
    }

    if (prefersReduced) renderStaticFrame();
    else rafId = requestAnimationFrame(animate);
  }

  /* Yield until hero text & fonts finish painting so LCP isn't blocked by WebGL compile */
  const scheduleInit = () => {
    const start = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(init, { timeout: 500 });
      } else {
        setTimeout(init, 120);
      }
    };
    if (window.requestAnimationFrame) {
      requestAnimationFrame(() => requestAnimationFrame(start));
    } else {
      start();
    }
  };
  if (document.readyState === 'complete') scheduleInit();
  else window.addEventListener('load', scheduleInit, { once: true });
})();
