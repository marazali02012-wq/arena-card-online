# Arena Kart • Temmuz 2017 referans incelemesi

## Kanıtlar

1. [Card Monsters: 3 Minute Duels - Match Strategy Guide](https://www.gameskinny.com/tips/card-monsters-3-minute-duels-match-strategy-guide/) (2017-07-29)
2. [Card Monsters: 3 Minute Duels - Beginner's Guide](https://www.gameskinny.com/tips/card-monsters-3-minute-duels-beginners-guide/) (2017-07-28)
3. [Card Monsters: 3 Minute Duels - Deck Building Guide](https://www.gameskinny.com/tips/card-monsters-3-minute-duels-deck-building-guide/) (2017-07-28)
4. [Card Monsters: 3 Minute Duels - Light Review and 5 Tips - Gaming Tips and Tricks 33 - Lunar Nebula Website](https://lunarnebula.com/card-monsters-3-minute-duels-light-review-and-5-tips-gaming-tips-and-tricks-33) (2017-08-25)
5. [Best Card Monsters Decks: Beginner Deck-Building And Strategy Guide](https://player.one/card-monsters-best-deck-building-strategy-tips-tricks-cheats-best-cards-117831) (2017-07-20)
6. [Card Monsters: 3 Minute Duels Is Actually A Lot More Fun Than It Looks](https://player.one/card-monsters-review-ios-android-card-battler-game-117834) (2017-07-20)

[Player.One eğitim ekranı](https://d.player.one/en/full/167617/when-starting-card-monsters-round-remember-that-center-spot-reserved-melee-magic-attackers-if.png?w=736&f=c8dacc1c68a879059184a1b97cea7eb7) görsel olarak incelendi. Altta 2 solda, 1 ileride ortada, 3 sağda. Eğitim balonu yay simgeli kartın 1'de saldıramadığını açıkça gösteriyor. [TapGameplay](https://www.youtube.com/watch?v=zaEL1bI6vb8) ve [ikinci oynanış kaydı](https://www.youtube.com/watch?v=ehlP9H070zc) 2017 aramasında bulundu. YouTube sayfaları kare veya oynatılabilir dosya sağlamadı. Yayın tarihleri, hareket süreleri ve efektler bu kayıtlardan doğrulanamadı.

## Karar sınırları

- 1 ve 3 numaralı kaynaklarda kaos önle sınırlı, 6'da her yuvada çalışıyor. Rastgele hedef ortak nokta. Tek başına bu çelişki değişiklik gerekçesi olamaz.
- 4 ve 6 tur başına üç kristal, 1 ve 5 devir bildiriyor. İlk ve ikinci oyuncunun ayrı açılış miktarları, tavan, çekiş sırası, tükenme ve eşzamanlı ölüm önceliği doğrulanmadı.
- 3 yakın, 4 menzilli ve 1 büyücü dağılımı yazar tavsiyesi. İki renk, dayanıklı ön hat ve öldürme eşiğini değiştiren ekipman stratejik öneriler. Zorunlu deste kısıtı veya kart istatistiği gerekçesi sayılmamalı.

## R62 karşılaştırması

Kaynak Arena_Kart_R62_TEST.html, etkin AK38Turn ve arayüz adaptörü, satırlar 57429–57542. Sınıflar kaynak incelemesine dayanır. Eksik bir özellik otomatik ekleme önerisi oluşturmaz.

| Mekanik | Durum | Gözlem ve karar |
|---|---|---|
| Sıralı üç yuva | Mevcut | İlk boş yuva zorunlu. Yerleşim izni ve saldırabilme ayrı. [3,5] |
| Yakın | Mevcut | Yalnız önden öne. [1] |
| Menzil | Mevcut | Arkadan uzak çapraz, sonra aynı sütun ve ön. Yalnız ilk tercih doğrulandı. [1,5] |
| Büyü | Mevcut | Her yerden karşıya. Ön eşitliğinde sol seçimi yerel. [2,5] |
| Kaos | Eksik | Rastgele hedef için tekrarlanabilir rastgelelik ve kart kimliği tasarımı gerekir. [1,3,6] |
| Ölüm, kayma, zincir | Mevcut | Her ölümden sonra dizi sıkışır. Canı biten saldırmaz. Saldırılar sırayla çözülür. [1] |
| Zorunlu karşı vuruş | Gereksiz | Doğrudan karşı hasar yok. [3] |
| Enerji ve sıra | Mevcut | Başlangıç 4, devir +2, tavan 10. BOT ilk hamleden önce +2 alır, ilk oyuncu boş sahaya saldırır. Referans +3 farklı. Bu fark denge ölçümü olmadan değişiklik gerekçesi olamaz. |
| Çekiş ve tükenme | Mevcut | Dört başlangıç kartı, boş yer varsa turda bir. El, saha ve deste boşsa kayıp. 24. tur saha canı eşitliği beraberlik. Yerel kural. |
| Feda | Eksik | [2] turda bir elden kalıcı silme ve bedel iadesi. Mevcut tükenme şartıyla son kartı silme riski var. |
| Sekiz yaratık ve sekiz eşya, renk uyumu | Eksik | [2,3,6] gümüş istisnası dahil ayrı eşya akışı gerekir. Yerel el ve deste yapısı değişir. |
| Zırh, ek saldırı, özel yetenek | Eksik | Etkin motorda düz hasar var. Efekt tek başına mekanik kanıtı sağlamaz. [2,3] ek saldırı için yuva şartı geçerli. Her özel yeteneğin ayrıntısı doğrulanamadı. |
| BOT seçimi | Hatalı | reply negatif puanda da ilk seçeneği oynuyor. Saldıramayan kart geçişi engelleyebilir. Rakibin eli ve çekiş sırası puana girmiyor. |
| Kazanma ve kaybetme | Mevcut | Adaptör ally, enemy ve draw sonuçlarını eşliyor. Ekran ve zamanlama için tarayıcı testi ayrıca gerekli. |
