# Arena Kart — R34 görsel teslimi
Yalnız 6 adet 512×768 WebP (kalite 76); oyun kodu değiştirilmedi. R32 tabanında 40/59 entegre; R33 (7) ve R34 (6) ayrı çizim teslimi ile 53/59 görsel hazır, 6 çizim eksik. Dosya adı = minyon kimliği. SHA256 manifest.json.

## Dot / Duet
- Önce güncel oyun kaynaklarını ve önceki teslimleri kontrol et. Eski AFP94 portre kayıtlarına yeni WebP'leri yaz; ayrı gereksiz kopya tutma.
- `python araclar/ak_portre_ekle.py index.html YENI_PORTRELER_KLASORU cikti.html`.
- Orman Okçusu grup kartı AF215_GROUP_ART erken dönüşüyle eski resmi kullanabilir; R33'te İskelet Savaşçı ve Kılıçlı Asker için de aynı kontrol gerekir. Grup savaşçılarının işlevini koru; portre kaynağını doğrula.
- Nadirlik ve sınıf değerlerine, deste, savaş motoru ve mağazaya dokunma. Bu teslim oyun içi test değildir; entegrasyondan sonra regresyon, üç ekran ve canlı maç denetimi yap.
