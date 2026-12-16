# Akış Makinesi — Öğretmen Kılavuzu

**Konu:** Öneri algoritmaları — zevk profili, işbirlikçi filtreleme, popülerlik, keşif, geri besleme döngüsü

Katılımcılar gerçek filmlerden, şarkılardan, belgesellerden ve eğitim kanallarından oluşan bir katalogda kendi zevklerini "makineye öğretir"; akışın tesadüfen değil, beğeniler + arkadaş beğenileri + popülerlik + biraz keşif bileşimiyle sıralandığını deneyerek görür.

> Dersin fikri: Makine seni tanımaz; seçimlerinin etiketlerini toplar. Akış zevki yansıtır ama aynı zamanda zevki değiştirir.

## Çalıştırma

`index.html` dosyasına çift tıklayın; tarayıcıda açılır. Algoritma deneylerinin tamamı **çevrimdışı** çalışır; yalnızca medya önizlemeleri internet ister.

- YouTube, güvenlik nedeniyle `file://` ile açılan sayfada gömülü oynatıcıyı engelleyebilir (Error 153). Bu durumda önizleme YouTube sekmesinde açılır.
- Projeksiyonda gömülü oynatma için klasördeki `medya-sunucusu.py` dosyasını çalıştırın; betik boş bir yerel kapı seçip tarayıcıyı doğru adreste açar. Alternatif: klasörde `python -m http.server 8765 --bind 127.0.0.1` çalıştırıp `http://127.0.0.1:8765/index.html` açın.

## Öğrenme hedefleri

- Öğrenci, bir öneri sisteminin en az dört sinyalini (zevk, benzer kullanıcılar, popülerlik, keşif) adlandırır ve etkisini gösterir.
- Kişisel profilin "niyet okuma" değil, beğenilen içeriklerdeki etiketlerin matematiksel özeti olduğunu açıklar.
- Filtre balonu, popülerlik tuzağı, soğuk başlangıç ve geri besleme döngüsü kavramlarını örneklerle yorumlar.
- İşbirlikçi filtrelemenin gücünü ve mahremiyet/veri sınırlarını tartışır.

## 90 dakikalık ders akışı

| Süre | Etkinlik | Öğretmen anlatımı / sorular |
|------|----------|------------------------------|
| 0-5 | Açılış kancası | "Bir uygulama neden bazı şeyleri en üste koyar? Bu karar gerçekten senin kararın mı?" Sayfayı hiç beğeni olmadan gösterin; kişisel akışın tamamen kişisel olamayacağını fark ettirin. |
| 5-12 | Katalog ve medya tanıtımı | Bir film ve bir müzik önizlemesi açın. "Makine filmi izlemiyor, müziği dinlemiyor; künye, etiket ve davranış verisi görüyor." Tür filtrelerini ve arama kutusunu gösterin. |
| 12-20 | Soğuk başlangıç deneyi | Herkes en az 3, en çok 6 içerik beğensin; isteyen "+ Kendi içeriğini ekle" ile katalogda olmayan bir eseri özellik puanlarıyla eklesin. "Sıfır beğenide sistem ne biliyordu? Beğenince ne değişti?" Hazır profil kullananlarla kendi seçimini yapanları karşılaştırın. |
| 20-28 | Zevk profili okuma | Çubukları birlikte okuyun. "En yüksek özellik senin kişiliğin mi, yoksa seçtiğin kartların etiketi mi?" Tek bir beğeninin profili nasıl sürüklediğini bir öğrenci örneğinde gösterin. |
| 28-38 | Üç akışı karşılaştırma | Yayın yılı, popüler akış ve kişisel akışın ilk üç sırasını tahtaya yazdırın. "Neden aynı katalog üç farklı sıraya dönüştü?" İlk deney defteri satırını ekletin. |
| 38-50 | Deney 1: Popülerlik tuzağı ve filtre balonu | Önce "popülerlik tuzağı", sonra "filtre balonu" çalıştırın. Her seferinde ilk üç öneriyi ve çeşitliliği deftere ekletin. "Çeşitlilik azaldı mı? Bunun kullanıcıya ve kültüre maliyeti ne?" |
| 50-62 | Deney 2: İşbirlikçi filtreleme | Öğrenciler kodlarını en az iki arkadaşıyla paylaşsın. Örnek sınıfı kapatıp yalnızca gerçek kodlarla deney yapın. "Sana benzeyen biri neyi beğendiyse sistem neden onu sana öneriyor?" Benzerlik çubuklarını yorumlatın. |
| 62-72 | Geri besleme döngüsü | 5 tur simülasyonu çalıştırın. "Akış zevki yansıtıyor mu, zevki değiştiriyor mu? İzlemek beğenmek midir?" Simülasyonun kasıtlı basitleştirme olduğunu vurgulayın. |
| 72-82 | Gerçek dünya ve eleştirel okuma | "Gerçek platformlarda hangi ek sinyaller olabilir?" İzlenme süresi, duraklatma, atlama, abonelik, reklam, yaş güvenliği ve moderasyonu tartışın. Popülerliğin her zaman kalite demek olmadığını örnekletin. |
| 82-88 | Küçük grup sunumu | 2-3 kişilik gruplar defterlerinden en ilginç karşılaştırmayı anlatsın: hangi ayar, ne değişti, neden? |
| 88-90 | Çıkış bileti | Herkes yazsın: (1) iki öneri sinyali, (2) filtre balonunun bir riski, (3) daha sağlıklı akış için algoritmada değiştireceği bir şey. |

## Olası yanlış anlamalar

- **"Makine beni tanıyor"** → Hayır; yalnızca bu küçük katalogdaki seçimlerin özellik toplamını kullanıyor.
- **"Popüler olan en iyidir"** → Popülerlik yalnızca bir sinyaldir; kalite, yaş uygunluğu veya kişisel ihtiyaçla aynı şey değildir.
- **"İzlenen her şey beğenilmiştir"** → Simülasyonda döngüyü göstermek için böyle varsayıyoruz; gerçekte izlemek, bitirmek ve beğenmek farklı davranışlardır.
- **"Öneri tarafsızdır"** → Sinyal seçimi, ağırlıklar ve katalog kararları sonucu değiştirir.

## Hazırlık ve güvenlik

- Ders öncesi projektörde interneti ve gömülü medya oynatmayı deneyin.
- Öğrenciler gerçek adlarını yazmak zorunda değildir; takma ad kullanılabilir. Kodlar yalnızca katalog numaralarını taşır, ancak yine de sınıf dışında paylaşılmamalıdır. Katılımcının kendi eklediği özel içerikler arkadaş koduna bilinçli olarak dahil edilmez — kod herkeste ortak olan kataloğu taşır. Bu kısıt derste "neden arkadaşımın kodu benim eklediğim şarkıyı taşıyamaz?" sorusuyla veri standartlaşması tartışması açar.
- YouTube/Spotify gibi platformlarda okul filtreleri ve yaş politikaları geçerlidir. Öğretmen hangi önizlemenin açılacağını kontrol etmelidir.

## Veri ve gerçeklik notu

Eser adları, sanatçı/yapım bilgileri ve yıllar gerçek künyelerdir. Özellik puanları (0-5) ve popülerlik puanları (0-100) ders için sadeleştirilmiş insan etiketleridir; gerçek platformlarda bu sinyaller çok daha fazla kullanıcı davranışından sürekli hesaplanır.

Telif nedeniyle ticari filmlerin ve şarkıların tamamı projeye kopyalanamaz; gömülü medya yalnızca yayıncının izin verdiği fragman/temsilî video veya Apple Music/iTunes tarafından sunulan yaklaşık 30 saniyelik müzik önizlemesidir.
