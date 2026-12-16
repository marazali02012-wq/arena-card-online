# Arena Kart — R33 görsel teslimi (yalnız portre)
Bağımsız arena-card-online oyunu, R32 (1d3f8a3) kaynak kimlikleri esas alınmıştır.
7 benzersiz 512×768 WebP (kalite 76). Dosya adı = minyon kimliği. Çerçevesiz/yazısız, görsel denetim yapıldı. Oyuna entegre edilmedi. Şu anda oyunda 40/59, teslim ile hazır 47/59; 12 çizim kaldı.

## Dot / Duet
- Geliştirme dalında kendi güncel kaynak durumunu doğrula. Yeni görselleri ayrı klasörde tutarak eski AFP94 değerlerinin yerine yaz; mevcut çalışan kaynakları ve istatistikleri bozma.
- `python araclar/ak_portre_ekle.py index.html YENI_PORTRELER_KLASORU cikti.html` (önce gerçek kaynak ve kimlikleri doğrula).
- İskelet Savaşçı ve Kılıçlı Asker için AF215_GROUP_ART erken dönüş yapabilir; grup kartının eski resme dönmediğini canlı test et, yardımcı birim işlevleri korunmalı. AF284_PORTRAITS eski seviye kopyalarını da kontrol et.
- Görsel veri ve boyutlar için manifest.json SHA256 kullan. Gerçek ekran/maç testini entegrasyondan sonra yap; bu teslim yalnız çizimdir.
- Arena Forge Pro / Dot projelerine hiçbir değişiklik yapılmadı.
