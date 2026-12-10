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
