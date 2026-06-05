const FOODS = [
  // --- SÜT VE SÜT ÜRÜNLERİ ---
  { id: 'sut-sutas-200', name: 'Süt', brand: 'Sütaş', servingLabel: '1 bardak', servingAmount: 200, unit: 'ml', kcal: 122 },
  { id: 'sut-birsah-200', name: 'Süt', brand: 'Birşah', servingLabel: '1 bardak', servingAmount: 200, unit: 'ml', kcal: 118 },
  { id: 'sut-pinar-denge-200', name: 'Laktozsuz Süt', brand: 'Pınar Denge', servingLabel: '1 bardak', servingAmount: 200, unit: 'ml', kcal: 92 },
  { id: 'lor-yorsan-100', name: 'Lor Peyniri', brand: 'Yörsan', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 115 },
  { id: 'suzme-peynir-sutas-100', name: 'Süzme Peynir', brand: 'Sütaş', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 215 },
  { id: 'kasar-peyniri-pinar-100', name: 'Taze Kaşar Peyniri', brand: 'Pınar', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 330 },
  { id: 'yoqurt-sutas-200', name: 'Yoğurt', brand: 'Sütaş', servingLabel: '1 kase', servingAmount: 200, unit: 'g', kcal: 130 },
  { id: 'suzme-yoqurt-pinar-200', name: 'Süzme Yoğurt', brand: 'Pınar', servingLabel: '1 kase', servingAmount: 200, unit: 'g', kcal: 190 },

  // --- ET, BALIK VE PROTEİN KAYNAKLARI ---
  { id: 'yumurta-1', name: 'Yumurta', brand: 'Standart', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 78 },
  { id: 'tavuk-gogsu-100', name: 'Tavuk Göğsü', brand: 'Pişmiş', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 165 },
  { id: 'dana-kiyma-100', name: 'Dana Kıyma (%10 Yağlı)', brand: 'Kasap', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 200 },
  { id: 'dana-antrikot-100', name: 'Dana Antrikot (Izgara)', brand: 'Kasap', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 230 },
  { id: 'hindi-fume-pinar-100', name: 'Hindi Füme', brand: 'Pınar', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 110 },
  { id: 'ton-dardanel-100', name: 'Ton Balığı', brand: 'Dardanel', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 132 },
  { id: 'somon-100', name: 'Somon Balığı (Izgara)', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 206 },

  // --- KARBONHİDRATLAR VE TAHILLAR ---
  { id: 'yulaf-100', name: 'Yulaf Ezmesi', brand: 'Eti Lifalif', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 370 },
  { id: 'pirinc-100', name: 'Pirinç Pilavı', brand: 'Ev yapımı', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 130 },
  { id: 'bulgur-100', name: 'Bulgur Pilavı', brand: 'Ev yapımı', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 149 },
  { id: 'makarna-100', name: 'Makarna', brand: 'Pişmiş', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 158 },
  { id: 'ekmek-tb-1', name: 'Tam Buğday Ekmeği', brand: 'Halk Ekmek', servingLabel: '1 dilim', servingAmount: 30, unit: 'g', kcal: 72 },
  { id: 'patates-firin-100', name: 'Patates (Fırınlanmış)', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 93 },
  { id: 'tatli-patates-100', name: 'Tatlı Patates', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 86 },

  // --- SAĞLIKLI YAĞLAR VE KURUYEMİŞLER ---
  { id: 'fistik-ezmesi-zuber-15', name: 'Fıstık Ezmesi', brand: 'Züber', servingLabel: '1 yemek kaşığı', servingAmount: 15, unit: 'g', kcal: 89 },
  { id: 'zeytinyari-komili-15', name: 'Zeytinyağı', brand: 'Komili', servingLabel: '1 yemek kaşığı', servingAmount: 15, unit: 'ml', kcal: 135 },
  { id: 'badem-tadim-30', name: 'Çiğ Badem', brand: 'Tadım', servingLabel: '1 avuç (30g)', servingAmount: 30, unit: 'g', kcal: 179 },
  { id: 'ceviz-tadim-30', name: 'Ceviz İçi', brand: 'Tadım', servingLabel: '1 avuç (30g)', servingAmount: 30, unit: 'g', kcal: 196 },
  { id: 'avokado-1', name: 'Avokado', brand: 'Standart', servingLabel: 'Yarım adet', servingAmount: 75, unit: 'g', kcal: 120 },

  // --- MEYVELER VE SEBZELER ---
  { id: 'muz-1', name: 'Muz', brand: 'Standart', servingLabel: '1 orta boy', servingAmount: 1, unit: 'adet', kcal: 105 },
  { id: 'elma-1', name: 'Elma', brand: 'Standart', servingLabel: '1 orta boy', servingAmount: 1, unit: 'adet', kcal: 95 },
  { id: 'cilek-100', name: 'Çilek', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 32 },
  { id: 'brokoli-100', name: 'Brokoli', brand: 'Haşlanmış', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 35 },
  { id: 'ispanak-100', name: 'Ispanak Yemeği', brand: 'Ev yapımı', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 73 },
  { id: 'erik-100', name: 'Yeşil Erik', brand: 'Standart', servingLabel: '100 g (Yaklaşık 10 adet)', servingAmount: 100, unit: 'g', kcal: 46 },
  { id: 'armut-1', name: 'Armut', brand: 'Standart', servingLabel: '1 orta boy', servingAmount: 1, unit: 'adet', kcal: 100 },
  { id: 'karpuz-100', name: 'Karpuz', brand: 'Standart', servingLabel: '100 g (1 ince dilim)', servingAmount: 100, unit: 'g', kcal: 30 },
  { id: 'kavun-100', name: 'Kavun', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 34 },
  { id: 'portakal-1', name: 'Portakal', brand: 'Standart', servingLabel: '1 orta boy', servingAmount: 1, unit: 'adet', kcal: 62 },
  { id: 'mandalina-1', name: 'Mandalina', brand: 'Standart', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 35 },
  { id: 'uzum-100', name: 'Üzüm', brand: 'Standart', servingLabel: '100 g (1 küçük salkım)', servingAmount: 100, unit: 'g', kcal: 69 },
  { id: 'seftali-1', name: 'Şeftali', brand: 'Standart', servingLabel: '1 orta boy', servingAmount: 1, unit: 'adet', kcal: 60 },
  { id: 'kayisi-1', name: 'Kayısı', brand: 'Standart', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 24 },
  { id: 'kiraz-100', name: 'Kiraz', brand: 'Standart', servingLabel: '100 g (1 avuç)', servingAmount: 100, unit: 'g', kcal: 63 },
  { id: 'ananas-100', name: 'Ananas', brand: 'Standart', servingLabel: '100 g (1 halka dilim)', servingAmount: 100, unit: 'g', kcal: 50 },
  { id: 'kivi-1', name: 'Kivi', brand: 'Standart', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 42 },
  { id: 'yaban-mersini-100', name: 'Yaban Mersini', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 57 },
  { id: 'nar-100', name: 'Nar', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 83 },
  { id: 'salatalik-1', name: 'Salatalık', brand: 'Standart', servingLabel: '1 adet (orta boy)', servingAmount: 1, unit: 'adet', kcal: 15 },
  { id: 'domates-100', name: 'Domates', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 18 },
  { id: 'havuc-100', name: 'Havuç', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 41 },
  { id: 'marul-100', name: 'Marul / Kıvırcık', brand: 'Standart', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 15 },
  { id: 'avokado-tam-1', name: 'Avokado (Tam)', brand: 'Standart', servingLabel: '1 adet (büyük boy)', servingAmount: 150, unit: 'g', kcal: 240 },

  // --- ATRIŞTIRMALIKLAR VE SUPPLEMENTLER ---
  { id: 'protein-bar-1', name: 'Protein Bar', brand: 'Züber', servingLabel: '1 bar', servingAmount: 1, unit: 'adet', kcal: 210 },
  { id: 'whey-protein-hardline-30', name: 'Whey Protein Tozu', brand: 'Hardline', servingLabel: '1 ölçek', servingAmount: 30, unit: 'g', kcal: 116 },
  { id: 'creatine-hiq-5', name: 'Kreatin Monohidrat', brand: 'HIQ', servingLabel: '1 ölçek', servingAmount: 5, unit: 'g', kcal: 0 },
  { id: 'filtre-kahve-sade-200', name: 'Filtre Kahve (Sade)', brand: 'Standart', servingLabel: '1 kupa', servingAmount: 200, unit: 'ml', kcal: 2 },

  // --- FAST FOOD & POPÜLER ZİNCİRLER ---
  { id: 'bk-whopper-1', name: 'Whopper Hamburger', brand: 'Burger King', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 660 },
  { id: 'bk-whopper-jr-1', name: 'Whopper Jr.', brand: 'Burger King', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 340 },
  { id: 'bk-patates-orta', name: 'Patates Kızartması (Orta)', brand: 'Burger King', servingLabel: '1 porsiyon', servingAmount: 120, unit: 'g', kcal: 320 },
  { id: 'mc-big-mac-1', name: 'Big Mac Hamburger', brand: 'McDonald\'s', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 540 },
  { id: 'mc-mcchicken-1', name: 'McChicken Hamburger', brand: 'McDonald\'s', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 450 },
  { id: 'mc-nugget-6', name: 'Chicken McNuggets (6\'lı)', brand: 'McDonald\'s', servingLabel: '1 paket', servingAmount: 6, unit: 'adet', kcal: 270 },
  { id: 'mc-patates-orta', name: 'Patates Kızartması (Orta)', brand: 'McDonald\'s', servingLabel: '1 porsiyon', servingAmount: 115, unit: 'g', kcal: 330 },
  { id: 'kfc-zinger-1', name: 'Zinger Burger', brand: 'KFC', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 470 },
  { id: 'kfc-twister-1', name: 'Twister Dürüm', brand: 'KFC', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 510 },
  { id: 'kfc-kemiksiz-citir-4', name: 'Kemiksiz Çıtır Tavuk (4\'lü)', brand: 'KFC', servingLabel: '1 porsiyon', servingAmount: 4, unit: 'adet', kcal: 310 },
  { id: 'popeyes-popchicken-1', name: 'Popchicken Hamburger', brand: 'Popeyes', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 500 },
  { id: 'popeyes-tavuk-gogsu-2', name: 'Klasik Çıtır Tavuk (2 Parça)', brand: 'Popeyes', servingLabel: '1 porsiyon', servingAmount: 2, unit: 'adet', kcal: 380 },
  { id: 'dominos-bol-malzemos-dilim', name: 'Bol Malzemos Pizza', brand: 'Domino\'s', servingLabel: '1 dilim (Orta Boy)', servingAmount: 1, unit: 'dilim', kcal: 185 },
  { id: 'dominos-mangal-sucuklu-dilim', name: 'Mangal Sucuklu Pizza', brand: 'Domino\'s', servingLabel: '1 dilim (Orta Boy)', servingAmount: 1, unit: 'dilim', kcal: 195 },
  { id: 'subway-teriyaki-15', name: 'Tavuk Teriyaki Sandviç', brand: 'Subway', servingLabel: '15 cm Sandviç', servingAmount: 15, unit: 'cm', kcal: 370 },
  { id: 'subway-ton-baligi-15', name: 'Ton Balıklı Sandviç', brand: 'Subway', servingLabel: '15 cm Sandviç', servingAmount: 15, unit: 'cm', kcal: 450 },

  // --- İÇECEKLER & MEŞRUBATLAR ---
  { id: 'su-erikli-500', name: 'Su', brand: 'Erikli', servingLabel: '1 şişe (500 ml)', servingAmount: 500, unit: 'ml', kcal: 0 },
  { id: 'maden-suyu-beypazari-200', name: 'Doğal Maden Suyu', brand: 'Beypazarı', servingLabel: '1 şişe (200 ml)', servingAmount: 200, unit: 'ml', kcal: 0 },
  { id: 'soda-limonlu-sarikiz-200', name: 'Limonlu Maden Suyu', brand: 'Sarıkız', servingLabel: '1 şişe (200 ml)', servingAmount: 200, unit: 'ml', kcal: 60 },
  { id: 'coca-cola-orijinal-330', name: 'Coca-Cola Orijinal Tat', brand: 'Coca-Cola', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 149 },
  { id: 'coca-cola-zero-330', name: 'Coca-Cola Zero Sugar', brand: 'Coca-Cola', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 0 },
  { id: 'pepsi-max-330', name: 'Pepsi Max', brand: 'Pepsi', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 0 },
  { id: 'fanta-330', name: 'Fanta Portakal', brand: 'Fanta', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 158 },
  { id: 'sprite-330', name: 'Sprite', brand: 'Sprite', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 162 },
  { id: 'ice-tea-seftali-lipton-330', name: 'Ice Tea Şeftali', brand: 'Lipton', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 96 },
  { id: 'fuse-tea-limon-330', name: 'Fuse Tea Limon', brand: 'Fuse Tea', servingLabel: '1 kutu (330 ml)', servingAmount: 330, unit: 'ml', kcal: 92 },
  { id: 'ayran-sutas-300', name: 'Ayran', brand: 'Sütaş', servingLabel: '1 büyük bardak (300 ml)', servingAmount: 300, unit: 'ml', kcal: 114 },
  { id: 'ayran-eker-200', name: 'Ayran', brand: 'Eker', servingLabel: '1 kutu (200 ml)', servingAmount: 200, unit: 'ml', kcal: 76 },
  { id: 'powerade-mavi-500', name: 'Powerade İzotonik Sporcu İçeceği', brand: 'Powerade', servingLabel: '1 şişe (500 ml)', servingAmount: 500, unit: 'ml', kcal: 80 },
  { id: 'red-bull-250', name: 'Red Bull Enerji İçeceği', brand: 'Red Bull', servingLabel: '1 kutu (250 ml)', servingAmount: 250, unit: 'ml', kcal: 115 },
  { id: 'red-bull-sugarfree-250', name: 'Red Bull Sugarfree', brand: 'Red Bull', servingLabel: '1 kutu (250 ml)', servingAmount: 250, unit: 'ml', kcal: 8 },
  { id: 'monster-energy-500', name: 'Monster Energy', brand: 'Monster', servingLabel: '1 kutu (500 ml)', servingAmount: 500, unit: 'ml', kcal: 240 },
  { id: 'monster-ultra-500', name: 'Monster Energy Ultra (Şekersiz)', brand: 'Monster', servingLabel: '1 kutu (500 ml)', servingAmount: 500, unit: 'ml', kcal: 10 },
  { id: 'cappy-seftali-250', name: 'Şeftali Nektarı', brand: 'Cappy', servingLabel: '1 bardak (250 ml)', servingAmount: 250, unit: 'ml', kcal: 118 },
  { id: 'dimes-sikma-portakal-250', name: '%100 Sıkma Portakal Suyu', brand: 'Dimes', servingLabel: '1 bardak (250 ml)', servingAmount: 250, unit: 'ml', kcal: 112 },
  { id: 'starbucks-iced-latte-tall', name: 'Iced Caffe Latte (Yarım Yağlı Sütle)', brand: 'Starbucks', servingLabel: 'Tall Boy', servingAmount: 354, unit: 'ml', kcal: 100 },
  { id: 'starbucks-americano-tall', name: 'Caffe Americano / Iced Americano', brand: 'Starbucks', servingLabel: 'Tall Boy', servingAmount: 354, unit: 'ml', kcal: 11 },

  // --- ABUR CUBURLAR & ATIŞTIRMALIKLAR ---
  // Çikolatalar ve Gofretler
  { id: 'ulker-cikolatali-gofret-36', name: 'Çikolatalı Gofret', brand: 'Ülker', servingLabel: '1 adet (36 g)', servingAmount: 36, unit: 'g', kcal: 195 },
  { id: 'eti-karam-gurme-50', name: 'Karam Gurme Bitter Gofret', brand: 'Eti', servingLabel: '1 adet (50 g)', servingAmount: 50, unit: 'g', kcal: 267 },
  { id: 'tadelle-cikolata-30', name: 'Sütlü Çikolata', brand: 'Tadelle', servingLabel: '1 adet (30 g)', servingAmount: 30, unit: 'g', kcal: 161 },
  { id: 'eti-canam-54', name: 'Canga Çikolata', brand: 'Eti', servingLabel: '1 adet (54 g)', servingAmount: 54, unit: 'g', kcal: 297 },
  { id: 'nestle-damak-80', name: 'Damak Antep Fıstıklı Sütlü Çikolata', brand: 'Nestle', servingLabel: '1 paket (80 g)', servingAmount: 80, unit: 'g', kcal: 450 },
  { id: 'snickers-50', name: 'Snickers Çikolata', brand: 'Mars', servingLabel: '1 adet (50 g)', servingAmount: 50, unit: 'g', kcal: 242 },
  { id: 'kinder-bueno-43', name: 'Bueno Gofret', brand: 'Kinder', servingLabel: '1 paket (43 g)', servingAmount: 43, unit: 'g', kcal: 244 },
  { id: 'toblerone-35', name: 'Toblerone Sütlü Çikolata', brand: 'Toblerone', servingLabel: '1 adet (35 g)', servingAmount: 35, unit: 'g', kcal: 184 },

  // Bisküviler, Kekler ve Krakerler
  { id: 'eti-popkek-muzlu-45', name: 'Popkek Muzlu', brand: 'Eti', servingLabel: '1 adet (45 g)', servingAmount: 45, unit: 'g', kcal: 194 },
  { id: 'ulker-biskrem-100', name: 'Biskrem Kakaolu', brand: 'Ülker', servingLabel: '1 paket (100 g)', servingAmount: 100, unit: 'g', kcal: 495 },
  { id: 'eti-tutku-100', name: 'Tutku Bisküvi', brand: 'Eti', servingLabel: '1 paket (100 g)', servingAmount: 100, unit: 'g', kcal: 508 },
  { id: 'ulker-cizi-70', name: 'Çizi Peynirli Kraker', brand: 'Ülker', servingLabel: '1 paket (70 g)', servingAmount: 70, unit: 'g', kcal: 326 },
  { id: 'eti-crax-baharatli-50', name: 'Crax Çubuk Kraker (Baharatlı)', brand: 'Eti', servingLabel: '1 paket (50 g)', servingAmount: 50, unit: 'g', kcal: 215 },
  { id: 'eti-burcak-131', name: 'Burçak Yulaflı Bisküvi', brand: 'Eti', servingLabel: '1 paket (131 g)', servingAmount: 131, unit: 'g', kcal: 597 },
  { id: 'ulker-hanimeller-82', name: 'Hanımeller Anne Kurabiyesi (Damla Çikolatalı)', brand: 'Ülker', servingLabel: '1 paket (82 g)', servingAmount: 82, unit: 'g', kcal: 418 },
  { id: 'eti-puf-18', name: 'Eti Puf (Granüllü)', brand: 'Eti', servingLabel: '1 adet (18 g)', servingAmount: 18, unit: 'g', kcal: 73 },

  // Cipsler ve Kuruyemiş Atıştırmalıkları
  { id: 'lays-klasik-100', name: 'Lays Patates Cipsi (Klasik)', brand: 'Lays', servingLabel: '100 g (Büyük Paket)', servingAmount: 100, unit: 'g', kcal: 536 },
  { id: 'doritos-taco-100', name: 'Doritos Taco Mısır Cipsi', brand: 'Doritos', servingLabel: '100 g (Büyük Paket)', servingAmount: 100, unit: 'g', kcal: 498 },
  { id: 'ruffles-original-100', name: 'Ruffles Tırtıklı Cips (Orijinal)', brand: 'Ruffles', servingLabel: '100 g (Büyük Paket)', servingAmount: 100, unit: 'g', kcal: 532 },
  { id: 'pringles-original-100', name: 'Pringles Original', brand: 'Pringles', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 522 },
  { id: 'cheetos-firinlanmis-40', name: 'Cheetos Fırınlanmış Mısır Çerezi', brand: 'Cheetos', servingLabel: '1 paket (40 g)', servingAmount: 40, unit: 'g', kcal: 192 },
  { id: 'peyman-soslu-fistik-100', name: 'Soslu Fıstık', brand: 'Peyman', servingLabel: '100 g', servingAmount: 100, unit: 'g', kcal: 550 },

  // Jelibon ve Şekerlemeler
  { id: 'haribo-altin-ayicik-80', name: 'Altın Ayıcık Jelibon', brand: 'Haribo', servingLabel: '1 paket (80 g)', servingAmount: 80, unit: 'g', kcal: 274 },
  { id: 'kent-olips-nane-28', name: 'Olips Nane Aromalı Şeker', brand: 'Kent', servingLabel: '1 paket (28 g)', servingAmount: 28, unit: 'g', kcal: 110 },

  // --- TÜRK MUTFAĞI & EV YEMEKLERİ ---
  { id: 'kofte-izgara-100', name: 'Izgara Köfte', brand: 'Ev Yapımı', servingLabel: '100 g (Aparatif 4 adet)', servingAmount: 100, unit: 'g', kcal: 200 },
  { id: 'kuru-fasulye-150', name: 'Kuru Fasulye (Etli/Etsiz)', brand: 'Ev Yapımı', servingLabel: '1 porsiyon (orta)', servingAmount: 150, unit: 'g', kcal: 245 },
  { id: 'nohut-yemegi-150', name: 'Nohut Yemeği', brand: 'Ev Yapımı', servingLabel: '1 porsiyon', servingAmount: 150, unit: 'g', kcal: 235 },
  { id: 'mercimek-corbasi-150', name: 'Mercimek Çorbası', brand: 'Ev Yapımı', servingLabel: '1 kepçe', servingAmount: 150, unit: 'ml', kcal: 110 },
  { id: 'tarhana-corbasi-150', name: 'Tarhana Çorbası', brand: 'Ev Yapımı', servingLabel: '1 kepçe', servingAmount: 150, unit: 'ml', kcal: 95 },
  { id: 'taze-fasulye-150', name: 'Zeytinyağlı Taze Fasulye', brand: 'Ev Yapımı', servingLabel: '1 porsiyon', servingAmount: 150, unit: 'g', kcal: 90 },
  { id: 'karniyarik-1', name: 'Karnıyarık', brand: 'Ev Yapımı', servingLabel: '1 adet (orta boy)', servingAmount: 1, unit: 'adet', kcal: 185 },
  { id: 'biber-dolmasi-1', name: 'Etli Biber Dolması', brand: 'Ev Yapımı', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 140 },
  { id: 'yaprak-sarmasi-1', name: 'Zeytinyağlı Yaprak Sarması', brand: 'Ev Yapımı', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 35 },
  { id: 'menemen-150', name: 'Menemen (Az Yağlı)', brand: 'Ev Yapımı', servingLabel: '1 porsiyon', servingAmount: 150, unit: 'g', kcal: 135 },
  { id: 'cacik-200', name: 'Cacık', brand: 'Ev Yapımı', servingLabel: '1 kase', servingAmount: 200, unit: 'ml', kcal: 75 },
  { id: 'mucver-1', name: 'Fırında Mücver', brand: 'Ev Yapımı', servingLabel: '1 adet', servingAmount: 1, unit: 'adet', kcal: 65 },
  { id: 'tas-kebabi-150', name: 'Tas Kebabı', brand: 'Ev Yapımı', servingLabel: '1 porsiyon', servingAmount: 150, unit: 'g', kcal: 220 },
  { id: 'tavuk-sote-150', name: 'Tavuk Sote', brand: 'Ev Yapımı', servingLabel: '1 porsiyon', servingAmount: 150, unit: 'g', kcal: 190 },
  { id: 'ispanak-yemeqi-150', name: 'Zeytinyağlı Ispanak', brand: 'Ev Yapımı', servingLabel: '1 porsiyon', servingAmount: 150, unit: 'g', kcal: 110 }
]

export function searchFoods(query) {
  const normalized = query.trim().toLocaleLowerCase('tr-TR')
  if (!normalized) return []

  return FOODS
    .filter(food => {
      const haystack = `${food.name} ${food.brand}`.toLocaleLowerCase('tr-TR')
      return haystack.includes(normalized)
    })
    .slice(0, 8)
}

export function calculateFoodKcal(food, amount) {
  const value = Number(amount)
  if (!Number.isFinite(value) || value <= 0) return food.kcal
  return Math.round((food.kcal / food.servingAmount) * value)
}

export function formatFoodEntry({ name, brand, amount, unit, kcal }) {
  const brandText = brand ? ` (${brand})` : ''
  return `• ${name}${brandText} - ${amount} ${unit} - ${kcal} kcal`
}
