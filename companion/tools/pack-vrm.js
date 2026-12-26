// Makes a VRoid Studio export small and quick to draw, without changing how it looks:
//   node tools/pack-vrm.js in.vrm out.vrm
// - textures become WebP, sized for a phone screen
// - parts that share a material become one draw call (a VRoid haircut has about 75)
// - parts nobody can see go: VRoid hides unused clothes behind fully transparent textures
// - the embedded thumbnail, which nothing shows, shrinks to almost nothing
// - textures that never repeat stop doing so, which left faint marks along their edges
// The author, licence and other VRM metadata stay exactly as they were.
import fs from 'node:fs';
import sharp from 'sharp';

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error('usage: node tools/pack-vrm.js in.vrm out.vrm');

const file = fs.readFileSync(input);
if (file.toString('latin1', 0, 4) !== 'glTF') throw new Error(`${input} is not a VRM file`);
const jsonLength = file.readUInt32LE(12);
const gltf = JSON.parse(file.toString('utf8', 20, 20 + jsonLength));
const binary = file.subarray(20 + jsonLength + 8);
const viewBytes = index => {
  const view = gltf.bufferViews[index];
  const start = view.byteOffset ?? 0;
  return binary.subarray(start, start + view.byteLength);
};

// ---------- reading and replacing lists of corners ----------
const readIndices = index => {
  const {bufferView, byteOffset = 0, componentType, count} = gltf.accessors[index];
  const bytes = added.get(bufferView) ?? viewBytes(bufferView), size = {5121: 1, 5123: 2, 5125: 4}[componentType];
  return Array.from({length: count}, (_, i) => bytes.readUIntLE(byteOffset + i * size, size));
};
const added = new Map(); // bufferView index -> bytes, for the merged index lists
const addIndices = list => {
  const wide = list.some(i => i > 65535);
  const bytes = Buffer.from((wide ? Uint32Array : Uint16Array).from(list).buffer);
  gltf.bufferViews.push({buffer: 0, byteLength: bytes.length, target: 34963});
  added.set(gltf.bufferViews.length - 1, bytes);
  gltf.accessors.push({bufferView: gltf.bufferViews.length - 1, componentType: wide ? 5125 : 5123, count: list.length, type: 'SCALAR'});
  return gltf.accessors.length - 1;
};
const vrm = gltf.extensions.VRM ?? gltf.extensions.VRMC_vrm;

// ---------- hidden parts ----------
/** How much each point of a material's texture covers (0-255), or nothing when all of it shows. */
const coverage = await Promise.all(gltf.materials.map(async ({alphaMode = 'OPAQUE', alphaCutoff = 0.5, pbrMetallicRoughness: {baseColorTexture} = {}}) => {
  if (alphaMode === 'OPAQUE' || !baseColorTexture) return null;
  const {data, info: {width, height, channels}} = await sharp(viewBytes(gltf.images[gltf.textures[baseColorTexture.index].source].bufferView)).ensureAlpha().raw().toBuffer({resolveWithObject: true});
  return {width, height, least: alphaMode === 'MASK' ? alphaCutoff * 255 * 0.9 : 3, at: (x, y) => data[(((y % height) + height) % height * width + ((x % width) + width) % width) * channels + channels - 1]};
}));
/** Whether any of the texture shows inside a triangle, or right next to it. */
const shows = ({width, height, least, at}, corners) => {
  const [a, b, c] = corners.map(([u, v]) => [u * width - 0.5, v * height - 0.5]);
  const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) || 1e-9;
  const edge = Math.max(...[[a, b], [b, c], [c, a]].map(([p, q]) => Math.hypot(p[0] - q[0], p[1] - q[1]))) / Math.abs(area); // one texel, in shares of the triangle
  const [left, right] = [0, 1].map(axis => [Math.floor(Math.min(a[axis], b[axis], c[axis])) - 1, Math.ceil(Math.max(a[axis], b[axis], c[axis])) + 1]);
  for (let y = right[0]; y <= right[1]; y++) for (let x = left[0]; x <= left[1]; x++) {
    const second = ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / area, third = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / area;
    if (Math.min(second, third, 1 - second - third) > -1.5 * edge && at(x, y) > least) return true;
  }
  return false;
};
let hidden = 0, triangles = 0;
for (const mesh of gltf.meshes) for (const part of mesh.primitives) {
  const cover = coverage[part.material], corners = part.attributes.TEXCOORD_0;
  const indices = readIndices(part.indices);
  triangles += indices.length / 3;
  if (!cover || corners === undefined) continue;
  const {bufferView, byteOffset = 0} = gltf.accessors[corners], stride = gltf.bufferViews[bufferView].byteStride ?? 8, bytes = viewBytes(bufferView);
  const uv = i => [bytes.readFloatLE(byteOffset + i * stride), bytes.readFloatLE(byteOffset + i * stride + 4)], kept = [];
  for (let i = 0; i < indices.length; i += 3) {
    const triangle = indices.slice(i, i + 3);
    if (shows(cover, triangle.map(uv))) kept.push(...triangle);
  }
  hidden += (indices.length - kept.length) / 3;
  if (kept.length < indices.length) part.indices = kept.length ? addIndices(kept) : null;
}
for (const mesh of gltf.meshes) mesh.primitives = mesh.primitives.filter(({indices}) => indices !== null);

// ---------- draw calls ----------
let before = 0, after = 0;
for (const mesh of gltf.meshes) {
  // VRoid names the face shapes on each part. Three.js reads them from the mesh.
  const names = mesh.primitives[0].extras?.targetNames;
  if (names) mesh.extras = {...mesh.extras, targetNames: names};
  before += mesh.primitives.length;
  const groups = new Map();
  for (const part of mesh.primitives) {
    const key = JSON.stringify([part.material, part.mode ?? 4, part.attributes, part.targets]);
    groups.set(key, [...(groups.get(key) ?? []), part]);
  }
  mesh.primitives = [...groups.values()].map(parts =>
    parts.length === 1 ? parts[0] : {...parts[0], indices: addIndices(parts.flatMap(part => readIndices(part.indices)))});
  after += mesh.primitives.length;
}

// ---------- textures ----------
const repeats = [new Set(), new Set()]; // the materials whose textures repeat sideways, and up and down
for (const mesh of gltf.meshes) for (const {material, indices, attributes: {TEXCOORD_0: uv}} of mesh.primitives) {
  if (uv === undefined) continue;
  const {bufferView, byteOffset = 0} = gltf.accessors[uv], stride = gltf.bufferViews[bufferView].byteStride ?? 8, bytes = viewBytes(bufferView);
  // Parts share their points, so look only at the ones this part uses.
  for (const i of new Set(readIndices(indices))) repeats.forEach((materials, axis) => {
    const x = bytes.readFloatLE(byteOffset + i * stride + axis * 4);
    if (x < -0.002 || x > 1.002) materials.add(material);
  });
}
const texturesOf = index => {
  const own = JSON.stringify(gltf.materials[index]).matchAll(/"index":(\d+)/g);
  return [...[...own].map(([, texture]) => +texture), ...Object.values(vrm.materialProperties?.[index]?.textureProperties ?? {})];
};
const [across, down] = repeats.map(materials => new Set([...materials].flatMap(texturesOf)));
gltf.samplers ??= [];
gltf.textures.forEach((texture, index) => {
  if (across.has(index) && down.has(index)) return;
  gltf.samplers.push({...gltf.samplers[texture.sampler], ...(!across.has(index) && {wrapS: 33071}), ...(!down.has(index) && {wrapT: 33071})});
  texture.sampler = gltf.samplers.length - 1;
});
const thumbnail = gltf.extensions.VRM
  ? gltf.textures[vrm.meta.texture]?.source
  : vrm.meta.thumbnailImage;
const normals = new Set();
for (const material of gltf.materials) if (material.normalTexture) normals.add(gltf.textures[material.normalTexture.index].source);
for (const material of vrm.materialProperties ?? []) {
  const texture = material.textureProperties?._BumpMap;
  if (texture !== undefined) normals.add(gltf.textures[texture].source);
}
const images = new Map();
for (const [index, image] of gltf.images.entries()) {
  const source = viewBytes(image.bufferView);
  const {width, height, hasAlpha} = await sharp(source).metadata();
  if (Math.max(width, height) <= 16) continue;
  // Clothes keep their full detail. Skin and normal maps are smooth enough for half.
  const limit = index === thumbnail ? 64 : normals.has(index) || /Body_00/.test(image.name) ? 1024 : 2048;
  const scale = Math.min(1, limit / Math.max(width, height));
  let picture = sharp(source);
  if (scale < 1) picture = picture.resize(Math.round(width * scale), Math.round(height * scale), {kernel: 'lanczos3'});
  const {isOpaque} = await sharp(source).stats();
  // Transparent edges and normals show compression, so those are kept exact.
  const options = normals.has(index)
    ? {nearLossless: true, quality: 60, effort: 6}
    : hasAlpha && !isOpaque ? {quality: 92, alphaQuality: 100, smartSubsample: true, effort: 6}
    : {quality: 90, smartSubsample: true, effort: 6};
  const bytes = await picture.webp(options).toBuffer();
  if (bytes.length < source.length) images.set(index, bytes);
}
if (images.size) {
  gltf.extensionsUsed = [...new Set([...(gltf.extensionsUsed ?? []), 'EXT_texture_webp'])];
  gltf.extensionsRequired = [...new Set([...(gltf.extensionsRequired ?? []), 'EXT_texture_webp'])];
}
for (const texture of gltf.textures) {
  if (!images.has(texture.source)) continue;
  texture.extensions = {...texture.extensions, EXT_texture_webp: {source: texture.source}};
  delete texture.source;
}

// ---------- write only what is still used ----------
const usedAccessors = new Set();
const visitAccessors = visit => {
  for (const mesh of gltf.meshes) for (const part of mesh.primitives) {
    part.indices = visit(part.indices);
    for (const name in part.attributes) part.attributes[name] = visit(part.attributes[name]);
    for (const target of part.targets ?? []) for (const name in target) target[name] = visit(target[name]);
  }
  for (const skin of gltf.skins ?? []) if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = visit(skin.inverseBindMatrices);
};
const shared = structuredClone(gltf.meshes); // targets can be shared objects after JSON edits
gltf.meshes = shared;
visitAccessors(index => (usedAccessors.add(index), index));
const accessorMap = new Map([...usedAccessors].sort((a, b) => a - b).map((old, index) => [old, index]));
visitAccessors(index => accessorMap.get(index));
gltf.accessors = [...accessorMap.keys()].map(old => gltf.accessors[old]);

const chunks = [], views = [], viewMap = new Map();
let offset = 0;
const keep = (key, bytes, view = {}) => {
  if (viewMap.has(key)) return viewMap.get(key);
  const padding = (4 - offset % 4) % 4;
  chunks.push(Buffer.alloc(padding), bytes);
  offset += padding;
  views.push({...view, buffer: 0, byteOffset: offset, byteLength: bytes.length});
  offset += bytes.length;
  viewMap.set(key, views.length - 1);
  return views.length - 1;
};
const keepView = index => {
  const {byteStride, target} = gltf.bufferViews[index];
  return keep(index, added.get(index) ?? viewBytes(index), {...(byteStride && {byteStride}), ...(target && {target})});
};
for (const accessor of gltf.accessors) {
  if (accessor.bufferView !== undefined) accessor.bufferView = keepView(accessor.bufferView);
  if (accessor.sparse) {
    accessor.sparse.indices.bufferView = keepView(accessor.sparse.indices.bufferView);
    accessor.sparse.values.bufferView = keepView(accessor.sparse.values.bufferView);
  }
}
for (const [index, image] of gltf.images.entries()) {
  if (images.has(index)) {
    image.mimeType = 'image/webp';
    image.bufferView = keep(`image${index}`, images.get(index));
  } else {
    image.bufferView = keepView(image.bufferView);
  }
}
gltf.bufferViews = views;
gltf.buffers = [{byteLength: offset}];

const pad = (bytes, fill) => Buffer.concat([bytes, Buffer.alloc((4 - bytes.length % 4) % 4, fill)]);
const chunk = (type, bytes) => {
  const header = Buffer.alloc(8);
  header.writeUInt32LE(bytes.length, 0);
  header.write(type, 4, 'latin1');
  return Buffer.concat([header, bytes]);
};
const body = Buffer.concat([
  chunk('JSON', pad(Buffer.from(JSON.stringify(gltf)), 0x20)),
  chunk('BIN\0', pad(Buffer.concat(chunks), 0)),
]);
const header = Buffer.alloc(12);
header.write('glTF', 0, 'latin1');
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + body.length, 8);
fs.writeFileSync(output, Buffer.concat([header, body]));
const mb = bytes => `${(bytes / 1e6).toFixed(1)} MB`;
console.log(`${output}: ${mb(file.length)} -> ${mb(12 + body.length)}, ${before} -> ${after} draw calls, ${hidden} of ${triangles} triangles were hidden`);
