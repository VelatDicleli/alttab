# Proje notları

- Atölyeler çoğunlukla kurulumsuz, tarayıcıda açılan statik HTML sayfalarıdır.
- `labirent-faresi/robot.html`, `file://` ile açıldığında ES module/CORS hatası vermemesi için paketlenmiş klasik script kullanır.
- `labirent-faresi/robot.js` doğrudan düzenlenmemelidir; esas kaynak `labirent-faresi/robot.src.js` dosyasıdır.
- Robot paketini yeniden üretmek için:
  ```bash
  npm install --prefix .tmp-verify esbuild@0.24.2 --no-audit --no-fund
  .tmp-verify/node_modules/.bin/esbuild labirent-faresi/robot.src.js --bundle --format=iife --minify --legal-comments=inline --outfile=labirent-faresi/robot.js
  ```
- Hızlı doğrulama için depo kökünde `python -m http.server 8765 --bind 127.0.0.1` çalıştırılıp `http://127.0.0.1:8765/labirent-faresi/robot.html` açılabilir. Sayfa ayrıca doğrudan `labirent-faresi/robot.html` dosyasına çift tıklanarak da çalışmalıdır.
- `kelime-tahmini/index.html` metin setlerini `<script type="application/json" id="veri">` bloğunda gömülü tutar; `file://` ile CORS hatası olmaması için `fetch` kullanılmaz. Veri değişirse `kelime-tahmini/KILAVUZ.md` içindeki referans skorlar yeniden ölçülmelidir.
- Headless tarayıcı testleri için `npm install --prefix .tmp-verify playwright-core@1.49.1 --no-audit --no-fund` kurulup `chromium.launch({executablePath:"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"})` ile Edge kullanılabilir (örnek: `.tmp-verify/kelime-check.mjs`, `.tmp-verify/kelime-ui.mjs`).
- `akis-makinesi/index.html` tek dosyalık statik atölyedir ve algoritma deneyleri `file://` ile çalışır. YouTube, `file://` sayfalarda gömülü oynatıcıyı Error 153 ile engellediği için video önizlemelerinde sayfa açıklamalı yedek bağlantı gösterir; projeksiyonda gömülü video için `akis-makinesi/medya-sunucusu.py` kullanılabilir. Müzikler Apple Music'in resmî embed önizlemelerini kullanır ve `file://` altında da yüklenebilir.
- Akış Makinesi doğrulaması: `node .tmp-verify/akis-v2-smoke.mjs` (Edge + playwright-core; dosya modu, HTTP gömülü video modu, mobil/masaüstü taşma, kalıcılık, arkadaş kodları, özel içerik ekleme ve medya UI kontrolleri). Özel içerik özelliği ayrıca OZEL_ICERIK_TEST_OK ile doğrulanır.
- `tas-kagit-makas/rps.js` doğrudan düzenlenmemelidir; esas kaynak `tas-kagit-makas/rps.src.js` dosyasıdır. `tas-kagit-makas/rps-assets.js` de üretilmiş bir dosyadır ve MediaPipe wasm/model varlıklarını gzip+base64 olarak gömer; böylece sayfa internet olmadan ve `file://` ile açıldığında da modeli yükleyebilir.
- Taş-kâğıt-makas paketini yeniden üretmek için:
  ```bash
  npm install --prefix .tmp-verify esbuild@0.24.2 @mediapipe/tasks-vision@0.10.21 --no-audit --no-fund
  python tas-kagit-makas/varlik_uret.py
  .tmp-verify/node_modules/.bin/esbuild tas-kagit-makas/rps.src.js --bundle --format=iife --minify --legal-comments=inline --outfile=tas-kagit-makas/rps.js
  ```
  `varlik_uret.py` eksikse `hand_landmarker.task` dosyasını indirir ve SHA-256 bütünlüğünü doğrular.
- Taş-kâğıt-makas doğrulaması: `node .tmp-verify/tkm-full-smoke.mjs` (dosya modu, masaüstü/mobil taşma, sanal el, sınıflandırma, 10 karelik ölçüm ve oyun turu). Kamera boru hattı için `node .tmp-verify/tkm-camera-check.mjs` kullanılabilir. Gerçek el görüntüleriyle uçtan uca doğrulama için önce `python .tmp-verify/tkm-video-olustur.py` çalıştırılıp sonra `node .tmp-verify/tkm-realvideo-e2e.mjs` kullanılır; bu test MediaPipe örnek görsellerinden üretilen sahte kamera videosunu kullanır ve `REAL_VIDEO_E2E_OK` yazmalıdır.
