const T=[
    {f:"bas",tr:"Sevgi bombardımanı ve sahte gelecek vaadi",en:"Love bombing / Future faking",d:"İlişkinin başında aşırı ilgi, iltifat, hediye, sürekli mesaj ve hiç gerçekleşmeyecek planlarla (ev, evlilik, tatil) karşındakini etkilemek. Amaç sevgi değil, kontrol kurmak ve seni ona borçlu hissettirmektir. Genellikle arkasından değersizleştirme gelir.",q:"İkinci haftada “Sen benim ruh eşimsin, yazın ailemle tanışacaksın, birlikte eve çıkarız” ve günde yüz mesaj.",x:"“Biraz yavaş gidelim” de ve tepkisine bak. Gerçek ilgi bekler; sevgi bombardımanı yapan kişi öfkelenir ya da seni suçlar. Sözlere değil davranışlara bak, vaatler somut bir adıma dönüşmüyorsa not al."},
    {f:"bas",tr:"İltifat kılıklı aşağılama",en:"Negging",d:"Yarı iltifat yarı laf sokan cümlelerle özgüvenini düşürüp onu memnun etmeye çalışmanı sağlamak.",q:"“Aslında makyajsız daha iyisin, şaşırdım.” ya da “Senin gibi biri için fena değil.”",x:"Bunu sana kendini kötü hissettiren bir şaka gibi görmeye başladıysan, onay aramayı bırak. Saygılı biri iltifatı zehirlemez."},
    {f:"bas",tr:"Sahte kimlik",en:"Catfishing",d:"İnternette başka birinin fotoğraflarıyla ya da uydurma bir kimlikle ilişki kurmak. Çoğu zaman sonunda para ya da özel görüntü istenir.",q:"Aylardır yazıştığın kişi görüntülü görüşmeye hiç çıkmıyor ve bir gün “acil para lazım” diyor.",x:"Görüntülü görüşme iste, fotoğraflarını tersine görsel aramayla kontrol et. Hiç görmediğin birine asla para ya da özel görüntü gönderme."},
    {f:"bas",tr:"Kırmızı bayrak / Yeşil bayrak",en:"Red flag / Green flag",d:"Kırmızı bayrak tehlike işaretidir: aşırı kıskançlık, eski sevgililerin hepsinin “deli” olması, garsona kaba davranmak. Yeşil bayrak güven işaretidir: sınırlarına saygı, tutarlılık, hatasını kabul etmek.",q:"“Hayır” dediğinde ısrar etmemesi yeşil bayraktır. Telefonunu karıştırması kırmızı bayraktır.",x:"Tek bir bayrağa değil, genel tabloya bak. Kırmızılar biriktiyse hislerine güven."},
    {f:"ic",tr:"Kendi aklından şüphe ettirme",en:"Gaslighting",d:"Yaşadığın olayları inkâr ederek ya da çarpıtarak hafızana ve algına güvenmemeni sağlamak. Zamanla kendi kararlarına güvenmez olursun.",q:"“Öyle bir şey demedim, sen her şeyi abartıyorsun, zaten hep böylesin.”",x:"Olanları tarihleriyle yaz, mesajları sakla. Güvendiğin birine anlat. Dışarıdan bir göz, gerçeği hatırlamana yardım eder."},
    {f:"ic",tr:"Psikolojik şiddet",en:"Emotional abuse",d:"Aşağılama, tehdit, bağırma, korkutma ve sürekli eleştiriyle birini kontrol etmek. Vücutta iz bırakmaz ama 6284 sayılı Kanun'a göre şiddettir.",q:"Her akşam eve gelmeden önce “bugün neye kızacak” diye midenin kasılması.",x:"Bu bir tartışma değil, şiddettir. ALO 183'ü ara. Koruyucu tedbir kararı için delil ya da belge aranmaz."},
    {f:"ic",tr:"Zorlayıcı kontrol",en:"Coercive control",d:"Paranın, telefonunun, kıyafetinin, kiminle görüştüğünün ve nereye gittiğinin adım adım kontrol edilmesi. Tek tek küçük görünen kurallar, birleşince bir kafese dönüşür.",q:"“Seni korumak için” konum paylaşımı, şifrelerin istenmesi, maaşının onun hesabına yatması.",x:"Ekonomik bağımsızlığını korumaya çalış, kendi adına bir hesabın olsun. ALO 183 ve ŞÖNİM bu konuda da danışmanlık verir."},
    {f:"ic",tr:"Sessiz ceza / Taş duvar",en:"Silent treatment / Stonewalling",d:"Bir tartışmadan sonra günlerce konuşmamak, seni yok saymak, soruları cevapsız bırakmak. Psikolog John Gottman, taş duvar davranışını ilişkileri en çok yıpratan dört davranıştan biri olarak sayar.",q:"Kızdığında üç gün tek kelime etmiyor. Sen ne yaptığını bilmeden özür diliyorsun.",x:"Sakinleşmek için ara vermek normaldir, cezalandırmak için susmak değil. “Ne zaman konuşabiliriz?” diye sor. Hep tekrarlanıyorsa bu bir örüntüdür."},
    {f:"ic",id:"terim-duygusal-santaj",tr:"Duygusal şantaj",en:"Emotional blackmail",d:"Korku, yükümlülük ve suçluluk duygularını kullanarak istediğini yaptırmak.",q:"“Beni gerçekten sevsen gitmezdin.” ya da “Ayrılırsan kendime bir şey yaparım.”",x:"Başkasının hayatının sorumlusu sen değilsin. Ciddi bir tehlike görüyorsan 112'yi ara ama kararını değiştirmek zorunda değilsin."},
    {f:"ic",tr:"Üçgenleme",en:"Triangulation",d:"Seni kıskandırmak ya da güvensiz hissettirmek için araya üçüncü bir kişiyi sokmak. Bu bir eski sevgili, bir arkadaş ya da aile üyesi olabilir.",q:"“Eski sevgilim bu konuda hiç böyle yapmazdı.” ya da “Herkes senin yanlış olduğunu düşünüyor.”",x:"Kıyaslamaya girme. “Konu biziz, başkası değil” diyerek konuyu geri getir."},
    {f:"ic",tr:"İnkâr et, saldır, rolleri değiştir",en:"DARVO",d:"İngilizce “Deny, Attack, Reverse Victim and Offender” ifadesinin kısaltması. Yanlış yapan kişi önce inkâr eder, sonra sana saldırır ve sonunda kendini mağdur, seni suçlu gibi gösterir.",q:"“Bana bağırdın” dediğinde: “Ben mi? Asıl sen beni bu hale getiriyorsun, sen toksiksin.”",x:"Konuşmayı başa döndür: “Şu an senin bağırmanı konuşuyoruz.” Döngü değişmiyorsa sorun anlatma şeklinde değil, karşındakindedir."},
    {f:"ic",tr:"Travma bağı",en:"Trauma bonding",d:"İyi ve kötü günlerin sırayla geldiği bir döngüde, sana zarar veren kişiye güçlü bir bağlılık hissetmek. “Neden ayrılamıyorum?” sorusunun cevabı çoğu zaman budur. Kökü çocukluktaki bakım verenlerle kurulan bağda olabilir.",q:"Kavga, ardından özür ve çok güzel bir hafta, sonra yine kavga. Her “iyi gün” seni biraz daha bağlıyor.",x:"Bu bir zayıflık değil, beynin ödül ve ceza döngüsüne verdiği tepkidir. Teması kes, notlarını oku ve bir terapistten destek al."},
    {f:"ic",tr:"Oyalama: ekmek kırıntısı ve yedek kulübesi",en:"Breadcrumbing / Benching",d:"Seni elinde tutmaya yetecek kadar ama asla netleşmeyecek kadar az ilgi göstermek (ekmek kırıntısı) ya da seni bir B planı gibi kenarda tutmak (yedek kulübesi).",q:"Haftalarca ses yok, sen tam vazgeçerken gece yarısı “naber” geliyor. Planlar hep son dakika iptal oluyor.",x:"Kendine şunu sor: “Bu ilişkiden ne istiyorum, ne alıyorum?” Cevaplar uyuşmuyorsa netlik iste ya da bırak. Önceliği olmadığın bir ilişkide bekleyip zamanını harcama."},
    {f:"ic",tr:"Adı konmamış ilişki",en:"Situationship",d:"Ne arkadaşlık ne sevgililik olan, sınırları ve geleceği belirsiz bir ilişki. İki taraf da bunu istiyorsa sorun yoktur. Sorun biri daha fazlasını isterken belirsizliğin sürmesidir.",q:"Her gün konuşuyorsunuz ama “biz neyiz?” diye sorduğunda konu hep değişiyor.",x:"Ne istediğini açıkça söyle. Cevap belirsiz kalıyorsa, bu da bir cevaptır."},
    {f:"son",tr:"Hayalet gibi kaybolma ve geri dönme",en:"Ghosting / Orbiting / Zombieing",d:"Hiçbir açıklama yapmadan iletişimi kesmek (ghosting). Bazen kişi yazmadığı hâlde hikâyelerini izlemeye devam eder (orbiting) ya da aylar sonra hiçbir şey olmamış gibi döner (zombieing). Araştırmalar, uzaktan izlemenin doğrudan reddedilmekten daha fazla kafa karıştırdığını gösteriyor.",q:"Dün akşam güzel bir sohbet ettiniz, bugün mesajların görülüyor ama cevap yok. Altı ay sonra: “Selam yabancı, aklıma geldin.”",x:"Kaybolmak onun iletişim becerisini gösterir, senin değerini değil. Hikâyelerini ondan gizle ya da engelle. Açıklama ve özür olmadan geri dönmeyi kabul etmek zorunda değilsin; cevap vermemek de bir cevaptır."},
    {f:"son",tr:"Geri çekme",en:"Hoovering",d:"Adını elektrikli süpürge markasından alır. Ayrıldıktan sonra vaatler, iltifatlar, hediyeler ya da kriz yaratarak seni ilişkiye geri çekmeye çalışmak.",q:"“Değiştim, terapiye başladım, sensiz yaşayamam.” Sonra her şey eskisi gibi.",x:"Değişim sözle değil, uzun süre tutarlı davranışla kanıtlanır. Önceki döngüleri yazdığın notlara bak."},
    {f:"dij",id:"terim-santaj",tr:"Cinsel içerikli şantaj",en:"Sextortion",d:"Özel fotoğraf ya da video ile tehdit edilerek para, yeni görüntü ya da başka bir şey istenmesi. Türk Ceza Kanunu'na göre şantaj suçudur (TCK 107) ve şikâyete bağlı değildir.",q:"“Para göndermezsen bu videoyu bütün takipçilerine atarım.”",x:"Asla ödeme yapma, ödedikçe talep artar. Mesajları silme, yazışmanın ve kullanıcı adının ekran görüntüsünü al, karakola ya da savcılığa başvur, platforma şikâyet et. Görüntüdeki kişi 18 yaşından küçükse görüntünün kendisini kopyalama ve kimseye gönderme. Bu senin suçun değil."},
    {f:"dij",tr:"İntikam amaçlı görüntü paylaşımı",en:"Revenge porn / Image-based abuse",d:"Özel görüntülerin rıza olmadan paylaşılması. Görüntüyü kendi rızanla göndermiş olsan bile paylaşılması suçtur (TCK 134/2). Şikâyete bağlıdır; öğrendiğin günden itibaren 6 ay içinde şikâyet et.",q:"Ayrıldıktan sonra eski sevgilinin özel bir fotoğrafını bir gruba atması.",x:"Linkleri, kullanıcı adlarını ve yazışmaları kaydet. 18 yaşından küçük birinin görüntüsünü kopyalama ve gönderme. Savcılığa başvur ve platformdan kaldırılmasını iste. Avukat paran yoksa baro adli yardımına başvurabilirsin."},
    {f:"dij",tr:"Dijital takip / Israrlı takip",en:"Cyberstalking",d:"Konumunu gizlice takip etmek, sahte hesaplarla izlemek, durmadan arayıp mesaj atmak. Israrla yapılıp ciddi huzursuzluk ya da güvenlik endişesi yaratıyorsa 2022'den beri ayrı bir suçtur (TCK 123/A) ve şikâyete bağlıdır.",q:"Engellediğin kişi her hafta yeni bir hesap açıp sana yazıyor.",x:"Telefonunda tanımadığın uygulama ve konum paylaşımı var mı kontrol et, şifrelerini değiştir. Tüm mesajları sakla ve şikâyet et. 6284 koruma kararı da istenebilir."}
];
const S=[
    {c:"ok",skin:0,tr:"Klamidya",en:"Chlamydia",b:"Korunmasız vajinal, anal ya da oral ilişki.",s:"Çoğu zaman hiç belirti vermez. Olursa akıntı, idrarda yanma ya da alt karın ağrısı.",t:"Antibiyotikle tamamen iyileşir. Tedavi edilmezse kısırlığa yol açabilir.",k:"Kondom. İdrar ya da sürüntü testi. Partnerin de tedavi olmalı."},
    {c:"ok",skin:0,tr:"Bel soğukluğu",en:"Gonorrhea",b:"Korunmasız vajinal, anal ya da oral ilişki.",s:"Akıntı, idrarda yanma, boğazda ya da makatta ağrı. Belirtisiz de olabilir.",t:"Antibiyotikle iyileşir. Dünya Sağlık Örgütü ilaç direncinin arttığı konusunda uyarıyor, kendi kendine ilaç kullanma.",k:"Kondom. Test ve partner tedavisi."},
    {c:"ok",skin:1,tr:"Frengi",en:"Syphilis",b:"İlişki sırasında yaraya temas. Ağız ve deri teması da bulaştırabilir.",s:"Önce ağrısız bir yara çıkar ve kendiliğinden geçer. Sonra avuç içi ve ayak tabanında döküntü olabilir.",t:"Penisilinle tamamen iyileşir. Tedavi edilmezse yıllar sonra kalp, beyin ve sinirlere zarar verir.",k:"Kondom kısmen korur. Basit bir kan testiyle anlaşılır."},
    {c:"ok",skin:0,tr:"Trikomonas",en:"Trichomoniasis",b:"Korunmasız vajinal ilişki.",s:"Kadınlarda kokulu, köpüklü akıntı ve kaşıntı. Erkeklerde genelde belirti olmaz.",t:"İlaçla iyileşir.",k:"Kondom. Partnerin de tedavi olmalı."},
    {c:"ok",skin:1,tr:"Yumuşak çıban",en:"Chancroid",b:"İlişki sırasında yaraya temas.",s:"Cinsel bölgede ağrılı yara ve kasıkta şişlik.",t:"Antibiyotikle iyileşir. Türkiye'de nadirdir.",k:"Kondom kısmen korur."},
    {c:"ok",skin:1,tr:"Kasık biti",en:"Pubic lice",b:"Yakın vücut teması ve cinsel ilişki. Nadiren havlu, çarşaf ya da giysi.",s:"Kasıkta, özellikle geceleri artan yoğun kaşıntı ve kıllarda küçük bitler.",t:"Eczaneden bit ilacıyla kolayca geçer.",k:"Kondom korumaz. Çarşaf, havlu ve çamaşırları sıcak suyla yıka, partnerin de aynı anda tedavi olsun."},
    {c:"ok",skin:1,tr:"Uyuz",en:"Scabies",b:"Uzun süreli ten teması, birlikte uyumak ve cinsel ilişki. Kısa tokalaşma ya da sarılma genelde bulaştırmaz.",s:"Geceleri artan şiddetli kaşıntı. Parmak araları, bilek, bel ve kasıkta kabarıklar. Belirti çıkmadan da bulaşabilir.",t:"Özel krem ya da hapla iyileşir. Genelde ikinci bir tedavi gerekir.",k:"Kondom korumaz. Aynı evde yaşayan herkes aynı anda tedavi olmalı, çarşaf ve giysiler yıkanmalı."},
    {c:"mid",skin:1,tr:"Genital uçuk",en:"Genital herpes (HSV)",b:"Ten tene temas ve oral seks (dudaktaki uçuk cinsel bölgeye geçebilir). Belirti yokken de bulaşabilir.",s:"Su dolu küçük kabarcıklar, yanma ve yara. Ataklar halinde tekrarlar.",t:"Virüs vücutta kalır ama ilaçlar atakları kısaltır, seyrekleştirir ve bulaşma riskini azaltır.",k:"Kondom kısmen korur. Atak varken temastan kaçın."},
    {c:"mid",skin:1,tr:"HPV ve genital siğil",en:"Human papillomavirus",b:"Ten tene temas. En yaygın cinsel yolla bulaşan enfeksiyondur.",s:"Çoğu zaman belirti vermez. Bazı tipleri siğil yapar, bazıları rahim ağzı, anüs ve boğaz kanserine yol açabilir.",t:"Çoğu enfeksiyonu vücut kendiliğinden temizler. Siğiller tedavi edilir, kansere dönüşebilecek değişiklikler taramayla erken yakalanır.",k:"Aşı en etkili korunma yoludur (Türkiye'de ücretli). Kondom kısmen korur. Kadınlara ücretsiz HPV taraması yapılıyor."},
    {c:"mid",skin:0,tr:"HIV",en:"Human immunodeficiency virus",b:"Kan, meni, vajinal salgı ve anne sütü. Korunmasız ilişki, ortak iğne, anneden bebeğe.",s:"İlk haftalarda grip benzeri belirtiler olabilir ya da hiç belirti olmaz. Yıllarca sessiz kalabilir.",t:"Ömür boyu ilaçla kontrol edilir ve uzun, sağlıklı bir hayat mümkündür. Türkiye'de tedavi SGK kapsamında ücretsizdir. Düzenli ilaçla virüs yükü belirlenemeyecek düzeye inen kişi cinsel yolla bulaştırmaz (Belirlenemeyen = Bulaşmayan).",k:"Kondom en güvenilir korunmadır. Riskli temastan sonra 72 saat içinde PEP. Ücretsiz ve anonim test GDTM'lerde."},
    {c:"mid",skin:0,tr:"Hepatit B",en:"Hepatitis B",b:"Kan ve cinsel temas. Ortak jilet, diş fırçası, iğne ve anneden bebeğe.",s:"Çoğu zaman belirti vermez. Sarılık, yorgunluk ve koyu idrar olabilir.",t:"Çoğu yetişkin kendiliğinden iyileşir. Kronikleşirse ilaçla kontrol edilir.",k:"Aşı çocukluk takviminde ücretsiz. Kondom. Kişisel eşyaları paylaşma."},
    {c:"ok",skin:0,tr:"Hepatit C",en:"Hepatitis C",b:"Esas olarak kan yoluyla: ortak iğne, steril olmayan dövme, piercing ya da manikür aletleri, ortak jilet. Cinsel yolla daha nadir bulaşır.",s:"Yıllarca belirti vermeyebilir, sessizce karaciğere zarar verir.",t:"Yeni ilaçlarla yüzde 95'in üzerinde tamamen iyileşir. İlaçlar SGK kapsamında.",k:"Aşısı yok. Kişisel eşyaları paylaşma, steril alet kullanan yerleri seç. Kan testiyle anlaşılır."},
    {c:"ok",skin:0,tr:"Hepatit A",en:"Hepatitis A",b:"Dışkıyla kirlenmiş su ve yiyecek. Ağız ile makat bölgesinin temasıyla da bulaşabilir.",s:"Halsizlik, bulantı, sarılık.",t:"Genelde birkaç haftada kendiliğinden geçer, kalıcı olmaz.",k:"Aşı çocukluk takviminde ücretsiz. Hijyen."},
    {c:"ok",skin:1,tr:"Molluskum kontagiozum",en:"Molluscum contagiosum",b:"Ten teması, ortak havlu ve eşya. Yetişkinlerde en sık cinsel yolla bulaşır.",s:"Cinsel bölge, kasık ya da uylukta küçük, parlak, ortası çukur kabarcıklar.",t:"Genellikle 6 ila 12 ayda kendiliğinden geçer. Dermatolog daha hızlı temizleyebilir.",k:"Kondom kısmen korur. Kabarcıkları kaşıma ve havlu paylaşma."},
    {c:"ok",skin:1,tr:"Mpox (Maymun çiçeği)",en:"Mpox",b:"Yaralar ve kabuklarla yakın ten teması, cinsel temas, öpüşme. Kirli çarşaf ve havlu da bulaştırabilir.",s:"Ateş, halsizlik, sonra cinsel bölge dahil vücutta içi sıvı dolu döküntüler.",t:"Çoğu vaka 2 ila 4 haftada kendiliğinden geçer. Ağır vakalar hastanede izlenir.",k:"Döküntüsü olan biriyle yakın temastan kaçın. Belirti varsa doktora git ve ortak eşya kullanma."},
    {c:"ok",skin:0,tr:"Karışabilen ama CYBE olmayanlar",en:"Yeast infection, bacterial vaginosis, UTI",b:"Vajinal mantar, bakteriyel vajinoz ve idrar yolu enfeksiyonu cinsel yolla bulaşan hastalık sayılmaz ama benzer belirtiler verir.",s:"Kaşıntı, akıntı, koku, idrarda yanma.",t:"İlaçla kolayca geçer.",k:"Hangisi olduğunu sadece muayene ve test gösterir. Kendi kendine tahmin edip ilaç kullanma."}
];
module.exports={T,S};

// Madde kartları: "en hafif" sanılandan en ağırına. Her satır resmi/bilimsel bir kaynağa dayanır.
const M = [
  { tr: "Elektronik sigara ve nikotin", en: "Vape", sanilan: "Sigara değil, buhar; zararsız.",
    gercek: ["Dünya Sağlık Örgütü'ne göre nikotin çok bağımlılık yapar ve sağlığa zararlıdır.", "Çocuk ve ergenlerde nikotin beynin gelişimini olumsuz etkiler.", "Elektronik sigara, hiç sigara içmeyen gençlerde normal sigaraya başlamayı yaklaşık 3 kat artırıyor."],
    src: [["https://www.who.int/news-room/questions-and-answers/item/tobacco-e-cigarettes", "DSÖ, E-sigara soru-cevap"]] },
  { tr: "Alkol", en: "", sanilan: "Azıcık içmekten bir şey olmaz.",
    gercek: ["Dünya Sağlık Örgütü'ne göre sağlığı etkilemeyen güvenli bir alkol miktarı yok; risk ilk yudumdan başlar.", "Alkol en az yedi tür kansere yol açar.", "Gençler alkolden orantısız biçimde zarar görüyor: alkole bağlı can kayıplarında en yüksek oran 20–39 yaş arasında."],
    src: [["https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health", "DSÖ Avrupa, Güvenli alkol miktarı yok"], ["https://www.who.int/news-room/fact-sheets/detail/alcohol", "DSÖ, Alkol bilgi notu"]] },
  { tr: "Esrar", en: "Kenevir", sanilan: "Doğal bir bitki, bağımlılık yapmaz.",
    gercek: ["Dünyada en çok kullanılan uyuşturucu esrar; kullanmaya başlama yaşı da diğer maddelerden genelde daha düşük.", "Dünya Sağlık Örgütü'ne göre esrar öğrenme becerisini bozar ve sürekli kullananlarda kontrolün kaybedildiği esrar bağımlılığı gelişebilir.", "Şizofrenisi olan kişilerde hastalığı ağırlaştırabilir."],
    src: [["https://www.who.int/teams/mental-health-and-substance-use/alcohol-drugs-and-addictive-behaviours/drugs-psychoactive/cannabis", "DSÖ, Esrar"], ["https://halksagligi.hacettepe.edu.tr/duyurular/halkayonelik/uyusturucumucadele2026.pdf", "Hacettepe Halk Sağlığı, UNODC 2025 özeti"]] },
  { tr: "Uçucu maddeler", en: "Tiner, bali", sanilan: "Evde herkesin elinde olan şeyler, ne olabilir ki?",
    gercek: ["Çok yoğun kimyasallar kalp ritmini bozup birkaç dakika içinde kalp yetmezliğine ve can kaybına yol açabilir.", "Bu ani can kayıpları, maddeyi yalnızca bir kez kullananlarda bile görülebilir.", "Düzenli kullanım beyne, kalbe, böbreklere ve karaciğere zarar verir."],
    src: [["https://nida.nih.gov/research-topics/inhalants", "NIDA, Uçucu maddeler"]] },
  { tr: "Ecstasy", en: "MDMA", sanilan: "Sadece eğlenmek için, bir gecelik.",
    gercek: ["Vücut ısısı tehlikeli derecede yükselebilir, özellikle çok hareket edildiğinde ya da kulüp gibi sıcak ortamlarda.", "\"Ecstasy\" diye satılan hapların içinden kullanıcının haberi olmadan ketamin, amfetamin, \"banyo tuzu\" ve metamfetamin çıkabiliyor. Ne aldığını bilemezsin.", "Uzun süreli kullanım kalp sorunlarına ve karaciğer hasarına yol açabilir."],
    src: [["https://nida.nih.gov/research-topics/mdma-ecstasy-molly", "NIDA, MDMA"]] },
  { tr: "Sentetik kannabinoid", en: "Bonzai", sanilan: "Esrarın aynısı, sadece daha ucuzu.",
    gercek: ["Laboratuvarda üretilen bu kimyasallar kurutulmuş otlara katılarak ya da elektronik sigara sıvısı olarak satılır. Esrardakine benzer ama etkileri çoğu zaman çok farklıdır.", "Ciddi sağlık sorunlarına yol açar ve hayatı tehdit edebilir.", "Türkiye'de 2025'te uyuşturucu nedeniyle hayatını kaybeden 557 kişinin 351'inde (%63) bonzaiye rastlandı."],
    src: [["https://nida.nih.gov/research-topics/synthetic-cannabinoids", "NIDA, Sentetik kannabinoidler"], ["https://www.narkotik.pol.tr/kurumlar/narkotik.pol.tr/Duyurular/Turkiye_Uyusturucu_Raporu_2026_.pdf", "Emniyet Genel Müdürlüğü, 2026 Türkiye Uyuşturucu Raporu"]] },
  { tr: "Kokain", en: "", sanilan: "Pahalı, kaliteli; kontrollü kullanılır.",
    gercek: ["Hangi yolla alınırsa alınsın zehirli miktarda emilebilir; kalp krizi, inme ve nöbete yol açarak ani can kaybına neden olabilir.", "Nadiren de olsa, ilk kullanımda bile can kaybı görülebilir.", "Kokain kullanımı inme riskini artırır."],
    src: [["https://nida.nih.gov/research-topics/cocaine", "NIDA, Kokain"]] },
  { tr: "Metamfetamin", en: "", sanilan: "Ders çalışırken ya da uyanık kalmak için işe yarar.",
    gercek: ["Laboratuvarda üretilen, bağımlılık yapma potansiyeli yüksek bir uyarıcıdır.", "Kısa vadede paranoya, kalp ritim bozukluğu, inme ve can kaybı; uzun vadede kalp yetmezliği, olmayan şeyleri görme/duyma (psikoz) ve diş kaybı görülür.", "Türkiye'de 2025'te uyuşturucu nedeniyle hayatını kaybeden 557 kişinin 156'sında (%28) metamfetamine rastlandı."],
    src: [["https://nida.nih.gov/research-topics/methamphetamine", "NIDA, Metamfetamin"], ["https://www.narkotik.pol.tr/kurumlar/narkotik.pol.tr/Duyurular/Turkiye_Uyusturucu_Raporu_2026_.pdf", "Emniyet Genel Müdürlüğü, 2026 Türkiye Uyuşturucu Raporu"]] },
  { tr: "Eroin ve diğer opioidler", en: "Fentanil dahil", sanilan: "Bir kere denemekle bağımlı olunmaz.",
    gercek: ["Opioidler dünyada uyuşturucuya bağlı can kayıplarının yaklaşık üçte ikisinden sorumlu; en çok can kaybına yol açan madde grubu.", "Beynin solunumu düzenleyen bölümünü etkilerler. Aşırı doz belirtileri: iğne ucu gibi küçülmüş göz bebekleri, bilinç kaybı ve nefes almada zorluk.", "Fentanil başka maddelere karıştırılabiliyor; testte fentanil çıkan birçok kişi onu aldığını bilmiyor."],
    src: [["https://www.who.int/news-room/fact-sheets/detail/opioid-overdose", "DSÖ, Opioid aşırı dozu"], ["https://halksagligi.hacettepe.edu.tr/duyurular/halkayonelik/uyusturucumucadele2026.pdf", "Hacettepe Halk Sağlığı, UNODC 2025 özeti"]] },
];
module.exports.M = M;

// Ruh sağlığı kartları: yaygın sorunlar. Her satır DSÖ ya da NHS kaynağına dayanır; alıntılar gerçek kişilere ait değildir.
const R = [
 {
  "tr": "Kaygı bozuklukları",
  "en": "Anxiety disorders",
  "d": "Herkes zaman zaman kaygılanır. Kaygı bozukluğunda korku ve endişe çok yoğundur, kontrol edilemez, aylarca sürer ve günlük hayatı engeller. Yaygın kaygı, panik bozukluk, sosyal kaygı ve fobiler bu gruptadır. Dünyada en sık görülen ruhsal sorundur ve çoğu zaman çocukluk ya da ergenlikte başlar.",
  "s": "Odaklanamamak, karar verememek, gerginlik, huzursuzluk, sinirlilik, bulantı, çarpıntı, terleme, titreme, uykusuzluk, kötü bir şey olacakmış hissi ve kaygı veren durumlardan kaçmak.",
  "q": "“Sınav, sağlık, ailem… Bir endişe bitince diğeri başlıyor. Kafamın içini susturamıyorum.”",
  "t": "Psikolojik tedavi çok etkilidir; yaşa ve şiddete göre ilaç da düşünülebilir. Buna rağmen dünyada kaygı bozukluğu olan her 4 kişiden yalnızca 1'i tedavi alıyor.",
  "src": [
   [
    "https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders",
    "DSÖ, Kaygı bozuklukları"
   ]
  ]
 },
 {
  "tr": "Depresyon",
  "en": "Depression",
  "d": "Sıradan bir üzüntü değildir. En az iki haftadır, neredeyse her gün ve günün çoğunda süren çökkünlük, boşluk ya da sinirlilik ya da hiçbir şeyden keyif alamamaktır.",
  "s": "Dikkat dağınıklığı, aşırı suçluluk ve değersizlik, gelecekten umutsuzluk, ölüm ya da hayatına son verme düşünceleri, uyku ve iştah değişiklikleri, sürekli yorgunluk.",
  "q": "“Yataktan kalkmak bile dağa tırmanmak gibi. Aslında üzgün de değilim; hiçbir şey hissetmiyorum.”",
  "t": "Psikolojik tedavi etkilidir; yaşa ve şiddete göre ilaç da düşünülebilir. Hayatına son vermeyi düşünüyorsan bu bölümün ilk başlığına bak.",
  "src": [
   [
    "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
    "DSÖ, Ruhsal bozukluklar"
   ],
   [
    "https://www.who.int/news-room/fact-sheets/detail/depression",
    "DSÖ, Depresyon"
   ]
  ]
 },
 {
  "tr": "Bipolar bozukluk",
  "en": "Bipolar disorder",
  "d": "Depresyon dönemleriyle aşırı yükselmiş ruh hâli (mani) dönemleri arasında gidip gelmektir. Bu dönemler genellikle günler ya da haftalar sürer; arada belirtisiz dönemler olabilir. Gün içinde modunun değişmesi bipolar bozukluk demek değildir.",
  "s": "Yükselme döneminde: aşırı mutluluk ya da öfke, çok fazla enerji, uykuya ihtiyaç duymamak, hızlı konuşmak, düşüncelerin yarışması, aşırı özgüven, düşünmeden para harcamak ya da riskli davranmak. Çöküş döneminde: depresyon belirtileri.",
  "q": "“Üç gün neredeyse hiç uyumadım ama kendimi dünyanın en güçlü insanı gibi hissettim. Sonra haftalarca yataktan çıkamadım.”",
  "t": "İlaç, hastalığı tanımaya yönelik eğitim ve sosyal destekle kontrol altına alınır. Tedaviye düzenli devam etmek önemlidir.",
  "src": [
   [
    "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
    "DSÖ, Ruhsal bozukluklar"
   ],
   [
    "https://www.nhs.uk/mental-health/conditions/bipolar-disorder/overview/",
    "NHS, Bipolar bozukluk"
   ]
  ]
 },
 {
  "tr": "Obsesif kompulsif bozukluk (OKB)",
  "en": "Obsessive compulsive disorder (OCD)",
  "d": "İstemediği hâlde tekrar tekrar gelen rahatsız edici düşünceler (obsesyon) ve bu sıkıntıyı kısa süre hafifletmek için yapılan tekrarlayan davranışlardır (kompulsiyon). Düzenli ya da titiz olmak OKB değildir. Çoğu zaman ergenlikte ya da genç yetişkinlikte başlar.",
  "s": "Kapıyı ya da ocağı defalarca kontrol etmek, durmadan el yıkamak, saymak, belli bir sırayla yapmadan rahat edememek; bunların saatler alması ve sıkıntı vermesi.",
  "q": "“Ocağı kapattığımı biliyorum ama emin olmadan çıkamıyorum. Beşinci kez kontrol ediyorum, içim yine rahat etmiyor.”",
  "t": "Konuşma terapisi ve gerekirse ilaçla kontrol altına alınır; tedavisiz genellikle düzelmez. OKB'nin olması “deli” olduğun anlamına gelmez ve senin suçun değildir.",
  "src": [
   [
    "https://www.nhs.uk/mental-health/conditions/obsessive-compulsive-disorder-ocd/overview/",
    "NHS, OKB"
   ]
  ]
 },
 {
  "tr": "Dikkat eksikliği ve hiperaktivite bozukluğu (DEHB)",
  "en": "ADHD",
  "d": "Dikkatsizlik ve/veya aşırı hareketlilik ile dürtüselliktir. Belirtiler genellikle 12 yaşından önce başlar ve okulu, işi ya da ilişkileri belirgin şekilde etkiler. Kızlarda dikkatsizlik ön planda olduğu için daha geç fark edilebilir.",
  "s": "Kolay dağılmak, söyleneni dinleyememek, gündelik işleri unutmak; kıpır kıpır olmak, yerinde duramamak, sırasını bekleyememek, sözü kesmek. Yorgunluk, kaygı ve stres de benzer belirtiler verebilir.",
  "q": "“Ders çalışmaya oturuyorum, yirmi dakika sonra kendimi başka üç işe başlamış buluyorum. Tembel değilim ama kimse buna inanmıyor.”",
  "t": "Tanı için uzman değerlendirmesi gerekir. Destek ve davranışsal yöntemler, bazı durumlarda ilaç kullanılır.",
  "src": [
   [
    "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/symptoms/",
    "NHS, DEHB"
   ],
   [
    "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
    "DSÖ, Ruhsal bozukluklar"
   ]
  ]
 },
 {
  "tr": "Travma sonrası stres bozukluğu (TSSB)",
  "en": "PTSD",
  "d": "Çok korkutucu ya da sarsıcı bir olaydan sonra gelişebilir: saldırı, şiddet, kaza, deprem gibi. Belirtiler hemen ya da aylar, hatta yıllar sonra başlayabilir.",
  "s": "Olayı yeniden yaşıyor gibi olmak (canlanan anılar, kâbuslar), olayı hatırlatan yer ve kişilerden kaçmak, sürekli tehlike beklemek, irkilmek, uykusuzluk, sinirlilik, fiziksel nedeni bulunmayan ağrılar.",
  "q": "“Bir kapı çarptığında bir anda o geceye dönüyorum. Herkes çoktan unuttuğumu sanıyor.”",
  "t": "Etkili psikolojik tedavisi var; gerekirse ilaç da kullanılır.",
  "src": [
   [
    "https://www.who.int/news-room/fact-sheets/detail/mental-disorders",
    "DSÖ, Ruhsal bozukluklar"
   ],
   [
    "https://www.nhs.uk/mental-health/conditions/post-traumatic-stress-disorder-ptsd/overview/",
    "NHS, TSSB"
   ]
  ]
 },
 {
  "tr": "Şizofreni ve psikoz",
  "en": "Schizophrenia and psychosis",
  "d": "Gerçekliği algılamayı ve davranışları etkiler. Bölünmüş kişilik değildir ve genellikle kişiyi şiddete yatkın yapmaz. Dünyada yaklaşık her 300 kişiden birinde görülür.",
  "s": "Başkalarının duymadığı sesleri duymak ya da olmayan şeyleri görmek, kanıt olsa da değişmeyen inançlar, düşüncelerin ve konuşmanın karışması, içe kapanma, duyguların azalması.",
  "q": "“Herkesin beni izlediğinden ve düşüncelerimi duyduğundan emindim. Sonradan bunun hastalığın bir parçası olduğunu anladım.”",
  "t": "İlaç, hastalık eğitimi, aile desteği ve rehabilitasyonla tedavi edilir. Hastaların en az üçte biri tamamen iyileşir; erken tedavi önemlidir.",
  "src": [
   [
    "https://www.who.int/news-room/fact-sheets/detail/schizophrenia",
    "DSÖ, Şizofreni"
   ],
   [
    "https://www.nhs.uk/mental-health/conditions/schizophrenia/overview/",
    "NHS, Şizofreni"
   ]
  ]
 }
];
module.exports.R = R;
