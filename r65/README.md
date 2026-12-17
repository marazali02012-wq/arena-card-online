# Arena Kart R65: savaş ekranında gereksiz yazımları azaltma

R64 (2d465861) korunur. Yalnız savaş arayüzü değişti. Oyun motoru, bot, kart görselleri, efektler, renkler ve FPS sınırı aynıdır. El kartının alan dolu kontrolü, tekrar tekrar kart önizleme çağırmak yerine aynı oyun durumunun sıradaki boş yuva bilgisini kullanır.

```sh
python3 r65/build.py Arena_Kart_R64_TEST.html Arena_Kart_R65_TEST.html
CHROMIUM_PATH=/path/to/chromium R65_GATE=1 node r65/dom.cjs Arena_Kart_R65_TEST.html proof
CHROMIUM_PATH=/path/to/chromium node r65/slots.cjs Arena_Kart_R65_TEST.html
```

Beş değişmeyen güncellemede iki genişlikte 80 DOM yazımı → 0, tarayıcı ekran görüntüsünde yalnız R64/R65 etiketi farklı. Yerel Chromium beş turluk ölçüm: 320px 47,68→49,21 FPS, 390px 46,89→49,39 FPS. 50 ms'yi aşan kareler 15→15 ve 17→17. Tek eşli koşu: gerçek Android FPS veya takılmanın bittiği anlamına gelmez.

HTML SHA-256: d8878eb338d2024588f67dc1fb6b77850daff9482d69735a79a41c6a2b8f9f6a  
ZIP SHA-256: 9937691b76530d4d15d0b64499d8b4b31f17cc3b0ec99c2d0d0fe1352441efd9
