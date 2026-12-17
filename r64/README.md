# Arena Kart R64 test adayı

Taban: Astra R63 `145f7287f8be6dcfb7a9d0bf9b755b1e087959aa`. Orijinal paket ve dallar ayrı kalır. SHA-korumalı tek dosya derlemesi:
```sh
python3 r64/build.py Arena_Kart_R63_Astra_TEST.html Arena_Kart_R64_TEST.html
```

- 24. turda yalnız saha canıyla karar veren kesme kaldırıldı. Elde/destede kart varken devam edilir. Doğal tükenme ve çıkış kuralları değişmedi. Kasıtlı paslaşma kendi başına maç sonu değildir.
- İlk ekran, uygulama adı ve yükleme perdesi Arena Kart. Çevrimdışı ana menü hazır olmadan açılış perdesi kalkmaz; eski Forge giriş katmanı çalışmaz.
- Yerini yeni görsellere bırakmış dört sandık görseli, eski açılış WebP’si ve dört eski zamanlayıcı bağlantısı kaldırıldı. Çalışan kart, ekipman, FX ve menü yolları korunur.
- HTML: `08b7de9e6172e6aaf663d8febff2c28b2c3b8d57e881a354e90224f36079fe49`. ZIP: `7b69ba72f010a685d0672c82a416c9da4756f1b776a5e46c50151049aad02ca1`, 29.819.845 bayt.

Kontroller: 24. tur RED ve 25. tur GREEN; 320×568 ve 390×844’te yerel Chromium dokunmatik girişle 25. turda kart oynandı. Kaynak senaryosunda normal zafer/yenilgi hâlâ işliyor. 100 kontrollü motor koşusunda 92 doğal tükenme ve sınırlı örnek süresince 8 açık maç gözlendi. Açılış, koleksiyon, deste ve ekipman navigasyonu yerel tarayıcıda geçti. Sandık görsel karşılaştırması 10/10 eşit. Fiziksel Realme C55 ve FPS kazancı onayı yoktur.
