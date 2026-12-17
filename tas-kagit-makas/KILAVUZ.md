# Taş Kâğıt Makas Masası — 90 dakikalık atölye kılavuzu

**Yaş grubu:** 12–15<br>
**Süre:** 90 dakika<br>
**Çalışma biçimi:** bireysel; az katılımcıyla uygulanabilir<br>
**Konu:** bilgisayarlı görü, el takibi, veri toplama, sınıflandırma, güven skoru ve yapay zekânın sınırları

## Atölyenin amacı

Katılımcı kameraya taş, kâğıt ve makas hareketlerini göstererek kendi küçük el hareketi sınıflandırıcısını eğitir. Sonra bu modele karşı taş–kâğıt–makas oynar. Amaç hazır bir kamera oyunu oynamak değil, şu akışı deneyimlemektir:

```text
Kamera görüntüsü
→ 21 el noktası
→ örnek veri toplama
→ hareket sınıflandırma
→ oyun kararı
→ hata inceleme ve veriyi iyileştirme
```

## Öğrenme hedefleri

Atölye sonunda katılımcılar:

- Kameranın eli insan gibi “anlamadığını”, görüntüden sayısal noktalar çıkarıldığını açıklayabilir.
- MediaPipe el takip modelinin 21 el noktası ürettiğini bilir.
- Taş, kâğıt ve makas için örnek veri toplar.
- Benzerlik temelli basit bir sınıflandırıcının nasıl karar verdiğini açıklar.
- Güven skoru ve karar eşiği arasındaki ilişkiyi deneyimler.
- Işık, mesafe, el açısı ve veri kalitesinin model başarısını etkilediğini gözlemler.
- Kamera kullanan uygulamalarda izin ve gizliliğin önemini tartışır.

## Teknik hazırlık

- Her katılımcı için web kamerası olan bir bilgisayar önerilir.
- Dahili webcam, harici USB kamera veya bilgisayara kamera olarak tanıtılmış telefon kullanılabilir.
- Uygulama telefona doğrudan bağlanmaz; tarayıcının gördüğü video kaynaklarını listeler.
- Sayfa `tas-kagit-makas/index.html` dosyasından doğrudan açılabilir. Model ve MediaPipe çalışma zamanı gömülüdür; internet gerekmez.
- Chrome veya Edge önerilir.
- Kamera görüntüsü kaydedilmez ve internete gönderilmez; hesaplama cihazda yapılır.
- Kamera izni kurum tarafından engellenmişse veya cihazda kamera yoksa “Sanal el” modu kullanılabilir.

## 90 dakikalık akış

### 0–8 dakika — Makineye meydan oku

Eğitmen hazır bir modelle birkaç el oynar veya uygulamanın oyun ekranını gösterir.

Sorular:

- Bilgisayar benim taş mı yoksa kâğıt mı yaptığımı nasıl biliyor?
- Kamera gerçekten ne görüyor?
- Yanlış bilirse sebep kamera mı, model mi, veri mi?

### 8–18 dakika — Bilgisayar eli nasıl görür?

Şu kavramlar kısaca tanıtılır:

- video karesi ve piksel,
- el üzerindeki 21 nokta,
- koordinat,
- örnek veri,
- benzerlik,
- güven skoru.

Basit akış çizilir:

```text
Görüntü → 21 nokta → örneklerle karşılaştırma → tahmin → oyun sonucu
```

### 18–30 dakika — El iskeletini keşfetme

Katılımcı kamerayı açar ve şunları dener:

- elini yaklaştırıp uzaklaştırma,
- elini hafifçe döndürme,
- bir parmağı kapatma,
- ışığı veya arka planı değiştirme,
- elin ekran kenarına gitmesi.

Beklenen gözlemler:

- sistemin eli bazen kaybettiği,
- noktaların titreyebildiği,
- görüntünün aynalanabildiği,
- elin tamamen görünmesinin önemli olduğu.

### 30–50 dakika — Kendi verini topla

Her katılımcı üç hareket için örnek toplar:

- taş: kapalı yumruk,
- kâğıt: açık avuç,
- makas: iki parmak açık.

Önerilen sayı her hareket için 6–8 örnekdir. En az 3 örnek olmadan oyun açılmaz.

Önemli mesaj:

> Amaç bütün örnekleri birbirinin aynısı yapmak değil; aynı hareketin doğal küçük farklılıklarını modele öğretmek.

Örnek alırken el hafifçe yaklaştırılabilir, uzaklaştırılabilir ve döndürülebilir. Ancak hareketin kendisi değiştirilmemelidir.

### 50–62 dakika — Veri doktoru

Katılımcı her hareket için 10 karelik ölçüm yapar.

Tartışma soruları:

- Hangi hareket daha sık karıştı?
- Karışma hangi hareketle oldu?
- Güven ortalaması düşük mü?
- Eski veriyle yeni veri sonuçları arasında fark var mı?

Yanlış tahmin olursa:

1. Elin tamamen göründüğü kontrol edilir.
2. Hatalı poz doğru etiketle yeniden örnek olarak eklenir.
3. Yanlış alınmış örnek varsa geri alınır veya temizlenir.
4. Ölçüm tekrarlanır.

### 62–80 dakika — Maç ve strateji avcısı

Katılımcı kendi modeline karşı oynar.

Temel modda makine rastgele seçim yapar. “Strateji avcısı” açılırsa makine oyuncunun önceki tercihlerinin sıklığına bakar ve en sık oynanan harekete karşılık gelen seçimi yapar.

Sorular:

- Makine senin el hareketini mi yoksa stratejini mi tahmin ediyor?
- Bu iki öğrenme türü arasında ne fark var?
- Strateji avcısı açıkken yenilmekten kurtulmak için ne yapabilirsin?

### 80–90 dakika — Modeli kandırma ve kapanış

Katılımcı modeli zorlayan durumları dener:

- makası yarım açmak,
- kâğıdı yan tutmak,
- eli çok uzaklaştırmak,
- elin bir kısmını kapatmak,
- düşük ışık,
- başka birinin eli.

Kapanış soruları:

- Model neden bazı ellerde daha iyi çalıştı?
- Daha fazla veri her zaman daha iyi sonuç verir mi?
- Güven skoru düşükken sistemin tahmin yapması mı yoksa “emin değilim” demesi mi daha güvenli?
- Kamera görüntüsünü kaydetmekle yalnızca el noktalarını kullanmak arasında ne fark var?
- Bu teknoloji erişilebilirlik için nasıl kullanılabilir?

## Sınıf içi görev kartları

1. Her hareketten 6 örnek topla.
2. Taş, kâğıt ve makas için ayrı ayrı 10 karelik ölçüm yap.
3. En zayıf harekete iki örnek ekle ve aynı ölçümü tekrarla.
4. Karar eşiğini %35 ve %75 olarak dene. Hangi durumda sistem daha çok “emin değilim” diyor?
5. Makası yarım açarak modeli kandırmaya çalış.
6. Kamerayı biraz daha uzak bir noktaya koy ve başarı değişimini gözle.
7. Strateji avcısını açınca makinenin seni daha sık yenip yenmediğini 10 elle karşılaştır.

## Kamera ve gizlilik kuralları

- Kamera yalnızca katılımcı düğmeye bastıktan sonra açılır.
- Katılımcı istediği zaman kamerayı kapatabilir.
- Görüntü kaydedilmez.
- Görüntü internete gönderilmez.
- Sistem el noktalarının sayısal koordinatlarını kullanır.
- Kurum politikası veya veli izni gerekiyorsa atölyeden önce kontrol edilmelidir.

## Yedek plan

Kamera çalışmazsa “Sanal eli aç” kullanılır. Bu mod gerçek kamera görüntüsü yerine öğretici el noktaları üretir. Katılımcı yine veri toplama, sınıflandırma, güven skoru ve oyun mantığını deneyimleyebilir. Ancak sanal modun gerçek kamera verisi olmadığı açıkça söylenmelidir.

## Eğitmen için değerlendirme ölçütleri

Katılımcının başarısı yalnızca oyunu kazanmasıyla değerlendirilmemelidir. Daha önemli göstergeler:

- üç hareket için dengeli örnek toplaması,
- yanlış tahminleri veriyle ilişkilendirmesi,
- güven eşiğini bilinçli şekilde değiştirmesi,
- ölçüm sonuçlarını karşılaştırması,
- modelin sınırlarını ve gizlilik etkisini açıklayabilmesi.
