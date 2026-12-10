# Veri Dedektifi — Eğitmen Kılavuzu

**Yaş:** 12–15 · **Konu:** Yapay zekâyı örneklerle eğitmek — sınıflandırma (karar ağacı) ve üretim (piksel modeli)

İki etkinlik tek dosyada: **Veri Dedektifi**'nde çocuklar bir yapay zekâ dedektifi eğitir; kural söylenmez, dedektif kuralı verilen örneklerden çıkarır. **Çizgimi Devral**'da aynı çizgi, farklı örneklerle eğitilmiş modeller tarafından tamamlanır — üçüncü modeli çocuk kendi seçtiği örneklerle eğitir.

> Dersin fikri: Yapay zekâ, verisi kadar iyidir. Ne gördüyse onu bilir.

## Çalıştırma

`index.html` dosyasına çift tıklayın; tarayıcıda açılır. Kurulum, internet ya da başka dosya gerekmez. Ekranı perdeye yansıtın.

**Perde kullanımı:** Her ekranın üstünde bir gezinme çubuğu var — **Kantin · Çizgimi Devral** sekmeleri oyunlar arasında geçiş yapar (aktif oyun işaretlidir). Yanındaki **− / +** düğmeleri tüm sayfayı %70 ile %180 arasında büyütüp küçültür; perdede okunabilirlik için bunu tarayıcı yakınlaştırması yerine kullanın. Klavyede **1 ve 2** tuşları da oyunları değiştirir (metin alanına yazılırken devre dışıdır).

Cihazı olan takımlar varsa aynı `index.html` dosyasını onların bilgisayarına kopyalayın; her bilgisayarda ayrı bir dedektif olur. Cihaz yoksa bütün sınıf perdedeki tek dedektifi eğitir: çocuklar söyler, siz tıklarsınız.

Dedektifin öğrendikleri tarayıcıda saklanır; sayfa kapanıp açılsa da kalır. Sıfırlamak için sağ üstteki **Baştan başla** düğmesine basın.

## İkinci oyun: Çizgimi Devral

[Çizgimi Devral](index.html#cizgimi-devral) aynı dosyadadır; iki oyun için yalnızca `index.html` gerekir. **Başlatmak için söyleyin:** “İki modele aynı V’yi verdik. Neden aynı resmi yapmadılar?”

1. **Çizgimi devral** ile hazır V’yi iki modele aynı anda verin. Çocuk kendi çizgisini de çizebilir. Çizgiler kesişebilir; silmek için **Silgi** düğmesini kullanın. Klavyede oklar ve boşluk tuşu kullanılabilir.
2. **Aynı çizgiyi başka yorumla** ile bir sonraki silueti deneyin. Her defterde altı şekil, şekil başına on iki örnek vardır. İlk yorum için çizginin konumu değil, ortak ölçekteki hatların birbirine yakınlığı karşılaştırılır; sağa ve sola bakan örnekler birlikte değerlendirilir. Örneğin iki tekerlek ve kadroyu bir de kâğıdın köşesine çizin. Hayvan modeli bisiklet seçemez; araç modelinin sonucunu inceleyin. Altı yorumdan sonra başa dönülür. **Aynı koşullarla başa sar** aynı yorumu tekrar eder.
3. **Bir hamleye yakından bak** bölümünde olasılıkları karşılaştırın. Bir renk düğmesine basınca bütün çizimlerde sıradaki piksel o renge zorlanır. Devamı değişebilir ama değişmek zorunda değildir. **Bu modeller ne gördü?** bölümünden eğitim örneklerine bakın.
4. **Kendi modelini eğit** panelinde çocuk örnek havuzundan şekiller seçer (en az bir); Model C seçilen şekiller arasından çocuğun çizgisine en çok benzeyeni bulur ve yalnızca onun örnekleriyle eğitilmiş halde aynı çizgiyi aynı koşullarla tamamlar. Önce tahmin alın: yalnızca Roket seçilirse ne çıkar? Kedi + Bisiklet karışırsa hangisi kazanır? Kazanan çizgiye göre değişir — çizgiyi biraz değiştirip sonucun hangi şekle kaydığını izletin. Burada çocuk modeli gerçekten eğitir — tıpkı dedektife dosya seçtirmek gibi, arşivi kendisi kurar.

**Çıkış sorusu:** “Başlangıç çizgimi değiştirmeden, daha çok hayvana benzeyen sonuçlar almak için neyi değiştirirdin?” Beklenen fikir: model çocuğun niyetini okumaz; eğitim çizimlerinde öğrendiği renk ilişkilerinden devam üretir. Etkinlikte küçük bir istatistiksel piksel modeli kullanılır, hazır resim seçimi veya difüzyon modeli değil.

## Oyun

- Kantinden yiyecek kayboluyor. Şüpheliler: kedi, karga, sincap.
- Ekranın açılış çerçevesi: "Rehber sizde; dedektif onu okuyamıyor." Suçluyu bulmak kolaydır; asıl görev dedektifin hangi ipucuna güvendiğini bulup gerekirse onarmaktır.
- Her dosya bir olay yeri resmidir ve üç ipucu taşır: iz, saat, çalınan yiyecek.
- Ekrandaki rehber kesin kuralları söyler:
  - Kedi yalnızca gece gelir, pati izi bırakır.
  - Karga yalnızca gündüz gelir, pençe izi bırakır.
  - Sincap yalnızca gündüz gelir, pati izi bırakır.
  - Sevdikleri yiyecek yalnızca "genellikle" doğrudur.
- Doğru cevap her zaman bellidir: gece ise kedi; gündüz ve pençe izi ise karga; gündüz ve pati izi ise sincap.
- **Dedektifin aklını göster:** dedektifin o ana kadar çıkardığı kuralı ağaç olarak açar.
- **Büyük vakayı çöz:** dedektif her turda aynı 20 vakada sınanır. Bu vakalardaki ipucu birleşimleri arşivde de vardır. Skor, iki eğitim seçimini karşılaştırır; tam puan yepyeni bir durumda başarı garantisi değildir.

## 90 dakikalık ekip atölyesi

**Eski sürümün süre değerlendirmesi:** 18 eğitim dosyası var ama 20 soruluk aynı sınavda üç doğru dosya seçimi tam puana yetiyor. Etiketleme, ağacı okuma ve bir onarım denemesi için yaklaşık 20–35 dakika planlardım; bu bir sınıf ölçümü değil, görev sayısına dayalı tahmin. Yeni planda kalan zaman daha fazla tıklamaya değil, kontrollü deney ve karar savunmasına ayrılıyor.

**Hazırlık:** Ekip başına bir kâğıt ve kalem yeter. Tahtaya `Dosyalar | Beklediğimiz ilk soru | Gerçek ilk soru | Doğru / 20` yazın. 3–4 kişilik ekiplerde bir kişi cihazı kullanır, biri itiraz eder, biri kanıtları yazar, varsa dördüncü kişi sözcüdür. Her turda rolleri kaydırın. Yeni sınıf için sayfayı yenileyin (zarf kapanır); eski etiketler varsa **Baştan başla** ile temizleyin. Derste bu düğme görevi değiştirmez.

Oyunda **Ekip atölyesi · Kantin soruşturması** panelini açın. Dört görev vardır; görevleri siz ilerletirsiniz, geri sayım veya bekleme kilidi yoktur. Cihaz tekse tüm ekipler önce kâğıtta karar verir; ekiplerin önerilerini sırayla perdede deneyin.

| Dakika | Uygulama | Devam etmeden önce |
|---|---|---|
| 00–10 | İlk ihbar: 3 dk sessiz oy, 4 dk ikili itiraz, 3 dk rehberle karşılaştırma. | Her ekip “Simit tek başına yetmez, … görmek isteriz” cümlesini tamamlasın. |
| 10–35 | Üç doğru örnek yetmez mi?: boş modeli sınayın (4 dk), ilk üç dosyayı öğretip skor tahmini alın (6 dk), tekrar sınayıp ağacı açın (8 dk), bir hatayı inceleyin (7 dk). | Skoru siz açıklamayın. Ağaçta ilk soru yiyecek çıkacak — “Rehberde böyle bir kural var mı?” diye sorun. |
| 35–60 | Eksik vardiya: dedektifi temizleyip yalnızca gündüz dosyalarını öğretin (7 dk), gece hatalarını sayın (8 dk), bir gece örneği ekleyip karşılaştırın (10 dk). | Sonuçları önce/sonra diye yazsınlar; toplam puan tek başına kabul edilmez, gece vakalarına ayrıca bakılsın. |
| 60–80 | Mühürlü zarf: iki ihbarı okuyun (3 dk), kurul kararı ve kanıt isteği yazdırın (7 dk), oyu girip kaydı açın (3 dk), müdüre kural yazdırın (7 dk). | “İz yok” bir hayvan türü değil. İki ihbar modele aynı görünüyor. Zarfın kamera kaydı eğitim verisi değildir; gerçekleri ancak karardan sonra açın. |
| 80–90 | Kapanış: her ekip en çok fikrini değiştiren vakayı kısaca anlatsın (5 dk); bireysel çıkış bileti (5 dk). | Bilet kalıbı: “Dedektife … durumunda güvenmem; çünkü … vakasında … gördüm. Önce … isterim.” |

**Tempo ayarı:** İlk deney uzarsa herkesin ikinci kez cihaz başına geçmesi yerine ikinci öneriyi perdede sınayın. Finali 60. dakikada başlatın. Erken bitirenlere “Hangi tek ipucunu silersem iki farklı hayvanın dosyası aynı görünür?” kartını hazırlatın; finalin kamera kaydını önceden göstermeyin.

**Finalin püf noktası (yalnızca eğitmene):** Yağmurlu gündüz vakası eğitim ve sınav setinde yok. Modelinizin verdiği isme itiraz edin, çocuğun verdiği isme değil: “Bu aynı girdiye iki farklı doğru cevap verebilir mi?” Kamera iki farklı hayvanı gösterince ilk oyu geri okutun. İyi kurul kararı doğru hayvanı şansla seçmek değil, eksik kanıtı fark etmektir.

## Eğitmen için çözüm notları ve isteğe bağlı deneyler

### 1. Eğitilmemiş dedektif

Hiç dosya öğretmeden **Büyük vakayı çöz** düğmesine basın. Sonuç %35.

Sorun: "Neden üçte bir civarında?" (Üç şüpheli var; rastgele seçiyor.)

### 2. İlk üç dosya ve tuzak

Sınıfla birlikte **Dosya 1** (kedi), **Dosya 2** (karga) ve **Dosya 3** (sincap) dosyalarını öğretin. Sonra büyük vakayı çözdürün. Sonuç %30: eğitilmemiş hâlinden bile kötü.

Sorun: "Üç doğru örnek verdik. Neden kötüleşti?" Cevabı hemen vermeyin.

**Dedektifin aklını göster** düğmesine basın. Ağaçta tek soru var: "Çalınan yiyecek?" Dedektif ize ve saate hiç bakmıyor.

Sorun: "Rehberde böyle bir kural var mı? Bunu nereden çıkardı?" (Üç örnekte de hayvanlar en sevdikleri yiyeceği çalmıştı. Dedektif tesadüfi bir ipucuna saplandı.)

Büyük vakada kırmızı çerçeveli bir vakaya dokunup "Nasıl karar verdi" satırını okutun.

### 3. Dedektifi düzelt

Sorun: "Dedektife hangi dosyayı gösterirsek yiyeceğe güvenmeyi bırakır?" (Bir hayvanın alışılmadık yiyecek çaldığı dosyalar; örneğin Dosya 7: sincap simit çalmış. Tek dosya yetmez: 1, 2, 3 ve 7 ile sonuç %40 olur, birkaç dosya daha gerekir.)

**Tek değişkenli deney:** İlk üç dosyayla 6/20 sonucunu gördükten sonra yalnızca 3. dosyayı eğitimden çıkarın. Yerine 7. dosyayı sincap diye öğretin. Şimdi yine üç doğru örnek var ama sonuç 20/20: karga da sincap da simit çaldığı için yiyecek tek başına onları ayıramıyor. İki ağacı karşılaştırın: “Örnek sayısı değişmedi. Dedektifin fikrini ne değiştirdi?” Tam puandan sonra yağmurlu zarfı kullanarak hangi bilginin hâlâ eksik kalabileceğini tartışın.

Sorun: "Bu dosyayı neden seçtiniz?", "Ağaç nasıl değişti?"

### 4. Görevler

Her görevden önce **Baştan başla** ile sıfırlayın.

- **En az dosya:** %100'e en az kaç dosyayla ulaşılır? (Üç dosya yeter: 1, 2 ve 7. Önemli olan sayı değil, doğru örnekler.)
- **Tek tip örnek:** Yalnızca gündüz dosyalarını öğretin. Gece vakalarında ne oluyor? (Dedektif kediyi hiç tanımaz; gece vakalarını sincap sanır, izsiz olanlarda "bunu hiç görmedi" der. Sonuç %65'te kalır.)
- **Yanlış öğret:** Birkaç dosyayı bilerek yanlış işaretleyin. Ağaç ve sonuç nasıl bozuluyor? Sonra düzeltin.
- **Çelişkili örnek:** Aynı ipuçlarını taşıyan dosyalara farklı hayvanlar verin (ör. 2. ve 4. dosya gibi ayrışmayan bir ikili). Büyük vaka ayrıntısı artık "bildiği tek hayvanı söyledi" demez; "Aynı ipuçlarına farklı hayvan etiketleri verilmiş, dedektif bu örnekleri ayıramadı" der. Etiket sayısı eşitse "bu tahmini destekleyen tek bir kazanan yok" notu eklenir.
- **En kötü dedektif:** Büyük vakada en düşük sonucu alan dedektifi yetiştirin. Bunu nasıl başardınız?

### 5. Kapanış

Çocukların yaşadığı anlara bağlayarak özetleyin:

1. Dedektife kural söylemedik; örnek verdik, kuralı kendi çıkardı.
2. Az ve birbirine benzeyen örnek, yanıltıcı bir kural doğurdu (yiyecek tuzağı).
3. Görmediği durumu bilemedi.
4. Yanlış öğretince yanlış öğrendi.

Sorun: "Telefonunuzda örneklerle öğrenen neler var?", "Bir yapay zekâ yanlış karar verirse ilk nereye bakmalıyız?"

## Bilmeniz gerekenler

- Oyun kısa sürede çözülür: iyi seçilmiş üç dosya %100 verir. Dersi dolduran şey oyunun kendisi değil, yukarıdaki görevler ve aralardaki konuşmalardır.
- Sınav ekranı "hiç görmediği vakalar" demez: aynı 20 vaka her turda sorulur ve tam puanın yeni bir durumda başarı garantisi olmadığı ekranda da yazar. Bunu çocuklara "Bu sınav neyi ölçüyor, neyi ölçmüyor?" diye sorabilirsiniz.
- Takımlar arası ortak puan tablosu yoktur; takımlar sonuçlarını söyler.
- Buradaki dosya numaraları ve yüzdeler `index.html` içindeki vaka listelerine göredir. Listeleri değiştirirseniz bunlar da değişir.
