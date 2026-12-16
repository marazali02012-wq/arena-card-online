# R36 — karaktere özel çerçeveler
Yalnız bağımsız 328 Arena Kart, `art/portraits`, başlangıç 7e82b05. Bu klasör görsel teslimidir. Oyun kodu, portreler ve önceki R33–R35 dosyaları değiştirilmedi.

## Görsel protokol
- R32 source/index.part07 içindeki gerçek nadirlik görselleri incelendi: Sıradan gümüş, Nadir mavi, Epik mor, Efsanevi altın, Mitik kırmızı-mor. `gorsel_yuvalari.json` gerçek 59 kimlik ve nadirliği belirler.
- Tasarım araştırması: Arcana Weaves ve Valgrind mobil kart UI/UX örnekleri (ArtStation); yalnız okunabilirlik ve bilgi sırası incelendi. Kopya asset yok.
- Şeffaf 512×768 WebP (portrait ile aynı oran). Çerçeve sadece görsel katman. Önerilen stat yerleri: enerji sağ üstte; sınıf sol altta; saldırı ve can ayrı alt stat satırında, soldan sağa. Mevcut oyun bağlamaları Duet tarafından korunup gerçek ekranlarda doğrulanmalı. Stat değerleri ve metin hiçbir frame içine gömülmedi.
- 320×568 / 360×800 / 390×844 için kaynak kart genişlik kuralından türeyen 73/77/77 px altında statik görsel kıyas. Bu gerçek maç veya tarayıcı regresyonu değildir.
- Gölge Suikastçı ilk adayı dar koyu kenar nedeniyle reddedildi; parlak mor, daha güçlü gümüş kenarlı ve küçük üst hançer amblemli ikinci çizim seçildi. Gerçek 512×768 portre (R32 source af263GolgeArt) ile önce/sonra görseli gözle denetlendi. Yüz, iki bıçak, gövde ve ayaklar açık kaldı. Duet için kompozisyon önerisi: portreyi 420×630 boyutta x=46,y=90 konumuna sığdır (512×768 koordinat); karaktere göre gerçek entegrasyonda ayarla.
- Kaynak görsellerden yalnız yeni çerçeve ve denetim levhası kaydedildi; eski ve reddedilmiş alternatifler eklenmedi.
- Entegrasyon, gerçek mobil UI, savaş, yardımcı birlik ve efekt doğrulaması henüz açık.
