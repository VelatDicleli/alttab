# Sahte Haber Avcısı — Eğitmen Kılavuzu

**Yaş:** 12–15 · **Konu:** Metin sınıflandırma (Naive Bayes) — kelime sayımı, önceki olasılık, deney düzeni

Çocuklar gazetenin yapay zekâ editörünü eğitir: hangi başlıkları gösterirlerse öyle öğrenir. Editörün yargısı tek şeye dayanır: **dilin tık avcısına benzeyip benzemediği.** Model gerçeği bilmez ve hiçbir yerde "bu haber yalan" demez — bu ayrım oyunun ana fikridir.

> Dersin fikri: Model kelimeyi sayar, anlamı bilmez. Kararı, gördüğü örneklerin dengesi kadar iyidir.

## Çalıştırma

`index.html` dosyasına çift tıklayın; tarayıcıda açılır. Kurulum, internet ya da başka dosya gerekmez. Sağ üstteki **− / +** düğmeleri sayfayı %70–%180 arasında büyütür — perdede bunu kullanın.

## Yapı: deney masası

Bu bir akış değil, **deney düzeni**: sınav seti sabittir (aynı 16 başlık), değişen tek şey öğrencinin kurduğu arşivdir. Her koşunun sonucu **Deney defteri** tablosuna işlenir — koşular böylece karşılaştırılabilir. 90 dakikalık deney planı aşağıdadır.

## İkinci etkinlik: Duygu Dedektifi (`duygu.html`)

Aynı deney masası düzeni, farklı veri: arşiv bu kez okul yorumları (olumlu / olumsuz). Üstteki sekmelerle Sahte Haber'e geçilir. Üç fark:

- **Hata dağılımı:** Koşu sonunda yalnızca skor değil, hatanın yönü de yazıyor — kaçırma mı (tık/olumsuz'u kaçırma) yoksa haksız suçlama mı (düz/olumlu'yu yanlış etiketleme). "Hangi hata daha kötü?" tartışması buradan açılır (örn. spam filtresi önemli maili yerse…).
- **Kendi satırını ekleme:** Her iki sayfada da öğrenci arşive kendi metnini yazıp sınıfını kendisi etiketler; satır otomatik arşive ve havuza girer. Kendi tuzak cümlesini arkadaşının modeline karşı yazmak iyi bir yarışmadır.
- **"Kendi yorumunu dene" kutusu:** Sınav bitince öğrenci serbest cümle yazar; model kelime kelime gösterir. Skora girmez — deney alanıdır.
- **Tuzaklar duygu tarafında:** Olumsuzlama ("fena değil"), ironi ("harika, yine geç kaldı"), karışık duygu ("güzeldi ama tatlı bitmişti"). Model "değil"i bağlamıyla anlamaz, ironi bilmez; eğitimde görmediği kelime skora katılmaz — dersin kalbi bu.
- Aynı 90 dakikalık düzen uygulanır; Deney 3 "dedektifi kandır" serbest cümle yarışı olur.

## 90 dakikalık plan (Sahte Haber)

| Süre | Adım | Eğitmen notu |
|---|---|---|
| 0–10 | **Kurulum:** Dengeli arşiv (8 düz + 8 tık) → eğit → kelime masasında en güçlü kelimeler. Deftere hipotez: "Kaç doğru çıkar?" | Kelime listesinde ortak kelimeleri gösterin ("uzmanlar", "açıkladı" iki sınıfta da var — bu yüzden iş zor). |
| 10–25 | **İlk koşu:** Yayın gecesi — her başlıkta önce öğrenci tahmin etsin, sonra karar açılsın. | Teraziyi izletin: hangi kelime iğneyi ne yöne itti? Gri kelime = model onu hiç görmedi; skora katılmaz. Skor sıfırsa sonuç artık gizlice olumlu değil, açıkça **kararsız** yazılır. |
| 25–45 | **Deney 1 — Denge:** "Tık ağırlıklı" (2+12) sonra "Düz ağırlıklı" (12+2) ile aynı sınavı koşun. | Değişen tek şey arşiv dengesi. "Erteleme" başlığında karar önceki orandan gelir; dengeli arşivde sonuç kararsızdır — kanıt orada. |
| 45–60 | **Deney 2 — Etiket karıştırma:** Aynı arşivle "Etiketleri karıştır"ı açıp eğitin. | Editörün kararları ters döner. Soru: *"Model gerçeği mi öğrendi, yoksa senin yazdığın etiketi mi?"* |
| 60–80 | **Deney 3 — Kendi arşivin:** Elle seçerek en yüksek skoru bulmaya çalışsınlar. | Az ama iyi seçilmiş mi, çok ama karışık mı? Savundurun. |
| 80–90 | **Kapanış:** Deftere tek cümle: "Bu editöre ne zaman güvenilmez?" | 7. başlığı hatırlatın: gerçek haber, tık dili — model dili ölçer, gerçeği değil. |

## Kritik vakalar

- **5. ve 6. başlık** aynı kelimelerin farklı dizilişi — aynı karar. *"Model sıraya bakmıyor; kelime torbası sayıyor."*
- **7. başlık (fosil):** Gerçek haber, tık avcısı dili — kuruluma göre model yanılabilir ya da kararsız kalabilir. Dersin merkez sorusu: *"Model doğruluğu mu ölçtü, dili mi?"*
- **10. başlık (kuantum):** Bilinmeyen kelimeler modele hiçbir şey söylemez.
- **11. başlık ("Erteleme"):** Tek bilinmeyen kelime skora katılmaz → karar önceki orandan gelir. Dengeli arşivde model kararsız kalır; dengesiz arşivde çoğunluk yönüne kayar.

## Bilmeniz gerekenler

- Algoritma gerçek bir multinomial Naive Bayes'tir: önceki olasılık + her kelimenin log-olasılık katkısı, Laplace yumuşatmalı. Terazideki iğne bu toplamı birebir gösterir.
- "Etiketleri karıştır" deneyi etiketleri eğitim sırasında ters çevirir — arayüzde kırmızı uyarı görünür. Bu, "çöp veri → çöp model" dersinin en kısa yoludur.
- Referans skorlar: dengeli arşivle **11/16 doğru + 3 kararsız**, etiket karışıkken **2/16 doğru + 3 kararsız**. Tam puan beklenmez — başlıklar bilerek ortak kelimeler paylaşır; kararsızlık hata değil, kanıt yokluğunun görünür hâlidir.

## Çıkış sorusu

*"Yarın gerçekten sahte ama dümdüz yazılmış bir haber gelse, bu editör onu yakalar mı? Neden?"* — Beklenen fikir: hayır; model yalnızca öğretilen kelime kalıplarına bakar, kaynağı ya da gerçeği bilmez.
