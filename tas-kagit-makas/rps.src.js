import { HandLandmarker } from '../.tmp-verify/node_modules/@mediapipe/tasks-vision/vision_bundle.mjs';
import { LOADER_GZ_B64, WASM_GZ_B64, MODEL_GZ_B64 } from './rps-assets.js';

const ORDER = ['tas', 'kagit', 'makas'];
const LABELS = {
  tas: { ad: 'Taş', kisa: 'T' },
  kagit: { ad: 'Kâğıt', kisa: 'K' },
  makas: { ad: 'Makas', kisa: 'M' }
};
const COUNTER = { tas: 'kagit', kagit: 'makas', makas: 'tas' };
const BEATS = { tas: 'makas', kagit: 'tas', makas: 'kagit' };
const CONNECTIONS = [
  [0,1],[1,2],[2,3],[3,4],
  [0,5],[5,6],[6,7],[7,8],
  [5,9],[9,10],[10,11],[11,12],
  [9,13],[13,14],[14,15],[15,16],
  [13,17],[17,18],[18,19],[19,20],
  [0,17]
];
const MIN_SAMPLES = 3;
const GOOD_SAMPLES = 6;
const MAX_SAMPLES = 30;

const $ = id => document.getElementById(id);
const el = {
  video: $('video'), canvas: $('iskelet'), sahne: $('sahne'), perde: $('sahnePerde'),
  modelDurum: $('modelDurum'), modelKisa: $('modelKisa'), kameraDurum: $('kameraDurum'),
  kameraBaslat: $('kameraBaslat'), kameraKapat: $('kameraKapat'), kameraSec: $('kameraSec'), aynaSec: $('aynaSec'),
  simModu: $('simModu'), simPanel: $('simPanel'), simKapat: $('simKapat'), simGurultu: $('simGurultu'), simGurultuO: $('simGurultuO'), hazirVeri: $('hazirVeri'),
  tahminRozet: $('tahminRozet'), canliDurum: $('canliDurum'), esik: $('esik'), esikO: $('esikO'),
  barTas: $('barTas'), barKagit: $('barKagit'), barMakas: $('barMakas'),
  outTas: $('outTas'), outKagit: $('outKagit'), outMakas: $('outMakas'),
  sayacTas: $('sayacTas'), sayacKagit: $('sayacKagit'), sayacMakas: $('sayacMakas'),
  orneklerTas: $('orneklerTas'), orneklerKagit: $('orneklerKagit'), orneklerMakas: $('orneklerMakas'),
  notTas: $('notTas'), notKagit: $('notKagit'), notMakas: $('notMakas'),
  egitimDurum: $('egitimDurum'), testHareket: $('testHareket'), testBaslat: $('testBaslat'), testIlerle: $('testIlerle'), testTablo: $('testTablo'),
  skorOyuncu: $('skorOyuncu'), skorBerabere: $('skorBerabere'), skorMakine: $('skorMakine'),
  oyuncuKart: $('oyuncuKart'), makineKart: $('makineKart'), oyuncuHamle: $('oyuncuHamle'), makineHamle: $('makineHamle'), oyuncuGuven: $('oyuncuGuven'),
  geriSayim: $('geriSayim'), elBaslat: $('elBaslat'), macSifirla: $('macSifirla'), adaptif: $('adaptif'), oyunDurum: $('oyunDurum'), gecmisTablo: $('gecmisTablo')
};

const state = {
  landmarker: null,
  delegate: '',
  stream: null,
  cameraActive: false,
  cameraId: '',
  mirror: true,
  mode: 'bos',
  lastLandmarks: null,
  prediction: null,
  threshold: 0.55,
  samples: { tas: [], kagit: [], makas: [] },
  centroids: null,
  simGesture: 'tas',
  simNoise: 0.14,
  simPose: null,
  simPoseAt: 0,
  testBusy: false,
  testLog: [],
  modelVersion: 0,
  roundBusy: false,
  roundNo: 0,
  scores: { player: 0, tie: 0, computer: 0 },
  playerMoves: [],
  history: []
};

let lastVideoTime = -1;
let lastTimestamp = 0;
let lastUiUpdate = 0;

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function pct(value) { return `%${Math.round(value * 100)}`; }
function title(label) { return LABELS[label]?.ad || 'Bilinmiyor'; }

function setStatus(node, text, type = '') {
  node.textContent = text;
  node.classList.remove('iyi', 'kotu');
  if (type) node.classList.add(type);
}

function base64ToBytes(b64) {
  const bin = atob(b64.replace(/\s/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function gunzip(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function createLandmarker(fileset, modelBytes, delegate) {
  return HandLandmarker.createFromOptions(fileset, {
    baseOptions: { modelAssetBuffer: new Uint8Array(modelBytes), delegate },
    runningMode: 'VIDEO',
    numHands: 1,
    minHandDetectionConfidence: 0.45,
    minHandPresenceConfidence: 0.45,
    minTrackingConfidence: 0.45
  });
}

async function initModel() {
  try {
    if (!('DecompressionStream' in window)) {
      throw new Error('Bu tarayıcı gzip açma için DecompressionStream desteklemiyor. Güncel Edge veya Chrome kullanın.');
    }
    setStatus(el.modelDurum, 'Model dosyaları cihazda açılıyor. İlk yükleme birkaç saniye sürebilir…');
    const [loaderBytes, wasmBytes, modelBytes] = await Promise.all([
      gunzip(base64ToBytes(LOADER_GZ_B64)),
      gunzip(base64ToBytes(WASM_GZ_B64)),
      gunzip(base64ToBytes(MODEL_GZ_B64))
    ]);
    const loaderUrl = URL.createObjectURL(new Blob([new TextDecoder().decode(loaderBytes)], { type: 'text/javascript' }));
    const wasmUrl = URL.createObjectURL(new Blob([wasmBytes], { type: 'application/wasm' }));
    const fileset = { wasmLoaderPath: loaderUrl, wasmBinaryPath: wasmUrl };

    let landmarker;
    try {
      landmarker = await createLandmarker(fileset, modelBytes, 'GPU');
      state.delegate = 'GPU';
    } catch (gpuError) {
      console.warn('GPU ile model açılamadı, CPU deneniyor:', gpuError);
      landmarker = await createLandmarker(fileset, modelBytes, 'CPU');
      state.delegate = 'CPU';
    }
    state.landmarker = landmarker;
    el.modelKisa.textContent = 'model hazır';
    el.kameraBaslat.disabled = false;
    setStatus(el.modelDurum, `El takip modeli hazır (${state.delegate}). Kamera açıldığında görüntü yalnızca bu cihazda işlenir.`, 'iyi');
    return { ok: true, delegate: state.delegate };
  } catch (error) {
    console.error(error);
    el.modelKisa.textContent = 'model açılamadı';
    setStatus(el.modelDurum, `Model açılamadı: ${error.message || error}. Sanal el modu yine de kullanılabilir.`, 'kotu');
    return { ok: false, error: String(error && error.stack || error) };
  }
}

function stopStream() {
  if (state.stream) {
    for (const track of state.stream.getTracks()) track.stop();
  }
  state.stream = null;
  state.cameraActive = false;
  el.video.srcObject = null;
}

async function openStream() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('Tarayıcı kamera erişimini desteklemiyor veya sayfa güvenli bağlamda değil.');
  }
  stopStream();
  const video = {
    width: { ideal: 640 },
    height: { ideal: 480 },
    frameRate: { ideal: 30 }
  };
  if (state.cameraId) video.deviceId = { ideal: state.cameraId };
  const stream = await navigator.mediaDevices.getUserMedia({ video, audio: false });
  state.stream = stream;
  el.video.srcObject = stream;
  await el.video.play();
  state.cameraActive = true;
  state.mode = 'kamera';
  const track = stream.getVideoTracks()[0];
  const settings = track?.getSettings?.() || {};
  if (!state.cameraId && settings.deviceId) state.cameraId = settings.deviceId;
  await refreshCameras();
  updateStage();
  updateControls();
  const label = track?.label || 'seçilen kamera';
  setStatus(el.kameraDurum, `Kamera açık: ${label}. El noktaları cihazda hesaplanıyor.`, 'iyi');
}

async function startCamera() {
  try {
    setStatus(el.kameraDurum, 'Kamera izni isteniyor…');
    el.kameraBaslat.disabled = true;
    await openStream();
  } catch (error) {
    console.error(error);
    const name = error && error.name;
    let message = 'Kamera açılamadı.';
    if (name === 'NotAllowedError') message = 'Kamera izni verilmedi. Tarayıcı adres çubuğundaki izinleri kontrol edin.';
    else if (name === 'NotFoundError') message = 'Kullanılabilir kamera bulunamadı.';
    else if (name === 'NotReadableError') message = 'Kamera başka bir uygulama tarafından kullanılıyor olabilir.';
    else if (error && error.message) message = error.message;
    setStatus(el.kameraDurum, `${message} İstersen sanal el modunu açabilirsin.`, 'kotu');
    state.mode = 'bos';
    updateStage();
  } finally {
    updateControls();
  }
}

async function refreshCameras() {
  try {
    const devices = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput');
    el.kameraSec.innerHTML = '';
    if (!devices.length) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'Kamera bulunamadı';
      el.kameraSec.appendChild(option);
      el.kameraSec.disabled = true;
      return;
    }
    devices.forEach((device, index) => {
      const option = document.createElement('option');
      option.value = device.deviceId;
      option.textContent = device.label || `Kamera ${index + 1}`;
      el.kameraSec.appendChild(option);
    });
    el.kameraSec.disabled = false;
    el.kameraSec.value = state.cameraId || devices[0].deviceId;
  } catch (error) {
    console.warn('Kamera listesi alınamadı:', error);
  }
}

function closeCamera() {
  stopStream();
  if (state.mode === 'kamera') state.mode = 'bos';
  state.lastLandmarks = null;
  state.prediction = null;
  const ctx = el.canvas.getContext('2d');
  ctx.clearRect(0, 0, el.canvas.width, el.canvas.height);
  el.kameraSec.disabled = true;
  el.kameraSec.innerHTML = '<option value="">Önce kamerayı başlat</option>';
  setStatus(el.kameraDurum, 'Kamera kapandı ve video akışı durduruldu.');
  updateStage();
  updateControls();
}

function updateStage() {
  const sim = state.mode === 'sim';
  el.sahne.classList.toggle('sim', sim);
  el.video.style.display = sim ? 'none' : 'block';
  el.video.classList.toggle('ayna', state.mirror);
  el.perde.classList.toggle('gizli', sim || state.cameraActive);
  if (!sim && !state.cameraActive) {
    el.perde.innerHTML = '<div>Kamera kapalı<small>“Kamerayı başlat” de, elini avuç içi kameraya bakacak şekilde göster.</small></div>';
  }
}

function startSimMode() {
  stopStream();
  state.mode = 'sim';
  state.simPose = null;
  state.lastLandmarks = null;
  el.simPanel.classList.remove('gizli');
  setStatus(el.kameraDurum, 'Sanal el açık. Bu mod gerçek kamera yerine öğretici el noktaları üretir.');
  updateStage();
  updateControls();
}

function stopSimMode() {
  state.mode = 'bos';
  state.lastLandmarks = null;
  state.prediction = null;
  el.simPanel.classList.add('gizli');
  setStatus(el.kameraDurum, 'Sanal el kapandı.');
  updateStage();
  updateControls();
}

function pointsForGesture(gesture) {
  if (gesture === 'kagit') {
    return [
      [0.50,0.80],[0.45,0.73],[0.39,0.66],[0.33,0.59],[0.28,0.52],
      [0.45,0.57],[0.43,0.44],[0.42,0.33],[0.41,0.23],
      [0.51,0.56],[0.51,0.42],[0.51,0.29],[0.51,0.17],
      [0.57,0.58],[0.59,0.46],[0.60,0.35],[0.61,0.26],
      [0.63,0.61],[0.66,0.52],[0.68,0.44],[0.70,0.37]
    ];
  }
  if (gesture === 'makas') {
    return [
      [0.50,0.80],[0.44,0.72],[0.39,0.65],[0.36,0.59],[0.34,0.53],
      [0.45,0.57],[0.41,0.44],[0.38,0.32],[0.35,0.21],
      [0.52,0.56],[0.56,0.43],[0.60,0.31],[0.64,0.20],
      [0.58,0.59],[0.61,0.56],[0.62,0.61],[0.60,0.65],
      [0.63,0.62],[0.65,0.61],[0.65,0.66],[0.63,0.70]
    ];
  }
  return [
    [0.50,0.80],[0.44,0.72],[0.40,0.66],[0.43,0.61],[0.49,0.57],
    [0.44,0.57],[0.43,0.59],[0.42,0.62],[0.42,0.66],
    [0.51,0.56],[0.51,0.59],[0.51,0.63],[0.51,0.67],
    [0.58,0.58],[0.59,0.61],[0.59,0.64],[0.58,0.68],
    [0.64,0.61],[0.65,0.64],[0.64,0.67],[0.62,0.70]
  ];
}

function randomCentered() { return Math.random() - 0.5; }

function generateSimLandmarks(gesture, noise = 0.14) {
  const base = pointsForGesture(gesture);
  const wrist = base[0];
  const scale = 1 + randomCentered() * noise * 0.35;
  const dx = randomCentered() * noise * 0.16;
  const dy = randomCentered() * noise * 0.12;
  const angle = randomCentered() * noise * 0.55;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return base.map(([x, y], index) => {
    let px = (x - wrist[0]) * scale;
    let py = (y - wrist[1]) * scale;
    const rx = px * cos - py * sin;
    const ry = px * sin + py * cos;
    const jitter = noise * 0.012;
    return {
      x: clamp(wrist[0] + rx + dx + randomCentered() * jitter, 0.02, 0.98),
      y: clamp(wrist[1] + ry + dy + randomCentered() * jitter, 0.02, 0.98),
      z: randomCentered() * jitter * 0.4,
      index
    };
  });
}

function featureFromLandmarks(landmarks) {
  const wrist = landmarks[0];
  const anchor = landmarks[9];
  const scale = Math.max(0.0001, Math.hypot(anchor.x - wrist.x, anchor.y - wrist.y));
  const out = [];
  for (const point of landmarks) {
    out.push((point.x - wrist.x) / scale);
    out.push((point.y - wrist.y) / scale);
    out.push(((point.z || 0) - (wrist.z || 0)) / scale * 0.35);
  }
  return out;
}

function distance(a, b) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const d = a[i] - b[i];
    sum += d * d;
  }
  return Math.sqrt(sum);
}

function computeCentroids() {
  const centroids = {};
  for (const label of ORDER) {
    const samples = state.samples[label];
    if (!samples.length) continue;
    const size = samples[0].feature.length;
    const mean = new Array(size).fill(0);
    for (const sample of samples) {
      for (let i = 0; i < size; i++) mean[i] += sample.feature[i];
    }
    for (let i = 0; i < size; i++) mean[i] /= samples.length;
    centroids[label] = mean;
  }
  state.centroids = centroids;
}

function canClassify() {
  return ORDER.every(label => state.samples[label].length >= 1);
}

function modelReady() {
  return ORDER.every(label => state.samples[label].length >= MIN_SAMPLES);
}

function classifyLandmarks(landmarks) {
  if (!canClassify() || !state.centroids) return null;
  const feature = featureFromLandmarks(landmarks);
  const sigma = 0.72;
  const distances = {};
  const raw = {};
  let best = null;
  for (const label of ORDER) {
    distances[label] = distance(feature, state.centroids[label]);
    raw[label] = Math.exp(-(distances[label] ** 2) / (2 * sigma * sigma));
  }
  const total = raw.tas + raw.kagit + raw.makas;
  const probs = {};
  for (const label of ORDER) probs[label] = total ? raw[label] / total : 0;
  for (const label of ORDER) {
    if (!best || distances[label] < distances[best]) best = label;
  }
  const confidence = probs[best] * Math.sqrt(raw[best]);
  return { label: best, confidence, probs, distances, feature };
}

function refreshPrediction() {
  state.prediction = state.lastLandmarks ? classifyLandmarks(state.lastLandmarks) : null;
}

function copyLandmarks(landmarks) {
  return landmarks.map(point => ({ x: point.x, y: point.y, z: point.z || 0 }));
}

function pushSample(label, landmarks, source = state.mode) {
  if (state.samples[label].length >= MAX_SAMPLES) state.samples[label].shift();
  const copied = copyLandmarks(landmarks);
  state.samples[label].push({
    landmarks: copied,
    feature: featureFromLandmarks(copied),
    time: Date.now(),
    source
  });
}

function captureSample(label) {
  if (!state.lastLandmarks) {
    setStatus(el.egitimDurum, 'El bulunamadı. Önce elin kamerada veya sanal elde görünür olmalı.', 'kotu');
    return false;
  }
  pushSample(label, state.lastLandmarks);
  rebuildModel();
  setStatus(el.egitimDurum, `${title(label)} için örnek eklendi. Model her örnek sonrasında yeniden hesaplanıyor.`, 'iyi');
  return true;
}

function undoSample(label) {
  state.samples[label].pop();
  rebuildModel();
}

function clearSamples(label) {
  state.samples[label] = [];
  rebuildModel();
}

function autoloadSimSamples() {
  for (const label of ORDER) {
    for (let i = 0; i < GOOD_SAMPLES; i++) {
      pushSample(label, generateSimLandmarks(label, 0.16), 'hazir-sanal');
    }
  }
  rebuildModel();
  setStatus(el.egitimDurum, 'Hazır sanal örnekler yüklendi. Bunlar kamera görüntüsünden değil, öğretici sanal el noktalarından üretildi.', 'iyi');
}

function rebuildModel() {
  computeCentroids();
  refreshPrediction();
  state.modelVersion++;
  renderSamples();
  renderTestTable();
  updateControls();
  updateLiveUI(true);
}

function drawMiniSkeleton(canvas, landmarks) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const xs = landmarks.map(p => p.x);
  const ys = landmarks.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const spanX = Math.max(0.001, maxX - minX);
  const spanY = Math.max(0.001, maxY - minY);
  const scale = Math.min((w - 12) / spanX, (h - 12) / spanY);
  const ox = (w - spanX * scale) / 2;
  const oy = (h - spanY * scale) / 2;
  const xy = p => [ox + (p.x - minX) * scale, oy + (p.y - minY) * scale];
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#6b4b22';
  ctx.beginPath();
  for (const [a, b] of CONNECTIONS) {
    const [x1, y1] = xy(landmarks[a]);
    const [x2, y2] = xy(landmarks[b]);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  ctx.fillStyle = '#b5372c';
  for (const point of landmarks) {
    const [x, y] = xy(point);
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function renderSamples() {
  const ids = {
    tas: [el.sayacTas, el.orneklerTas, el.notTas],
    kagit: [el.sayacKagit, el.orneklerKagit, el.notKagit],
    makas: [el.sayacMakas, el.orneklerMakas, el.notMakas]
  };
  for (const label of ORDER) {
    const [countEl, listEl, noteEl] = ids[label];
    const samples = state.samples[label];
    countEl.textContent = samples.length;
    listEl.innerHTML = '';
    if (!samples.length) {
      const empty = document.createElement('div');
      empty.className = 'bos';
      empty.textContent = 'Henüz örnek yok';
      listEl.appendChild(empty);
    } else {
      samples.slice(0, 12).forEach(sample => {
        const canvas = document.createElement('canvas');
        canvas.width = 72;
        canvas.height = 72;
        canvas.title = `${title(label)} örneği`;
        drawMiniSkeleton(canvas, sample.landmarks);
        listEl.appendChild(canvas);
      });
      if (samples.length > 12) {
        const more = document.createElement('div');
        more.className = 'fazla';
        more.textContent = `+${samples.length - 12}`;
        listEl.appendChild(more);
      }
    }
    if (samples.length < MIN_SAMPLES) noteEl.textContent = `En az ${MIN_SAMPLES - samples.length} örnek daha gerekli.`;
    else if (samples.length < GOOD_SAMPLES) noteEl.textContent = 'Çalışır; 6 örnek daha güvenli olur.';
    else noteEl.textContent = 'İyi başlangıç verisi var.';
  }
}

function inputActive() {
  return state.mode === 'sim' || state.cameraActive;
}

function updateControls() {
  const ready = modelReady();
  const active = inputActive();
  el.testBaslat.disabled = !ready || !active || state.testBusy;
  el.elBaslat.disabled = !ready || !active || state.roundBusy;
  el.kameraBaslat.disabled = !state.landmarker || state.cameraActive;
  el.kameraKapat.disabled = !state.cameraActive;
  if (!ready) {
    setStatus(el.egitimDurum, 'Model hazır değil: üç hareketten de en az 3 örnek gerekli.');
    setStatus(el.oyunDurum, 'Maç için önce üç hareketi de öğretmelisin.');
  } else if (!active) {
    setStatus(el.egitimDurum, 'Model hazır. Şimdi kamerayı veya sanal eli aç.', 'iyi');
    setStatus(el.oyunDurum, 'Model hazır; oynamak için kamera veya sanal el gerekli.');
  } else {
    const total = ORDER.reduce((sum, label) => sum + state.samples[label].length, 0);
    setStatus(el.egitimDurum, `Model hazır: ${total} örnekle çalışıyor. Yanlış görürsen yeni örnek ekleyerek iyileştir.`, 'iyi');
    if (!state.roundBusy) setStatus(el.oyunDurum, 'Hazır. “Yeni el başlat” de ve geri sayım bitince hareketini göster.', 'iyi');
  }
}

function updateLiveUI(force = false) {
  const now = performance.now();
  if (!force && now - lastUiUpdate < 100) return;
  lastUiUpdate = now;
  const p = state.prediction;
  const bars = { tas: el.barTas, kagit: el.barKagit, makas: el.barMakas };
  const outs = { tas: el.outTas, kagit: el.outKagit, makas: el.outMakas };
  for (const label of ORDER) {
    const value = p ? p.probs[label] : 0;
    bars[label].style.width = `${Math.round(value * 100)}%`;
    outs[label].textContent = pct(value);
  }

  if (!inputActive()) {
    el.tahminRozet.innerHTML = '<div><b>?</b><span>girdi yok</span></div>';
    setStatus(el.canliDurum, 'Kamera veya sanal el açık değil.');
    return;
  }
  if (!state.lastLandmarks) {
    el.tahminRozet.innerHTML = '<div><b>?</b><span>el yok</span></div>';
    setStatus(el.canliDurum, 'El bulunamadı. Elini kameraya daha açık ve yakın göster.', 'kotu');
    return;
  }
  if (!canClassify()) {
    el.tahminRozet.innerHTML = '<div><b>21</b><span>nokta</span></div>';
    setStatus(el.canliDurum, 'El noktaları görünüyor. Şimdi üç hareketten örnek topla.');
    return;
  }
  if (!p) {
    el.tahminRozet.innerHTML = '<div><b>?</b><span>model yok</span></div>';
    setStatus(el.canliDurum, 'Model henüz sınıflandırma yapamıyor.');
    return;
  }

  const confident = p.confidence >= state.threshold;
  const shown = confident ? LABELS[p.label] : { ad: 'Emin değilim', kisa: '?' };
  el.tahminRozet.innerHTML = `<div><b>${shown.kisa}</b><span>${shown.ad}</span></div>`;
  if (confident) {
    setStatus(el.canliDurum, `${title(p.label)} tahmini · güven ${pct(p.confidence)}.`, 'iyi');
  } else {
    setStatus(el.canliDurum, `En yakın tahmin ${title(p.label)} ama güven yalnızca ${pct(p.confidence)}. Eşiğin altında.`);
  }
}

function drawSkeletonOnCanvas(ctx, landmarks, width, height, mirror, fillBackground) {
  if (fillBackground) {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#fff8e8');
    gradient.addColorStop(1, '#ead9b5');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(43,33,24,.08)';
    for (let x = 40; x < width; x += 80) ctx.fillRect(x, 0, 1, height);
    for (let y = 40; y < height; y += 80) ctx.fillRect(0, y, width, 1);
  } else {
    ctx.clearRect(0, 0, width, height);
  }
  if (!landmarks) return;
  const px = point => {
    const x = mirror ? 1 - point.x : point.x;
    return [x * width, point.y * height];
  };
  ctx.lineWidth = Math.max(3, width / 180);
  ctx.lineCap = 'round';
  ctx.strokeStyle = fillBackground ? '#6b4b22' : '#f0d08a';
  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = fillBackground ? 0 : 5;
  ctx.beginPath();
  for (const [a, b] of CONNECTIONS) {
    const [x1, y1] = px(landmarks[a]);
    const [x2, y2] = px(landmarks[b]);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;
  landmarks.forEach((point, index) => {
    const [x, y] = px(point);
    ctx.fillStyle = index === 0 ? '#2e7d52' : '#b5372c';
    ctx.beginPath();
    ctx.arc(x, y, index === 0 ? 6 : 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fffdf6';
    ctx.lineWidth = 1;
    ctx.stroke();
  });
}

function processVideoFrame(now) {
  if (!state.cameraActive || !state.landmarker || el.video.readyState < 2) return;
  const width = el.video.videoWidth || 640;
  const height = el.video.videoHeight || 480;
  if (el.canvas.width !== width || el.canvas.height !== height) {
    el.canvas.width = width;
    el.canvas.height = height;
  }
  if (el.video.currentTime === lastVideoTime) return;
  lastVideoTime = el.video.currentTime;
  let timestamp = now;
  if (timestamp <= lastTimestamp) timestamp = lastTimestamp + 1;
  lastTimestamp = timestamp;
  try {
    const result = state.landmarker.detectForVideo(el.video, timestamp);
    const landmarks = result && result.landmarks && result.landmarks[0];
    state.lastLandmarks = landmarks ? copyLandmarks(landmarks) : null;
    refreshPrediction();
    const ctx = el.canvas.getContext('2d');
    drawSkeletonOnCanvas(ctx, state.lastLandmarks, width, height, state.mirror, false);
  } catch (error) {
    console.warn('Video karesi işlenemedi:', error);
  }
}

function processSimFrame(now) {
  if (!state.simPose || now - state.simPoseAt > 160) {
    state.simPose = generateSimLandmarks(state.simGesture, state.simNoise);
    state.simPoseAt = now;
  }
  state.lastLandmarks = state.simPose;
  refreshPrediction();
  const ctx = el.canvas.getContext('2d');
  drawSkeletonOnCanvas(ctx, state.lastLandmarks, el.canvas.width, el.canvas.height, false, true);
}

function frameLoop(now) {
  if (state.mode === 'kamera') processVideoFrame(now);
  else if (state.mode === 'sim') processSimFrame(now);
  updateLiveUI();
  requestAnimationFrame(frameLoop);
}

function summarizeTestCounts(counts) {
  const parts = [];
  for (const label of ORDER) {
    if (counts[label]) parts.push(`${title(label)}: ${counts[label]}`);
  }
  if (counts.yok) parts.push(`el yok: ${counts.yok}`);
  return parts.length ? parts.join(', ') : 'karışma yok';
}

async function runTest() {
  if (state.testBusy || !modelReady()) return;
  const target = el.testHareket.value;
  state.testBusy = true;
  updateControls();
  const counts = { tas: 0, kagit: 0, makas: 0, yok: 0 };
  let confidenceSum = 0;
  let confidenceCount = 0;
  for (let i = 0; i < 10; i++) {
    el.testIlerle.textContent = `${i + 1}/10`;
    await delay(210);
    const p = state.prediction;
    if (p) {
      counts[p.label]++;
      confidenceSum += p.confidence;
      confidenceCount++;
    } else {
      counts.yok++;
    }
  }
  const correct = counts[target];
  state.testLog.unshift({
    version: state.modelVersion,
    target,
    total: 10,
    correct,
    counts,
    avgConfidence: confidenceCount ? confidenceSum / confidenceCount : 0
  });
  state.testLog = state.testLog.slice(0, 9);
  el.testIlerle.textContent = '';
  state.testBusy = false;
  renderTestTable();
  updateControls();
}

function renderTestTable() {
  const rows = state.testLog.map(result => {
    const cls = result.correct >= 8 ? 'iyi' : result.correct >= 5 ? 'orta' : 'kotu';
    const stale = result.version !== state.modelVersion ? ' · eski veri' : '';
    return `<tr><td>${title(result.target)}</td><td class="test-sonuc ${cls}">${result.correct}/${result.total}</td><td>${summarizeTestCounts(result.counts)}</td><td>${pct(result.avgConfidence)}</td><td>v${result.version}${stale}</td></tr>`;
  });
  el.testTablo.innerHTML = rows.length ? rows.join('') : '<tr><td colspan="5">Henüz ölçüm yapılmadı.</td></tr>';
}

function chooseComputerMove() {
  if (el.adaptif.checked && state.playerMoves.length >= 3) {
    const counts = { tas: 0, kagit: 0, makas: 0 };
    for (const move of state.playerMoves) counts[move]++;
    const predicted = ORDER.reduce((best, label) => counts[label] > counts[best] ? label : best, 'tas');
    return COUNTER[predicted];
  }
  return ORDER[Math.floor(Math.random() * ORDER.length)];
}

async function captureDecisionPose() {
  const observations = [];
  for (let i = 0; i < 6; i++) {
    if (state.prediction && state.lastLandmarks) observations.push(state.prediction);
    await delay(80);
  }
  if (!observations.length) return null;
  const groups = {};
  for (const p of observations) {
    groups[p.label] ||= { label: p.label, count: 0, confidenceSum: 0, weight: 0 };
    groups[p.label].count++;
    groups[p.label].confidenceSum += p.confidence;
    groups[p.label].weight += p.confidence;
  }
  const best = Object.values(groups).sort((a, b) =>
    b.count - a.count || b.weight - a.weight
  )[0];
  return best ? { label: best.label, confidence: best.confidenceSum / best.count } : null;
}

function roundOutcome(player, computer) {
  if (player === computer) return 'tie';
  return BEATS[player] === computer ? 'player' : 'computer';
}

function resetRoundCards() {
  el.oyuncuHamle.textContent = '?';
  el.makineHamle.textContent = '?';
  el.oyuncuGuven.textContent = 'gizli';
  el.oyuncuKart.classList.add('bilinmiyor');
  el.makineKart.classList.add('bilinmiyor');
}

async function playRound() {
  if (state.roundBusy || !modelReady()) return;
  state.roundBusy = true;
  updateControls();
  resetRoundCards();
  state.roundNo++;
  const computerMove = chooseComputerMove();
  el.makineHamle.textContent = 'mühürlü';
  setStatus(el.oyunDurum, 'Makine seçimini yaptı ve mühürledi. Şimdi sıra sende.');

  for (const word of ['Taş', 'Kâğıt', 'Makas']) {
    el.geriSayim.textContent = word;
    await delay(620);
  }
  el.geriSayim.textContent = 'Göster!';
  const playerPose = await captureDecisionPose();
  el.makineHamle.textContent = title(computerMove);
  el.makineKart.classList.remove('bilinmiyor');

  let outcome = 'invalid';
  let resultText = '';
  if (!playerPose) {
    el.oyuncuHamle.textContent = 'Okunamadı';
    el.oyuncuGuven.textContent = 'el yok';
    el.oyuncuKart.classList.remove('bilinmiyor');
    resultText = 'El okunamadığı için bu el sayılmadı. Kamerayı ve el açısını kontrol et.';
  } else if (playerPose.confidence < state.threshold) {
    el.oyuncuHamle.textContent = 'Emin değilim';
    el.oyuncuGuven.textContent = pct(playerPose.confidence);
    el.oyuncuKart.classList.remove('bilinmiyor');
    resultText = `En yakın tahmin ${title(playerPose.label)} idi ama güven ${pct(playerPose.confidence)}; eşik ${pct(state.threshold)}. Bu el sayılmadı.`;
  } else {
    outcome = roundOutcome(playerPose.label, computerMove);
    el.oyuncuHamle.textContent = title(playerPose.label);
    el.oyuncuGuven.textContent = pct(playerPose.confidence);
    el.oyuncuKart.classList.remove('bilinmiyor');
    state.playerMoves.push(playerPose.label);
    if (outcome === 'player') {
      state.scores.player++;
      resultText = `${title(playerPose.label)}, ${title(computerMove).toLocaleLowerCase('tr')} hareketini yener. Bu el senin.`;
    } else if (outcome === 'computer') {
      state.scores.computer++;
      resultText = `${title(computerMove)}, ${title(playerPose.label).toLocaleLowerCase('tr')} hareketini yener. Bu el makinenin.`;
    } else {
      state.scores.tie++;
      resultText = 'İki taraf da aynı hareketi yaptı. Berabere.';
    }
  }

  state.history.unshift({
    round: state.roundNo,
    player: playerPose && playerPose.confidence >= state.threshold ? title(playerPose.label) : 'sayılmadı',
    computer: title(computerMove),
    outcome,
    confidence: playerPose ? playerPose.confidence : 0
  });
  state.history = state.history.slice(0, 10);
  renderGame();
  el.geriSayim.textContent = outcome === 'invalid' ? 'Tekrar dene' : outcome === 'player' ? 'Kazandın' : outcome === 'computer' ? 'Makine aldı' : 'Berabere';
  state.roundBusy = false;
  updateControls();
  setStatus(el.oyunDurum, resultText, outcome === 'player' ? 'iyi' : outcome === 'computer' || outcome === 'invalid' ? 'kotu' : '');
}

function renderGame() {
  el.skorOyuncu.textContent = state.scores.player;
  el.skorBerabere.textContent = state.scores.tie;
  el.skorMakine.textContent = state.scores.computer;
  if (!state.history.length) {
    el.gecmisTablo.innerHTML = '<tr><td colspan="5">Henüz el oynanmadı.</td></tr>';
    return;
  }
  el.gecmisTablo.innerHTML = state.history.map(row => {
    const cls = row.outcome === 'player' ? 'kazanan' : row.outcome === 'computer' ? 'kaybeden' : 'berabere';
    const text = row.outcome === 'player' ? 'sen' : row.outcome === 'computer' ? 'makine' : row.outcome === 'tie' ? 'berabere' : 'sayılmadı';
    return `<tr><td>${row.round}</td><td>${row.player}</td><td>${row.computer}</td><td class="${cls}">${text}</td><td>${pct(row.confidence)}</td></tr>`;
  }).join('');
}

function resetMatch() {
  state.roundNo = 0;
  state.scores = { player: 0, tie: 0, computer: 0 };
  state.playerMoves = [];
  state.history = [];
  resetRoundCards();
  el.geriSayim.textContent = 'Hazır mısın?';
  renderGame();
  if (!state.roundBusy) setStatus(el.oyunDurum, 'Maç sıfırlandı. Yeni el başlatabilirsin.');
}

function bindEvents() {
  el.kameraBaslat.addEventListener('click', startCamera);
  el.kameraKapat.addEventListener('click', closeCamera);
  el.simModu.addEventListener('click', startSimMode);
  el.simKapat.addEventListener('click', stopSimMode);
  el.hazirVeri.addEventListener('click', autoloadSimSamples);
  el.aynaSec.addEventListener('change', () => {
    state.mirror = el.aynaSec.checked;
    updateStage();
  });
  el.kameraSec.addEventListener('change', async () => {
    state.cameraId = el.kameraSec.value;
    if (state.cameraActive) await startCamera();
  });
  el.esik.addEventListener('input', () => {
    state.threshold = Number(el.esik.value) / 100;
    el.esikO.textContent = `%${el.esik.value}`;
    updateLiveUI(true);
  });
  el.simGurultu.addEventListener('input', () => {
    state.simNoise = Number(el.simGurultu.value) / 100;
    el.simGurultuO.textContent = `%${el.simGurultu.value}`;
  });
  document.querySelectorAll('[data-sim]').forEach(button => {
    button.addEventListener('click', () => {
      state.simGesture = button.dataset.sim;
      document.querySelectorAll('[data-sim]').forEach(b => b.classList.toggle('aktif', b === button));
      state.simPose = null;
    });
  });
  document.querySelectorAll('[data-ornek]').forEach(button => {
    button.addEventListener('click', () => captureSample(button.dataset.ornek));
  });
  document.querySelectorAll('[data-geri]').forEach(button => {
    button.addEventListener('click', () => undoSample(button.dataset.geri));
  });
  document.querySelectorAll('[data-temizle]').forEach(button => {
    button.addEventListener('click', () => clearSamples(button.dataset.temizle));
  });
  el.testBaslat.addEventListener('click', runTest);
  el.elBaslat.addEventListener('click', playRound);
  el.macSifirla.addEventListener('click', resetMatch);
  if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
    navigator.mediaDevices.addEventListener('devicechange', () => {
      if (state.cameraActive) refreshCameras();
    });
  }
  window.addEventListener('beforeunload', stopStream);
}

bindEvents();
renderSamples();
renderTestTable();
renderGame();
updateStage();
updateControls();
updateLiveUI(true);
requestAnimationFrame(frameLoop);

window.__TKM_TEST__ = {
  state,
  featureFromLandmarks,
  classifyLandmarks,
  generateSimLandmarks,
  startSimMode,
  stopSimMode,
  captureSample,
  autoloadSimSamples,
  modelReady,
  canClassify,
  closeCamera
};
window.__TKM_READY = initModel();
