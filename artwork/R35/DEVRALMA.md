# 328 Arena Kart – R35 görsel teslimi
Oyun tabanı: development/r30, R32 (1d3f8a3). Görsel dalı: art/portraits.
R33: 7, R34: 6, R35: 6 yeni portre. R32 tabanında 40 güncel portre; toplam 59/59 görsel hazır. 19 yeni portre henüz oyuna eklenmedi.
- PORTRE_ENVANTERI.json tüm 59 kimliği ve yeni 19 dosyanın konumunu, SHA-256 değerini listeler.
- Her portre 512×768 WebP, çerçevesiz ve yazısız. Eski kaynağa göre kimlikler korunmuştur.
- Dot/Duet: En güncel oyun dalını esas al. R33–R35 içindeki 19 WebP'yi tek geçici klasöre kopyala. Uygun kaynakta `python araclar/ak_portre_ekle.py index.html YENI_PORTRELER_KLASORU cikti.html` ile değiştir. Eski portre kopyalarını kaldır; ayrı animasyon/sprite işlevlerini ve diğer çalışmaları koru.
- AF215_GROUP_ART erken dönüşünü (İskelet Savaşçı, Kılıçlı Asker, Orman Okçusu) kontrol et; grup mekaniğine dokunmadan yeni portre yolunu doğrula. AF284_PORTRAITS içindeki Zehirci'nin eski seviye-5 geçersiz kılmasını da kontrol et.
- Entegrasyon sonrası gerçek maç, 3 ekran boyutu, kart kimlikleri ve ZIP boyutu regresyonlarını ayrıca çalıştır.
- Bu dalda oyun koduna dokunulmadı. Görsel denetim, dosya biçimi/boyut ve özet doğrulaması oyun testi değildir.
