# 328 Arena Kart — R29

Bağımsız kart oyunu; Arena Forge Pro ve Dot projelerinden ayrıdır.

R29: 25/59 portre; 34 eksik. 512×768 WebP.

## Çalıştır
```sh
python3 rebuild.py
```
Ardından `game/index.html` dosyasını aç. Büyük HTML, aktarım sınırı nedeniyle kayıpsız parçalara ayrılmıştır; SHA256 doğrulanmadan oyun yazılmaz. Tüm oyun dosyaları `game/` altında oluşturulur.

## Test
```sh
cd game
bash qa/run-regression.sh
```
8.988 kontrollü test; gerçek maç ve fiziksel cihaz testi değildir.

## Geliştirme
`main`: R29 tabanı; `development/r30`: aktif geliştirme.
Yeni portre eski kaynak yerine yazılmalı, gereksiz kopya tutulmamalıdır.
