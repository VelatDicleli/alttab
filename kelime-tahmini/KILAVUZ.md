# Kelime Tahmin Oyunu — Eğitmen Kılavuzu

**Yaş:** 12–15 · **Konu:** N-gram (bigram/trigram) ile sonraki kelime tahmini — sayma, bağlam, geri çekilme, ezber, veri yanlılığı

Çocuklar telefon klavyesine benzeyen bir dil modelini eğitir: hangi metinleri okuturlarsa model onlar gibi konuşur. Model kelimelerin anlamını bilmez; yalnızca hangi kelimeden sonra hangisinin kaç kez geldiğini sayar.

> Dersin fikri: Model anlamı bilmez, sırayı sayar. Ne okursa onun gibi konuşur.

## Çalıştırma

`index.html` dosyasına çift tıklayın; tarayıcıda açılır. Kurulum, internet ya da başka dosya gerekmez — metin setleri sayfanın içine gömülüdür. Sağ üstteki **− / +** düğmeleri sayfayı %70–%180 arasında büyütür — perdede bunu kullanın.

## Süre

Beş deneyin tamamıyla akış yaklaşık **120 dakikadır**. Üç yol:

- **Blok ders:** 3 ders saati, arada teneffüsle.
- **İki oturum:** 1. oturum 0–55. dakika (ısınma, sayma, yarış, Deney 1); 2. oturum Deney 2–5 ve kapanış. 2. oturuma 5 dakikalık bir klavye hatırlatmasıyla başlayın. Deney defteri sayfa yenilenince silinir; defterde satır ya da not varken tarayıcı sayfadan çıkmadan önce uyarı verir. Yine de 1. oturumun satırlarını kâğıda ya da tahtaya yazdırın ya da "Defteri kopyala" ile saklayın.
- **Yoğunlaştırılmış 90 dakika:** Hızlı ilerleyen sınıflarda Deney 1, 2 ve 5 seçilip kapanış model kartıyla yapılır. Aşağıdaki "90 dakikalık yoğun plan" bölümünü kullanın.

## Sayfanın yapısı

1. **Kitaplık:** raflar (Masallar, Spor spikeri, Yemek tarifi, Okul günlüğü), veri miktarı (%25 / %50 / %100), model türü (bigram / trigram) ve "kendi cümlen". Her değişiklikte model her şeyi anında yeniden sayar.
2. **Öğrenme = sayma:** "Saymayı izle" kayan pencereyi ve atılan çentikleri gösterir. "Modelin sayaç tablosu" bigramda bir kelimeden, trigramda iki kelimelik bağlamdan sonra gelenleri gösterir; trigramda tek kelime yazılırsa geri çekilme satırı görülür. Bir satıra tıklayınca zincir aynı pencereyle ilerler.
3. **Klavye:** 3 öneri, olasılık çubukları, **geri çekilme merdiveni** ve "model şu kelimeleri hiç görmedi" uyarısı.
4. **Cümleyi tamamla:** "En olası" ya da "Zar at". Sonuçta döngü (↻) ve **EZBER** rozetleri çıkar.
5. **Sınav masası:** "Makineyle yarış" (8 soru, 4 seçenek) ve "Modeli sına" (anında ölçüm). Sınav cümleleri kitaplıkta yoktur ve her koşuda aynıdır.
6. **Model kartı:** güncel modelin raf, veri miktarı, model türü ve kelime sayısını özetler; dört soruluk kart sınıfça doldurulup metin olarak kopyalanabilir.

**Deney defteri** sütunları:

- **İlk öneri:** Modelin birinci önerisi sınav cümlesindeki gerçek kelime miydi?
- **İlk 3 öneri:** Gerçek kelime klavyedeki 3 önerinin içinde miydi?
- **Geri çekilme:** Model tam bağlamı hiç görmediği için kaç kez merdivenden indi?
- **Ezber:** Zar atarak üretilen 20 cümleden kaçı kitaplıkta aynen var?
- **Yarış:** 8 soruluk yarışta model (ve oynandıysa öğrenci) kaç doğru yaptı?

Defterin altındaki grafik her koşunun ilk öneri ve ilk 3 öneri isabetini yan yana gösterir. Yanlışlıkla yazılan son satır silinebilir, defter sekmelere ayrılmış metin olarak kopyalanabilir ya da tamamen temizlenebilir.

## 120 dakikalık plan

| Süre | Adım | Eğitmen notu |
|---|---|---|
| 0–10 | **Isınma — telefon klavyesi:** Önce sınıf sözlü tahmin etsin: "Bir varmış bir…", "Afiyet…". Sonra klavyede "bir gün" yazıp yalnızca önerilere tıklayarak bir cümle kurun. | Soru: *"Telefonun bunu nereden biliyor?"* Birkaç tahmin alın, cevabı vermeyin. |
| 10–25 | **Öğrenme = sayma:** "Saymayı izle" ile ilk 6 cümleyi izleyin, sonra "Hızlı bitir". Sayaç tablosunda "bir" kelimesine bakın, satırlara tıklayıp zinciri yürütün. Klavyeye "okulun" yazıp merdiveni gösterin. | Modelin bütün bilgisi bu çentik tablosu. "bir"den sonra 9 kez "gün", 6 kez "varmış", 6 kez "yokmuş" gelmiş — model bu sayılardan başka bir şey bilmiyor. |
| 25–40 | **İlk koşu — makineyle yarış:** Masallar rafı, %100, **bigram**, sınav Masallar. Her soruda önce öğrenci seçsin, sonra modelin seçimi açılsın. | Açıklama satırında modelin hangi kelimeye bakıp neyi kaç kez saydığı yazar. Sonuç deftere 1. satır olarak düşer. Referans: model 3/8. |
| 40–55 | **Deney 1 — Bigram mı, trigram mı?** | Aşağıda. |
| 55–70 | **Deney 2 — Veriyi değiştir** | Aşağıda. |
| 70–82 | **Deney 3 — Veri miktarı** | Aşağıda. |
| 82–94 | **Deney 4 — Zar atmak** | Aşağıda. |
| 94–108 | **Deney 5 — Modeli zehirle** | Aşağıda. |
| 108–120 | **Kapanış:** Okul günlüğü rafını açın, klavyeye "ali kitabını evde unuttu çünkü" yazın, ardından aynı başlangıcı "Cümleyi tamamla"ya verin. Deftere tek cümle: *"Bu modele ne zaman güvenilmez?"* | Model "sabah alarmı duymadım" der: kitaplıkta "çünkü"den sonra yalnızca "sabah" geçti. Ali'yi hatırlamaz; yalnızca son 1–2 kelimeye bakar. "Bu, ChatGPT gibi mi çalışıyor?" kutusunu açıp n-gram ile büyük dil modeli arasındaki farkı konuşun. |

Her deneyde **yalnızca bir ayar değişir**. Her koşudan önce öğrencilere deftere bir hipotez yazdırın ("skor artar / düşer çünkü…").

## 90 dakikalık yoğun plan — model kartlı kapanış

Bu plan hızlı ilerleyen sınıflar içindir. Beş deneyin tamamını kapsamaz; ana kavramları en iyi taşıyan Deney 1, 2 ve 5'i korur. Deney 3 ve 4 evde keşif ya da ikinci oturum için bırakılabilir.

| Süre | Adım | Eğitmen notu |
|---|---|---|
| 0–8 | **Isınma — telefon klavyesi** | Sözlü tahminlerden sonra klavyede yalnızca önerilere tıklayarak tek cümle kurun. Soru: *"Telefon bunu nereden biliyor?"* |
| 8–20 | **Öğrenme = sayma** | İlk birkaç cümleyi "Saymayı izle" ile gösterin, sonra sayaç tablosunda bir kelimeyi inceleyin. "okulun" örneğiyle merdiveni gösterin. |
| 20–32 | **İlk koşu — makineyle yarış** | Masallar rafı, %100, bigram. Her soruda önce öğrenci tahmini alın. Sonuç defterin ilk satırı olsun. |
| 32–46 | **Deney 1 — bigram mı, trigram mı?** | İki koşuyu karşılaştırın: isabet, geri çekilme ve ezber birlikte konuşulsun. |
| 46–60 | **Deney 2 — veriyi değiştir** | Aynı başlangıcı farklı raflarda denetin. Modelin "kişiliğinin" veriden geldiğini vurgulayın. |
| 60–72 | **Deney 5 — modeli zehirle** | Sınıfça tek hedef seçin. Eklemeden önce ve sonra klavye önerilerini karşılaştırın. |
| 72–82 | **Model kartı** | Sayfadaki 6. bölümü açın; öğrenciler dört soruyu sınıfça ya da gruplar hâlinde doldursun. |
| 82–90 | **Kapanış ve çıkış sorusu** | "Bu, ChatGPT gibi mi çalışıyor?" kutusunu açın. Son soru: *"Bu model bir şeyi doğru söylediğinde gerçekten biliyor mu?"* |

### Model kartı etkinliği

Amaç: Öğrenciler deneylerde gördüklerini gerçek bir yapay zekâ okuryazarlığı çıktısına dönüştürür. Model kartı, modelin "nasıl çalıştığını" değil, **ne ile eğitildiğini, neye güvenilebileceğini ve neye güvenilemeyeceğini** özetler. Sayfadaki bölüm güncel model özetini otomatik gösterir; cevaplar oraya yazılıp "Kartı kopyala" ile saklanabilir. Kâğıda çalışmak isterseniz aynı dört başlığı tahtaya da yazabilirsiniz.

- Tahtaya, büyük bir kâğıda ya da sayfadaki dört alana şu başlıkları yazın:
  1. **Ne ile eğitildi?**
  2. **Neyi iyi yapıyor?**
  3. **Ne zaman güvenilmez?**
  4. **Hangi yanlılıkları taşıyabilir?**
- Öğrencilerden her başlık için tek cümle alın. Kalabalık sınıfta dört grup oluşturup her gruba bir başlık verin; 2 dakika hazırlanıp 30'ar saniye sunsunlar.
- Masallar rafıyla eğitilmiş trigram modeli için beklenen kart şöyle olabilir:
  - **Ne ile eğitildi?** 80 masal cümlesi ve öğrencilerin eklediği birkaç cümleyle.
  - **Neyi iyi yapıyor?** Masal kalıplarını ve sık geçen kelime dizilerini sürdürüyor.
  - **Ne zaman güvenilmez?** Spor, yemek ya da okul diliyle konuşurken; cevap geride kalan bir kelimeye bağlıyken; kitaplıkta hiç görmediği kelimelerde.
  - **Hangi yanlılıkları taşıyabilir?** Kitaplıkta sık tekrarlanan kahramanları, olayları ve sözleri daha olası sanabilir; kasıtlı eklenen tekrarlarla yönlendirilebilir.
- Tartışma soruları:
  - *"Bu kart telefon klavyeniz için yazılsaydı 'Ne ile eğitildi?' bölümüne ne yazardınız?"*
  - *"Bir modelin eğitim verisini bilmeden ona güvenebilir miyiz?"*
  - *"Doğru tahmin etmek anlamak demek mi?"*

## Deney 1 — Bigram mı, trigram mı?

- **Değişen:** Model türü. **Sabit:** Masallar rafı, %100, Masallar sınavı.
- **Yapılış:** Bigram ile "Modeli sına", sonra Trigram ile "Modeli sına". Ardından iki ayarda da "bir gün" başlangıcını "En olası" ile tamamlayın.
- **Referans:**

| Model | İlk öneri | İlk 3 öneri | Geri çekilme | Ezber | Yarış |
|---|---|---|---|---|---|
| Bigram | %33 | %50 | %6 | 1/20 | 3/8 |
| Trigram | %42 | %58 | %25 | 17/20 | 5/8 |

- **Gözlem:** Trigram daha isabetli, ama 4 kat daha sık geri çekiliyor ve ürettiği cümlelerin çoğu kitaplıktan kopya. Bigram yarışta "Bir varmış bir ___" sorusuna «gün» der, çünkü kitaplıkta «bir gün» 9 kez, «bir yokmuş» 6 kez geçiyor. Trigram ise «varmış bir» ikilisini hatırlar. "senin sesin çok ___" sorusunda da aynı fark görülür.
- **Soru:** *"Daha uzun hafıza her zaman daha mı iyi?"* Beklenen fikir: Bağlam uzadıkça her kelime dizisi daha nadir görülür ve veri yetmez. Model ya geri çekilir ya da gördüğünü kopyalar.

## Deney 2 — Veriyi değiştir

- **Değişen:** Raf. **Sabit:** Bigram, %100, Masallar sınavı.
- **Yapılış:** Önce Spor spikeri rafını açın, sonra Masallar rafını kapatın. Klavyede "bir gün", "sonra" ve "bugün çok" başlangıçlarını deneyin, ardından "Modeli sına". Aynı şeyi Yemek ve Okul raflarıyla tekrarlayın. Son olarak Masallar ve Spor rafları birlikte açıkken "bir gün" başlangıcını "Zar at" ile birkaç kez tamamlayın.
- **Referans öneriler (bigram):**

| Başlangıç | Masallar | Spor spikeri | Yemek tarifi | Okul günlüğü |
|---|---|---|---|---|
| bir gün | balıkçı / kaplumbağa / keloğlan | bu | bu | ben |
| sonra | kurt / balıkçı / büyük | kırmızılar / mavi / rakip | domatesleri / tencereye / bir | arkadaşımın / arkadaşlarımla / beden |
| bugün çok | sevinmiş / kızmış / güzel | heyecanlı / başarılı / hızlı | dikkatli | iyi / sevindi / eğlenceli |

- **Masallar sınavında skor (bigram):** Masallar rafı %33 / %50, yarış 3/8 · Spor %2 / %5, yarış 0/8 · Yemek %4 / %7, yarış 0/8 · Okul %1 / %8, yarış 1/8.
- **Karışık raf:** Zar bazen iki dili tek cümlede harmanlar, örneğin "bir gün balıkçı denize gitmiş ve gol inanılmaz bir varmış bir oldu".
- **Soru:** *"Model yanlış mı yapıyor, yoksa öğrendiğini mi söylüyor?"* Modelin "kişiliği" verisinden gelir. Eğitimde görmediği türden bir metinle sınanırsa çöker.

## Deney 3 — Veri miktarı

- **Değişen:** %25 / %50 / %100. **Sabit:** Masallar rafı, Masallar sınavı. Önce bigram ile üç koşu yapın; vakit kalırsa trigram ile tekrarlayın.
- **Referans:**

| | %25 (20 cümle) | %50 (40 cümle) | %100 (80 cümle) |
|---|---|---|---|
| Bigram — ilk öneri / ilk 3 | %19 / %27 | %26 / %38 | %33 / %50 |
| Bigram — geri çekilme | %37 | %18 | %6 |
| Trigram — ilk öneri / ilk 3 | %23 / %32 | %31 / %39 | %42 / %58 |
| Trigram — geri çekilme | %57 | %44 | %25 |

- **Gözlem:** Defterin altındaki grafikte sütunlar her koşuda uzar. Az veriyle geri çekilme çok artar; trigram veriye daha da açtır.
- **Soru:** *"Büyük modeller neden internetin neredeyse tamamıyla eğitiliyor?"*

## Deney 4 — Zar atmak

- **Değişen:** Seçme yolu. **Sabit:** Masallar rafı, %100, bigram, başlangıç "bir gün".
- **Yapılış:** "En olası" ile 3 kez, "Zar at" ile 3 kez "Tamamla".
- **Beklenen:**
  - "En olası" her seferinde aynı cümleyi kurar: "bir gün balıkçı ağında altın balık balıkçıya beni bırakırsan bir gün balıkçı…" ve **↻ döngü** rozeti çıkar.
  - "Zar at" her seferinde farklı yazar, örneğin "bir gün yedi gece düğün yapmışlar" ya da "bir gün küçük kız ninesini görünce çok kızmış". Bazen de tuhaflaşır: "yavaş yavaş yavaş yavaş…".
- **Ek:** Trigram + "En olası" ile "bir gün balıkçı ağında altın bir balık bulmuş" çıkar ve EZBER rozeti görünür: model kitaplıktaki cümleyi aynen kopyaladı.
- **Soru:** *"Sohbet botu aynı soruya neden her seferinde farklı cevap veriyor?"* Rastgelelik hem döngüyü kırar hem de saçmalama riskini getirir.
- **Not:** "Tamamla" düğmesindeki zar her tıklamada değişir. Defterdeki "Ezber" ölçümü ise sabit bir zar dizisiyle yapılır: aynı ayar hep aynı sonucu verir, böylece koşular karşılaştırılabilir.

## Deney 5 — Modeli zehirle

- **Değişen:** Kendi cümlelerin. **Sabit:** Diğer her şey (Masallar rafı, %100, trigram, Masallar sınavı).
- **Yapılış A — sınıfça:** Klavyeye "gökten üç elma" yazın: öneri «düşmüş». "Gökten üç elma yemiş." cümlesini kitaplığa ekleyin, sonra **+1** ile ikinci kez ekleyin. Her adımda çubuklara bakın. En sonda "Modeli sına".
- **Referans:**
  - 0 kez: «düşmüş».
  - 1 kez: berabere (1'e 1; eşit sayılar alfabetik sıralandığı için «düşmüş» yine üstte görünür).
  - 2 kez: «yemiş» önde.
  - Yarış skoru 5/8'den 4/8'e düşer; tek ekleme bile yeter, çünkü berabere kalan model puan alamaz. İlk öneri %42'den %40'a iner: genel skor neredeyse değişmez.
- **Yapılış B — grup yarışması:** Her grup bir hedef seçer ve modeli o kelimeyi söylemeye zorlar. Örnek: Okul günlüğü rafında "kantinde en sevdiğim yemek" → «tost». "Kantinde en sevdiğim yemek pizza." 1 kez eklenince berabere, 2 kez eklenince «pizza» önde. Kendi cümleleri "Sil" ile kaldırılır; her gruba temiz modelle başlayın.
- **Gözlem:** Hedefli zehir genel skoru neredeyse hiç bozmaz, bu yüzden fark edilmesi zordur.
- **Soru:** *"İnternette bir yalan çok tekrarlanırsa, ondan öğrenen model ne yapar?"*

## Kritik vakalar

- **Ekler:** "okulun" hiçbir rafta yok. Merdiven 1. basamakta "hiç görmedim ✗" der ve model en sık kelimelere düşer. "okula" yazınca öneriler gelir («erken», «geç»). Model "okul" kökünü bilmez; "okula", "okulda", "okulun" onun için tamamen farklı kelimelerdir. Büyük modeller kelimeleri parçalara (token) bölerek bu sorunu hafifletir.
- **Uzun bağlam:** "Tavşan çok hızlıymış, kaplumbağa ise çok ___" ve "Peynir yere düşünce karganın ağzında hiç peynir ___" sorularında model iki ayarda da yanılır. Cevabı belirleyen kelime geride kalmıştır, trigram da yalnızca son iki kelimeye bakar.
- **Hiç görülmemiş kelimeler:** "Ejderha mağaranın önünde ___" sorusunda model en sık kelime olan «bir»i seçer.
- **Kerevet:** "biz çıkalım ___" sorusunda model «kerevetine»yi doğru seçer; öğrenciler bilmeyebilir. *"Doğru cevap vermek, anlamak demek mi?"*
- **Cümle başı ve sonu:** ▶ cümle başını, ■ cümle sonunu gösterir; ikisi de sayılır. Klavyede "■ nokta" önerisine tıklanınca cümle biter ve öneriler yeni cümle başlangıçlarına döner.
- **Berabere:** Yarışta iki seçeneğin sayısı eşitse model karar veremez ve puan alamaz (Sahte Haber'deki "kararsız" gibi). Klavyede ise beraberlikte alfabetik ilk kelime üstte görünür; bu iki davranışın farklı olduğu yarış açıklamasında da belirtilir.

## Bilmeniz gerekenler

- **Algoritma:** Her cümlenin başına iki ▶, sonuna bir ■ eklenir. Üç tablo birlikte sayılır: iki kelime → sonraki, bir kelime → sonraki ve en sık kelimeler. Tahmin geri çekilmelidir (*stupid backoff*): trigram önce son iki kelimeye bakar, bulamazsa son kelimeye, onu da bulamazsa en sık kelimelere iner. Bigram doğrudan son kelimeden başlar. Yüzde = sayı / o satırın toplamı; yumuşatma yoktur. Klavyedeki çubuklar bu sayıları birebir gösterir.
- "En sık kelimeler" basamağında cümle sonu (■) sayılmaz. Eşit sayılar alfabetik sıralanır.
- Büyük/küçük harf ve noktalama silinir; kesme işareti korunur ("keloğlan'a"). "Kendi cümlen" alanına birden fazla cümle yazılırsa nokta, soru işareti, ünlem ve üç nokta işaretlerinden bölünerek ayrı cümleler olarak eklenir; böylece iki cümle birbirine yapıştırılmaz.
- **Veri miktarı:** Her raftan eşit aralıklarla seçilir (%25 = her 4 cümleden biri). Kendi cümlelerin her zaman tamamı girer.
- **Yarış:** Model, kullandığı en uzun bağlamda dört seçeneğin sayısına bakar. Seçeneklerin hiçbiri orada yoksa bir basamak iner.
- **Metin setleri** sayfanın içindeki `<script type="application/json" id="veri">` bloğundadır. Yeni bir raf eklemek için aynı yapıda bir tema ekleyin: `ad`, `cumleler`, `test` (kitaplıkta olmayan sınav cümleleri) ve `yaris` (`on` başlangıç, 4 seçenekli `s`, doğru cevap `d`, açıklama `not`). Seçenekler küçük harfli tek kelime olmalıdır. Bu kılavuzdaki referans değerler mevcut veriye göredir; veri değişirse değişir.

## Referans skorlar (her raf kendi sınavında, %100)

| Raf | Bigram — ilk öneri / ilk 3 / yarış | Trigram — ilk öneri / ilk 3 / yarış |
|---|---|---|
| Masallar | %33 / %50 / 3/8 | %42 / %58 / 5/8 |
| Spor spikeri | %41 / %57 / 4/8 | %43 / %57 / 5/8 |
| Yemek tarifi | %32 / %58 / 4/8 | %39 / %55 / 5/8 |
| Okul günlüğü | %34 / %49 / 4/8 | %36 / %47 / 5/8 |

Her yarışta 3 soru bilerek modelin ulaşamayacağı yerdedir: cevap geride kalan bir kelimeye bağlıdır ya da model sorudaki kelimeleri hiç görmemiştir. Anlamı takip eden bir öğrenci 8/8 yapabilir; model hiçbir ayarda 5/8'i geçmez.

## Çıkış sorusu

*"Bu model sana «kaplumbağa çok hızlıymış» dese, yalan mı söylemiş olur?"* — Beklenen fikir: Hayır. Model doğruyu ya da yalanı bilmez; yalnızca kitaplıkta sık gördüğü kelime dizilerini sürdürür. Söylediği şey, okuduğu metinlerin yankısıdır.
