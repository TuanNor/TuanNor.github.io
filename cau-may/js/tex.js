import * as T from '../lib/three.module.min.js';
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Không tải được ' + src)); i.src = src; });
export async function loadTex(src, { wrap = T.RepeatWrapping, mip = true, near = false, aniso = 4 } = {}) {
  const t = new T.Texture(await img(src)); t.wrapS = t.wrapT = wrap; t.colorSpace = T.NoColorSpace; t.flipY = false; t.generateMipmaps = mip && !near;
  t.minFilter = near ? T.NearestFilter : mip ? T.LinearMipmapLinearFilter : T.LinearFilter; t.magFilter = near ? T.NearestFilter : T.LinearFilter; t.anisotropy = aniso; t.needsUpdate = true; return t;
}
export async function loadNoise3D(src) { // ảnh 512x512 = 64 lát 64x64
  const i = await img(src), c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0);
  const d = g.getImageData(0, 0, 512, 512).data, o = new Uint8Array(64 * 64 * 64 * 4);
  for (let z = 0; z < 64; z++) { const sx = (z & 7) * 64, sy = (z >> 3) * 64; for (let y = 0; y < 64; y++) { let a = ((sy + y) * 512 + sx) * 4, b = (z * 4096 + y * 64) * 4; for (let x = 0; x < 256; x++) o[b + x] = d[a + x]; } }
  const t = new T.Data3DTexture(o, 64, 64, 64); t.format = T.RGBAFormat; t.type = T.UnsignedByteType; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
