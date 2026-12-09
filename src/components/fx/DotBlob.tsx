import { useEffect, useRef } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Noise-displaced particle sphere (WebGL).
 *
 * How the look comes about:
 * - Points sit on a subdivided icosahedron. Neighbouring triangles share corners,
 *   so most points are drawn ~6 times in the same spot.
 * - Each point is pushed along its normal by animated 3D simplex noise.
 * - Point size follows the push: points pushed out grow, points pushed in shrink to nothing.
 *   That carves the dark gaps between the lumps.
 * - Colours are very dark greens, blended additively. Stacked points sum to the bright glow.
 */

const SETTINGS = {
  detail: 24, // icosahedron subdivisions
  radius: 1.5,
  noiseAmp: 0.8,
  noiseFreq: 1.4,
  particleSize: 0.5, // px before displacement growth
  animSpeed: 0.5,
  rotationSpeed: 0.1,
  cameraZ: 5.5,
  fov: 45, // degrees
  color1: [6 / 255, 36 / 255, 21 / 255], // bottom
  color2: [5 / 255, 38 / 255, 22 / 255], // top
}

/** Non-indexed triangle list of a subdivided icosahedron, projected onto a sphere. */
function icosphere(radius: number, detail: number): Float32Array {
  const t = (1 + Math.sqrt(5)) / 2
  // prettier-ignore
  const v = [-1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, 0, 0, -1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, t, 0, -1, t, 0, 1, -t, 0, -1, -t, 0, 1]
  // prettier-ignore
  const faces = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1]
  const corner = (i: number) => [v[i * 3], v[i * 3 + 1], v[i * 3 + 2]]
  const lerp = (a: number[], b: number[], k: number) => a.map((x, i) => x + (b[i] - x) * k)
  const out: number[] = []
  const push = (p: number[]) => {
    const len = Math.hypot(p[0], p[1], p[2])
    out.push((p[0] / len) * radius, (p[1] / len) * radius, (p[2] / len) * radius)
  }

  const cols = detail + 1
  for (let f = 0; f < faces.length; f += 3) {
    const a = corner(faces[f])
    const b = corner(faces[f + 1])
    const c = corner(faces[f + 2])
    // grid[i][j]: row i runs from edge a–b towards corner c
    const grid: number[][][] = []
    for (let i = 0; i <= cols; i++) {
      const aj = lerp(a, c, i / cols)
      const bj = lerp(b, c, i / cols)
      const rows = cols - i
      grid.push(Array.from({ length: rows + 1 }, (_, j) => (rows === 0 ? aj : lerp(aj, bj, j / rows))))
    }
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < 2 * (cols - i) - 1; j++) {
        const k = Math.floor(j / 2)
        if (j % 2 === 0) {
          push(grid[i][k + 1])
          push(grid[i + 1][k])
          push(grid[i][k])
        } else {
          push(grid[i][k + 1])
          push(grid[i + 1][k + 1])
          push(grid[i + 1][k])
        }
      }
    }
  }
  return new Float32Array(out)
}

// 3D simplex noise: Ashima Arts / Stefan Gustavson, "webgl-noise" (MIT licence).
const SIMPLEX = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}`

const VERTEX = /* glsl */ `
attribute vec3 position;
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
uniform float uSize;
uniform float uDpr;
uniform mat3 uRotation;
uniform vec2 uProj;     // (f / aspect, f), f = 1 / tan(fov / 2)
uniform float uCameraZ;
varying float vHeight;  // model-space y, for the colour gradient
${SIMPLEX}
void main() {
  vec3 normal = normalize(position);
  float d = snoise(vec3(position.x * uFreq + uTime, position.y * uFreq + uTime, position.z * uFreq)) * uAmp;
  vec3 pos = position + normal * d;
  vHeight = pos.y;
  vec3 world = uRotation * pos;
  float w = uCameraZ - world.z; // camera on +z, looking at the origin
  gl_Position = vec4(world.x * uProj.x, world.y * uProj.y, 0.0, w);
  gl_PointSize = max(0.0, uSize + d * 5.0) * uDpr; // pushed-in points vanish
}`

const FRAGMENT = /* glsl */ `
precision mediump float;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uRadius;
varying float vHeight;
void main() {
  vec2 xy = gl_PointCoord - 0.5;
  float r = length(xy);
  if (r > 0.5) discard;
  vec3 color = mix(uColor1, uColor2, (vHeight + uRadius) / (2.0 * uRadius));
  gl_FragColor = vec4(color, smoothstep(0.5, 0.1, r) * 0.8);
}`

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)
  if (!shader) throw new Error('createShader failed')
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader compile failed')
  }
  return shader
}

/** Ry(y)·Rz(z) as a column-major 3×3 matrix. */
function rotation(y: number, z: number): Float32Array {
  const cy = Math.cos(y)
  const sy = Math.sin(y)
  const cz = Math.cos(z)
  const sz = Math.sin(z)
  // prettier-ignore
  return new Float32Array([
    cy * cz, sz, -sy * cz,
    -cy * sz, cz, sy * sz,
    sy, 0, cy,
  ])
}

/** Animated particle sphere. Decorative: hidden from screen readers, pauses off-screen. */
export function DotBlob({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const visible = useInView(canvasRef, { once: false, rootMargin: '0px' })
  const reduced = useReducedMotion()
  // Elapsed seconds survive pause/resume, so the shape doesn't jump.
  const elapsed = useRef(4)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false })
    if (!canvas || !gl) return // no WebGL: it's decorative, so render nothing

    const program = gl.createProgram()
    if (!program) return
    try {
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link failed')
    } catch (err) {
      console.warn('DotBlob: WebGL setup failed', err)
      return
    }
    gl.useProgram(program)

    const positions = icosphere(SETTINGS.radius, SETTINGS.detail)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0)

    const u = (name: string) => gl.getUniformLocation(program, name)
    const uTime = u('uTime')
    const uRotation = u('uRotation')
    const uProj = u('uProj')
    const uDpr = u('uDpr')
    gl.uniform1f(u('uAmp'), SETTINGS.noiseAmp)
    gl.uniform1f(u('uFreq'), SETTINGS.noiseFreq)
    gl.uniform1f(u('uSize'), SETTINGS.particleSize)
    gl.uniform1f(u('uCameraZ'), SETTINGS.cameraZ)
    gl.uniform1f(u('uRadius'), SETTINGS.radius)
    gl.uniform3fv(u('uColor1'), SETTINGS.color1)
    gl.uniform3fv(u('uColor2'), SETTINGS.color2)

    gl.disable(gl.DEPTH_TEST)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE) // additive
    gl.clearColor(0, 0, 0, 0)

    const count = positions.length / 3
    const f = 1 / Math.tan(((SETTINGS.fov / 2) * Math.PI) / 180)

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      const w = Math.round(width * dpr)
      const h = Math.round(height * dpr)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      const e = elapsed.current
      gl.uniform1f(uTime, e * SETTINGS.animSpeed)
      gl.uniformMatrix3fv(uRotation, false, rotation(e * SETTINGS.rotationSpeed, e * SETTINGS.rotationSpeed * 0.5))
      gl.uniform2f(uProj, f / (width / height || 1), f)
      gl.uniform1f(uDpr, dpr)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, count)
    }

    let frame = 0
    let last = performance.now()
    const loop = (now: number) => {
      elapsed.current += Math.min(0.05, (now - last) / 1000) // cap so returning to the tab doesn't jump
      last = now
      draw()
      frame = requestAnimationFrame(loop)
    }
    if (reduced || !visible) draw()
    else frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [reduced, visible])

  return <canvas ref={canvasRef} aria-hidden="true" className={`block ${className}`} />
}
