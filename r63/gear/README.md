# Arena Kart R63 ekipmanı

`python3 build_strikes.py Arena_Kart_R63_TEST.html index.html` komutunu r63 dizininde çalıştırın. Kaynak SHA-256 denetlenir. Çıktı saha ve efekt yamalarını da içerir.

Ana menüde **Ekipman** bölümünde üstteki sekiz eşyadan birini seçip çıkarın. Katalogdan bir eşya seçin, ekleyin ve kaydedin. Birliğin yuva kenarı uyum rengini gösterir. Savaşta karma el solda iki ekipman, sağda iki birlik gösterir. Ekipman düğmesiyle eşya sayfalarına, ardından dört birlik kartına geçin. Karma El düğmesi veya sonraki tur ilk görünümü açar. Bu düzen mevcut eli gösterir, kart çekme kurallarını değiştirmez. Eşyayı sahadaki kendi kartınıza sürükleyin veya önce eşyaya sonra karta dokunun. Dolu kartı seçerek eşyasını inceleyin.

## Referans ve uyarlama

- [GameSkinny, başlangıç rehberi](https://www.gameskinny.com/tips/card-monsters-3-minute-duels-beginners-guide/) aynı renk, daha pahalı gümüş istisnası ve konuma bağlı ek saldırıları açıklar.
- [GameSkinny, deste rehberi](https://www.gameskinny.com/tips/card-monsters-3-minute-duels-deck-building-guide/) ve [Player.One](https://player.one/card-monsters-best-deck-building-strategy-tips-tricks-cheats-best-cards-117831) sekiz birlik ve sekiz eşya düzenini, saldırı takviyesi ve zırhı anlatır.
- [Lunar Nebula](https://lunarnebula.com/card-monsters-3-minute-duels-light-review-and-5-tips-gaming-tips-and-tricks-33/) beş renk, renksiz eşyalar ve büyünün zırhı geçmesini açıklar.
- Paylaşılan 5154 kaydında 12–16 saniyeler ve 5165 kaydında 38–42 saniyeler altıgen yuvaları, renkli eşya kartlarını ve yandaki zırh değerini gösterir. Oyun içindeki çizimler özgündür.

## Arena Kart kararları

Mevcut 12 birlik korunur. Tüm yerel desteler için tek bir sekizli ekipman seçimi kaydedilir. Test sürümünde 59 eşyanın tamamı açıktır. Eşya çekme sırası yerine sekiz eşya baştan iki sayfada erişilebilir. Bot aynı seçimin bağımsız kopyasını alır. Enerji ikisi için de birliklerle ortaktır.

Tank mavi, çevik sarı, menzilli yeşil, büyü ve destek mor, diğerleri kızıldır. Her renkte 10 eşya ve 9 gümüş eşya vardır. Gümüş bir enerji daha pahalıdır. Değerler ve sınıf eşlemeleri bu prototipe özgüdür. Bir kartın tek yuvası vardır. Eşya maçta bir kez kullanılır, taşıyıcıyla hareket eder ve düştüğünde geri dönmez. Zırh fiziksel hasarı bire bir emer. Büyü doğrudan cana gider. Ek saldırı ana vuruştan sonra mevcut sahaya göre hedef seçer. Puanlamada kalan can kullanılır. Denge henüz doğrulanmadı.

## Kontroller

`node tests/catalog.cjs`, ardından `node tests/equipment.cjs index.html`, `node tests/motor.cjs index.html`, `node tests/field.cjs index.html` ve `node tests/strikes.cjs index.html` çalıştırılır. Tarayıcı denemesi Playwright ile Chromium gerektirir. Boş bir çıktı dizininde `node /yol/r63/tests/gear-browser.cjs /yol/index.html` çalıştırılır.

## Feda

[GameSkinny maç rehberi](https://www.gameskinny.com/tips/card-monsters-3-minute-duels-match-strategy-guide/) ve başlangıç rehberindeki feda işlemi oyuncuya açıktır. Arena Kart botu yalnızca sahası boşken ve elindeki hiçbir birliğe enerjisi yetmezken feda seçeneğini değerlendirir. Hemen birlik oynatacak en düşük maliyetli ekipmanı feda eder. Birlik elinde veya açık ekipman sayfasında **Feda** düğmesine dokunun. Kartı seçip onaylayınca kart yalnızca bu maçtan çıkar. İki tür için ortak sınır turda bir karttır. İade kart maliyetiyle ve 10 enerji tavanına kalan alanla sınırlıdır. Enerji doluyken düğme kapanır.

## Konum uyarısı

5165 kaydındaki konum işaretinden uyarlanan kırmızı çarpı, o yuvadan yapılamayan saldırıyı gösterir. Soldaki ek saldırı etiketi ve alt sıradaki ana saldırı birbirinden bağımsız değerlendirilir. Yuva kaydığında gösterge motorun hedef sırasına göre güncellenir.
