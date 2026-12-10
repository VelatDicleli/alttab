# Labirent Faresi — Eğitmen Kılavuzu

**Yaş:** 12–15 · **Konu:** Ödülle öğrenme, Q-learning, keşif ve ödül tasarımı

Çocuklar fareyi doğrudan kontrol etmekle başlar; sonra fareyi ödül ve cezalarla eğitir. Fare hangi yolun doğru olduğunu baştan bilmez. Her hareketin notunu deneyimle değiştirir.

> Dersin fikri: Yapay zekâ neyin iyi olduğunu kendiliğinden anlamaz; ona verilen ödül ve ceza sinyallerinden öğrenir.

## Çalıştırma

`index.html` dosyasına çift tıklayın; tarayıcıda açılır. Kurulum, internet ya da başka dosya gerekmez. Ekranı perdeye yansıtın.

Üstteki **− / +** düğmeleri sayfayı büyütüp küçültür. Labirent alanına tıkladıktan sonra ok tuşları fareyi hareket ettirir.

## Etkinlik akışı

### 1. Isınma — fareyi kendin oynat (5–10 dk)

Bir öğrenci fareyi peynire ulaştırsın. Sorun:

- Hangi kararları siz verdiniz?
- Fare sizin bildiklerinizi biliyor mu?
- Harita olmasaydı nasıl öğrenirdi?

### 2. İlk eğitim (10–15 dk)

Ayarları değiştirmeden **Fareyi eğit** adımına geçip düğmeye basın. **Örnek denemeleri canlı göster** seçeneğini açık bırakın; ilk rastgele deneme ve sonraki bazı denemeler hızlandırılmış olarak izlenir. Eğitim bitince **Öğrendiğini oynat** düğmesini kullanın.

Tartışma:

- Başta neden rastgele dolaştı?
- Sonra neden daha kararlı görünüyor?
- Başarı grafiği düz bir çizgi değil; bunun sebebi ne olabilir?

### 3. Tek değişkenli deneyler (20–30 dk)

Her deneyden önce **Öğrendiklerini sil ve baştan başla** düğmesine basın. Aynı anda birden fazla ayarı değiştirmeyin; aksi hâlde sonucun hangi değişiklikten kaynaklandığı belirsizleşir.

Önerilen deneyler:

| Deney | Karşılaştırma | Beklenen gözlem |
|---|---|---|
| Tuzak riski | Tuzak cezası −1 ve −20 | Cezanın büyümesi farenin riskli yollardan kaçınmasını sağlayabilir. |
| Adım bedeli | Her adım 0 ve −1 | Adım cezası yoksa fare hedefe acele etmeyebilir. |
| Keşif | Keşif %5 ve %60 | Az keşif erken bulunan yola saplanabilir; çok keşif eğitimi gürültülü yapar. |
| Yanlış ödül | Tuzak +5, peynir 1 | Fare istenmeyen davranışı öğrenebilir. Bu “aptalca” değil, verilen ödüle uygundur. |

### 4. Labirent tasarımı (15–20 dk)

Çocuklar duvar ve tuzak ekleyip kendi labirentlerini kursun. Her tasarımdan sonra fareyi yeniden eğitsinler.

Sorular:

- Fare için imkânsız labirent yapılabilir mi?
- İki yol varsa fare hangisini seçiyor?
- Kısa ama tehlikeli yol ile uzun ama güvenli yol arasındaki seçimi ne belirliyor?

## Ekrandaki kavramlar

- **Eğitim bölümü:** Farenin başlangıçtan peynire, tuzağa veya adım sınırına kadar yaptığı bir deneme.
- **Son 20 başarı:** Son yirmi bölümde peynire ulaşma oranı.
- **En iyi yol:** Eğitim sırasında görülen en kısa başarılı yol.
- **Keşif oranı:** Farenin bildiği en iyi hareket yerine rastgele bir hareket deneme olasılığı.
- **Yön okları:** Her karede farenin şu anda en iyi bildiği hareket.

## Teknik açıklama

Oyunda basit bir Q-learning uygulaması vardır. Durum, farenin bulunduğu karedir. Her karede dört hareket için ayrı bir değer saklanır. Hareket iyi sonuç verirse değeri yükselir, kötü sonuç verirse düşer.

Bu, gerçek robotların veya oyun oynayan sistemlerin kullandığı daha büyük öğrenme yöntemlerinin küçültülmüş bir örneğidir. Burada amaç en iyi algoritmayı göstermek değil, ödülle öğrenmenin temel mantığını görünür kılmaktır.

## Dikkat edilecek noktalar

- Fare duvara çarpmayı, tuzağı ve peyniri yalnızca puan olarak görür; nesnelerin anlamını bilmez.
- Eğitim sırasındaki rastgelelik yüzünden aynı ayarlarla iki eğitim biraz farklı sonuç verebilir. Bu da tartışmaya açılabilir.
- Başarı grafiğinin bazen düşmesi normaldir; keşif sırasında fare hâlâ kötü hareketler dener.
- Bir labirentte peynire hiç ulaşılamıyorsa öğrenme gerçekleşemez. Bu durumda ödülleri değil, önce labirentin geçilebilirliğini inceleyin.

## Kapanış soruları

1. Fareye kural söyledik mi, yoksa deneyim mi kazandırdık?
2. Yanlış ödül verirsek fare neden yanlış davranış öğreniyor?
3. Gerçek hayatta hangi sistemler ödül ve ceza ile eğitilebilir?
4. Bir yapay zekâ istemediğimiz bir şey yaparsa ilk olarak neyi incelemeliyiz?

Beklenen çıktı: Çocuklar “yapay zekâ bizim isteğimizi anlamaz; bizim verdiğimiz hedefe göre davranır” fikrini kendi cümleleriyle söyleyebilmelidir.
