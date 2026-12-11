import { DimensionMeta, InventoryItem, SectionMeta } from '../types/inventory';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'ilgi',
    sessionNumber: 1,
    title: 'İlgi Alanları',
    childIntroTitle: '1. Oturum: Neleri Keşfetmek Hoşuna Gider?',
    childIntroText:
      'Burada doğru ya da yanlış cevap yok. Sadece günlük hayatında ve boş zamanlarında yapmaktan keyif aldığın şeyleri işaretleyeceksin. Henüz denemediğin bir şey varsa "Henüz denemedim" seçeneğini gönül rahatlığıyla seçebilirsin.',
    parentIntroTitle: '1. Oturum: Çocuğunuzun İlgi Alanları',
    parentIntroText:
      'Bu bölümde çocuğunuzun günlük yaşamda, boş zamanlarında ve oyun/etkinlik tercihlerinde kendiliğinden nelere yöneldiğini gözlemlerinize dayanarak işaretleyin. Gözlemlemediğiniz alanlar için özel seçeneği kullanabilirsiniz.',
    accentColor: 'violet',
  },
  {
    id: 'beceri',
    sessionNumber: 2,
    title: 'Beceri Algısı',
    childIntroTitle: '2. Oturum: Neleri Yaparken Kendini Rahat Hissedersin?',
    childIntroText:
      'Bu bölümde şu an kendini hangi etkinliklerde daha rahat veya pratik hissettiğini merak ediyoruz. Zamanla ve deneyerek her beceri gelişebilir; şu anki düşünceni işaretlemen yeterli.',
    parentIntroTitle: '2. Oturum: Gözlemlenen Beceri Alanları',
    parentIntroText:
      'Çocuğunuzun günlük görevlerde, grup çalışmalarında veya bireysel uğraşlarda nasıl adımlar attığını gözlemlerinize göre değerlendirin. Bu puanlar kesin bir yetenek ölçümü değil, gelişime açık bir farkındalık özeti sunar.',
    accentColor: 'orange',
  },
  {
    id: 'deger',
    sessionNumber: 3,
    title: 'Değerler',
    childIntroTitle: '3. Oturum: Senin İçin Neler Önemlidir?',
    childIntroText:
      'Son bölümde arkadaşlarınla oynarken, bir grup işinde çalışırken veya karar verirken senin için nelerin önemli olduğunu paylaşmanı istiyoruz. Kendine en yakın gelen seçeneği işaretle.',
    parentIntroTitle: '3. Oturum: Çocuğunuzun Önemsediği Değerler',
    parentIntroText:
      'Çocuğunuzun günlük davranışlarında, arkadaş ilişkilerinde ve karşılaştığı durumlarda neleri önceliklendirdiğini gözlemlediğiniz sıklığa göre değerlendirin.',
    accentColor: 'emerald',
  },
];

export const DIMENSIONS: DimensionMeta[] = [
  // A) İLGİ ENVANTERİ (6 alt boyut)
  {
    id: 'doga_yasam',
    section: 'ilgi',
    name: 'Doğa ve Yaşam',
    shortName: 'Doğa ve Yaşam',
    description: 'Canlıları, bitkileri, hayvanları ve doğadaki olayları gözlemlemeye yönelik merak.',
    positiveExplorationNote:
      'Doğadaki canlıları, mevsim değişimlerini ve açık havada gözlem yapmayı keşfetmek hoşuna gidiyor olabilir.',
    unexploredFraming:
      'Doğa gözlemleri henüz günlük rutininin parçası olmamış olabilir; küçük bir saksı bitkisiyle başlamak bile yeni bir merak uyandırabilir.',
    homeActivities: [
      'Balkonda veya mutfak penceresinde fasulye, fesleğen ya da sukulent yetiştirip büyüme günlüğü tutun.',
      'Hafta sonu parkta veya yürüyüş yolunda 5 farklı yaprak ya da böcek türü fotoğraflayıp özelliklerini inceleyin.',
    ],
    colorHex: '#059669',
  },
  {
    id: 'teknoloji_sistemler',
    section: 'ilgi',
    name: 'Teknoloji ve Sistemler',
    shortName: 'Teknoloji',
    description: 'Cihazların çalışma düzeni, dijital üretim, algoritmik oyunlar ve basit mekanizmalara ilgi.',
    positiveExplorationNote:
      'Cihazların nasıl çalıştığını çözmek, dijital içerikler üretmek veya mekanik düzeneklerle uğraşmak ilgini çekiyor olabilir.',
    unexploredFraming:
      'Teknoloji ve mekanik düzeneklerle üretme deneyimi henüz karşına çıkmamış olabilir; basit bir blok kodlama etkinliğiyle tanışabilirsin.',
    homeActivities: [
      'Birlikte ücretsiz bir görsel blok kodlama platformunda 15 dakikalık mini bir animasyon veya labirent oyunu kurgulayın.',
      'Evdeki bozulmuş basit bir el feneri ya da eski bir oyuncağın içindeki parçaların nasıl bağlandığını birlikte inceleyin.',
    ],
    colorHex: '#7C3AED',
  },
  {
    id: 'tasarim_uretim',
    section: 'ilgi',
    name: 'Tasarım ve Üretim',
    shortName: 'Tasarım ve Üretim',
    description: 'Çizim, maket, el işi ve kendi hayal gücünden yeni nesneler ortaya koyma isteği.',
    positiveExplorationNote:
      'Renklerle, şekillerle ve malzemelerle uğraşarak kendi fikrini somut bir ürüne dönüştürmekten keyif alıyor olabilirsin.',
    unexploredFraming:
      'El işi ve tasarım etkinlikleri için henüz yeterince zaman ayırma fırsatın olmamış olabilir; atık kutularla küçük bir deneme yapabilirsin.',
    homeActivities: [
      'Evdeki karton kutular, şişe kapakları ve renkli kâğıtlarla kalemlik ya da hayali bir oda maketi yapın.',
      'Birlikte sevdiğiniz bir kitabın kapağını sıfırdan yeniden tasarlayıp çizin.',
    ],
    colorHex: '#EA580C',
  },
  {
    id: 'ifade_iletisim',
    section: 'ilgi',
    name: 'İfade ve İletişim',
    shortName: 'İfade ve İletişim',
    description: 'Hikâye yazma, okuma, düşüncelerini sözle veya canlandırmayla paylaşma hevesi.',
    positiveExplorationNote:
      'Kelimelerle oynamak, hikâyeler kurmak veya öğrendiklerini başkalarına anlatmak senin için keyifli bir keşif alanı olabilir.',
    unexploredFraming:
      'Sözlü veya yazılı anlatım etkinliklerini henüz yeterince denememiş olabilirsin; sevdiğin bir filmi anlatmakla başlayabilirsin.',
    homeActivities: [
      'Akşam yemeğinden sonra sırayla her birinizin 3 cümle eklediği ortak bir aile hikâyesi uydurun.',
      'Sevdiğiniz bir konu hakkında 2 dakikalık mini bir radyo yayını veya podcast kaydı provası yapın.',
    ],
    colorHex: '#9333EA',
  },
  {
    id: 'sosyal_yardim',
    section: 'ilgi',
    name: 'Sosyal ve Yardım Odaklı Etkinlikler',
    shortName: 'Sosyal Etkinlikler',
    description: 'Grup oyunları, etkinlik düzenleme, arkadaşlara destek olma ve birlikte hareket etme.',
    positiveExplorationNote:
      'İnsanları bir araya getirmek, oyunlar düzenlemek ve çevrendekilere destek olmak seni mutlu ediyor olabilir.',
    unexploredFraming:
      'Grup organizasyonlarında görev alma deneyimin henüz az olabilir; aile içi küçük bir etkinlik planlamak harika bir başlangıçtır.',
    homeActivities: [
      'Hafta sonu aile oyun gecesinin kurallarını, puan tablosunu ve ikram düzenini çocuğunuzla birlikte planlayın.',
      'Mahalledeki veya okuldaki bir paylaşım/kitap toplama fikri için küçük bir afiş ve liste hazırlayın.',
    ],
    colorHex: '#10B981',
  },
  {
    id: 'arastirma_analiz',
    section: 'ilgi',
    name: 'Araştırma ve Analiz',
    shortName: 'Araştırma ve Analiz',
    description: 'Deney yapma, bulmaca çözme, neden-sonuç ilişkilerini kurcalama ve karşılaştırma merakı.',
    positiveExplorationNote:
      'Olayların arkasındaki nedenleri sormak, denemeler yapmak ve ipuçlarını birleştirmek hoşuna gidiyor olabilir.',
    unexploredFraming:
      'Deneysel ve merak odaklı mini araştırmaları henüz deneme fırsatı bulamamış olabilirsin.',
    homeActivities: [
      'Mutfakta sirke-karbonat ya da buzun farklı kaplardaki erime süresi gibi güvenli, basit bir gözlem deneyi yapın.',
      'Birlikte zekâ bulmacaları veya günlük hayattan "Neden böyle oluyor?" soruları üzerine 10 dakikalık araştırma yapın.',
    ],
    colorHex: '#F97316',
  },

  // B) BECERİ ENVANTERİ (6 alt boyut)
  {
    id: 'sozel_dil',
    section: 'beceri',
    name: 'Sözel ve Dil Becerisi',
    shortName: 'Sözel ve Dil',
    description: 'Duygu ve düşünceleri anlaşılır cümlelerle aktarma, okuduğunu kavrama ve anlatım akıcılığı.',
    positiveExplorationNote:
      'Düşüncelerini anlaşılır biçimde aktarma ve okuduklarından anlam çıkarma konusunda kendini rahat hissediyor olabilirsin.',
    unexploredFraming:
      'Sözel anlatım becerin henüz yeterince pratik yapmadığın alanlardan biri olabilir; sesli okuma ve sohbetlerle kolayca gelişir.',
    homeActivities: [
      'Birlikte okuduğunuz kısa bir öykünün sonunu farklı bir şekilde yeniden kurgulayıp birbirinize anlatın.',
      'Gün içinde en ilginç bulduğu bir olayı 3 net cümleyle özetleme oyunu oynayın.',
    ],
    colorHex: '#7C3AED',
  },
  {
    id: 'mantiksal_sayisal',
    section: 'beceri',
    name: 'Mantıksal ve Sayısal Beceri',
    shortName: 'Mantıksal-Sayısal',
    description: 'Sayılarla işlem yapma, örüntü fark etme, adım adım akıl yürütme ve problem çözme.',
    positiveExplorationNote:
      'Sayısal ilişkileri kurma, adımları sıraya koyma ve mantık yürütme çalışmalarında kendini güvende hissediyor olabilirsin.',
    unexploredFraming:
      'Sayısal ve mantıksal etkinlikleri günlük oyunların içine katmak bu alandaki öz güveni doğal biçimde artırabilir.',
    homeActivities: [
      'Market alışverişinde iki farklı ürün paketinin fiyatını ve gramajını birlikte karşılaştırıp hesaplayın.',
      'Strateji gerektiren kutu oyunları, sudoku veya tangram bulmacaları için haftalık 20 dakika ayırın.',
    ],
    colorHex: '#EA580C',
  },
  {
    id: 'gorsel_uzamsal',
    section: 'beceri',
    name: 'Görsel ve Uzamsal Beceri',
    shortName: 'Görsel-Uzamsal',
    description: 'Şekilleri zihinde canlandırma, harita/yön okuma, renk ve yerleşim uyumunu fark etme.',
    positiveExplorationNote:
      'Şekilleri, yönleri ve görsel ayrıntıları zihninde kolayca canlandırabildiğini düşünüyor olabilirsin.',
    unexploredFraming:
      'Görsel-uzamsal etkinlikler henüz az deneyimlenmiş olabilir; yapbozlar ve kroki çizimleri bu alanı çok eğlenceli kılar.',
    homeActivities: [
      'Odanın veya evin küçük bir kuş bakışı krokisini çıkarıp eşyaların yerini kâğıt üzerinde yeniden düzenlemeyi deneyin.',
      'Origami veya üç boyutlu kâğıt katlama modellerini adım adım görsellerden takip ederek oluşturun.',
    ],
    colorHex: '#059669',
  },
  {
    id: 'uygulamali_el',
    section: 'beceri',
    name: 'Uygulamalı ve El Becerisi',
    shortName: 'El Becerisi',
    description: 'Makas, yapıştırıcı, basit tamir araçları veya mutfak gereçlerini özenle kullanabilme.',
    positiveExplorationNote:
      'Ellerinle bir şeyleri birleştirmek, tamir etmek veya özenle şekillendirmek konusunda kendini pratik hissediyor olabilirsin.',
    unexploredFraming:
      'El aletleri ve uygulamalı işlerle uğraşmak için henüz fazla fırsat olmamış olabilir; güvenli mutfak ve tamir işleriyle başlayabilirsiniz.',
    homeActivities: [
      'Birlikte basit bir sandviç/kurabiye tarifi hazırlarken ölçme, karıştırma ve şekillendirme adımlarını paylaşın.',
      'Evdeki gevşemiş bir dolap kulpunu veya bisiklet aksesuarını gözetim altında birlikte sıkıp düzeltin.',
    ],
    colorHex: '#D97706',
  },
  {
    id: 'sosyal_isbirligi',
    section: 'beceri',
    name: 'Sosyal ve İş Birliği Becerisi',
    shortName: 'Sosyal İletişim',
    description: 'Karşısındakini dinleme, grup içinde uyum sağlama, anlaşmazlıkları sakin çözebilme.',
    positiveExplorationNote:
      'Arkadaşlarını dinlemek ve grup içinde uyumla çalışmak senin güçlü hissettiğin yanlarından biri olabilir.',
    unexploredFraming:
      'Grup içi iletişim ve uzlaşma becerileri birlikte oynanan takım oyunlarıyla adım adım güçlenebilir.',
    homeActivities: [
      'Ailece oynanan iş birliğine dayalı masa oyunlarında ortak strateji belirleme üzerine konuşun.',
      'Bir arkadaşla yaşanan küçük bir anlaşmazlıkta iki tarafın da kendini nasıl hissettiğini canlandırma oyunuyla değerlendirin.',
    ],
    colorHex: '#10B981',
  },
  {
    id: 'ozduzenleme_planlama',
    section: 'beceri',
    name: 'Öz Düzenleme ve Planlama Becerisi',
    shortName: 'Planlama',
    description: 'Zamanını düzenleme, başladığı işi sürdürme, malzemelerini derleyip toparlama.',
    positiveExplorationNote:
      'Yapacaklarını sıraya koymak ve başladığın bir işi takip etmek konusunda kendini düzenli hissediyor olabilirsin.',
    unexploredFraming:
      'Planlama ve zaman yönetimi alışkanlıkları henüz oturma aşamasında olabilir; görsel listeler büyük kolaylık sağlar.',
    homeActivities: [
      'Haftalık okul ve oyun zamanlarını gösteren renkli bir duvar planı ya da mıknatıslı kontrol listesi hazırlayın.',
      'Büyük bir ödevi veya projeyi 3 küçük parçaya bölüp her parçadan sonra kısa bir mola verin.',
    ],
    colorHex: '#6D28D9',
  },

  // C) DEĞER ENVANTERİ (7 alt boyut)
  {
    id: 'merak_ogrenme',
    section: 'deger',
    name: 'Merak ve Öğrenme',
    shortName: 'Merak ve Öğrenme',
    description: 'Yeni bilgiler öğrenmeye değer verme, soru sormaktan çekinmeme ve keşfetme arzusu.',
    positiveExplorationNote:
      'Yeni şeyler öğrenmek ve bilmediğin konuları kurcalamak senin için oldukça değerli görünüyor.',
    unexploredFraming:
      'Merak duygusunu besleyecek yeni konu başlıklarıyla karşılaşmak öğrenme heyecanını artırabilir.',
    homeActivities: [
      'Evde bir "Haftanın Merak Sorusu" kutusu oluşturup her hafta seçtiğiniz bir soruyu birlikte araştırın.',
      'Belgesel veya çocuk bilim dergilerinden kısa bir bölümü okuyup öğrendiğiniz en şaşırtıcı bilgiyi paylaşın.',
    ],
    colorHex: '#7C3AED',
  },
  {
    id: 'yardimseverlik_paylasim',
    section: 'deger',
    name: 'Yardımseverlik ve Paylaşım',
    shortName: 'Yardımseverlik',
    description: 'Başkalarının ihtiyacını fark etme, eşyalarını veya bilgisini paylaşmaya önem verme.',
    positiveExplorationNote:
      'Çevrendeki insanların ve canlıların iyiliğini gözetmek, paylaşmak senin için önemli bir değer olabilir.',
    unexploredFraming:
      'Paylaşım ve yardımlaşma fırsatlarını günlük yaşamda görünür kılmak bu değeri pekiştirebilir.',
    homeActivities: [
      'Artık kullanılmayan sağlam oyuncak veya kitapları birlikte ayırıp ihtiyaç duyulan bir yere ulaştırın.',
      'Mahalledeki sokak hayvanları için su kabı yenileme sorumluluğunu haftalık rutin hâline getirin.',
    ],
    colorHex: '#059669',
  },
  {
    id: 'sorumluluk_guvenilirlik',
    section: 'deger',
    name: 'Sorumluluk ve Güvenilirlik',
    shortName: 'Sorumluluk',
    description: 'Verdiği sözü tutma, üstlendiği görevi sahiplenme ve hatalarını dürüstçe kabul etme.',
    positiveExplorationNote:
      'Sözünün arkasında durmak ve üstlendiğin görevleri özenle tamamlamak senin için kıymetli olabilir.',
    unexploredFraming:
      'Küçük ve net ev sorumlulukları üstlenmek güven duygusunu adım adım geliştirebilir.',
    homeActivities: [
      'Çocuğunuzun tamamen kendi yöneteceği tek bir ev görevi (çiçek sulama, sofra kurma gibi) belirleyin.',
      'Verilen bir söz tutulduğunda sonucu birlikte kutlayıp neden güven verici olduğunu konuşun.',
    ],
    colorHex: '#EA580C',
  },
  {
    id: 'adalet_esitlik',
    section: 'deger',
    name: 'Adalet ve Eşitlik',
    shortName: 'Adalet ve Eşitlik',
    description: 'Oyunlarda ve ilişkilerde hakkaniyetli olma, sıraya uyma ve haksızlığa karşı duyarlılık.',
    positiveExplorationNote:
      'Herkese adil davranılması ve kuralların herkes için eşit işlemesi senin için çok önemli olabilir.',
    unexploredFraming:
      'Farklı bakış açılarını tartışmak hakkaniyet ve empati duygusunu güçlendirecektir.',
    homeActivities: [
      'Aile oyunlarında kuralların neden konulduğunu ve herkes için nasıl eşit uygulanacağını birlikte değerlendirin.',
      'Okuduğunuz bir hikâyedeki karakterlerin yerinde olsaydınız nasıl adil bir çözüm bulurdunuz diye sohbet edin.',
    ],
    colorHex: '#9333EA',
  },
  {
    id: 'ozgurluk_ozgunluk',
    section: 'deger',
    name: 'Özgürlük ve Özgünlük',
    shortName: 'Özgünlük',
    description: 'Kendi fikirlerini üretme, farklı çözümler deneme ve kendi tarzını ortaya koyma isteği.',
    positiveExplorationNote:
      'Kendi fikrini söylemek ve bir işi herkesle aynı şekilde değil kendi tarzınla denemek senin için değerli olabilir.',
    unexploredFraming:
      'Kendi kararlarını alabileceği güvenli seçimler sunmak özgün düşünmeyi destekler.',
    homeActivities: [
      'Ailece çıkılacak hafta sonu etkinliğinin rotasını çocuğunuzun kendi özgün fikirleriyle tasarlamasına izin verin.',
      'Aynı malzemelerle herkesin tamamen farklı bir figür yaptığı serbest üretim etkinliği düzenleyin.',
    ],
    colorHex: '#F97316',
  },
  {
    id: 'emek_sebat',
    section: 'deger',
    name: 'Emek ve Sebat',
    shortName: 'Emek ve Sebat',
    description: 'Zorlandığında hemen vazgeçmeme, sabırla tekrar deneme ve çabaya değer verme.',
    positiveExplorationNote:
      'İlk denemede olmasa bile sabırla çabalamaya devam etmek senin önem verdiğin bir duruş olabilir.',
    unexploredFraming:
      'Zorlayıcı ama eğlenceli küçük hedeflerle deneme-yanılmanın normal olduğunu görmek sebatı güçlendirir.',
    homeActivities: [
      'İlk seferde zor gelen bir yapboz ya da origami parçasını parçalara bölüp 3 gün üst üste 10 dakika deneyin.',
      'Kendi çocukluğunuzda hata yaparak öğrendiğiniz bir anıyı paylaşıp çabanın önemini konuşun.',
    ],
    colorHex: '#D97706',
  },
  {
    id: 'isbirligi_aidiyet',
    section: 'deger',
    name: 'İş Birliği ve Aidiyet',
    shortName: 'İş Birliği',
    description: 'Bir grubun parçası olmaktan mutluluk duyma, ortak başarıyı önemseme ve dayanışma.',
    positiveExplorationNote:
      'Bir takımın veya grubun parçası olarak birlikte başarmak senin için anlamlı görünüyor.',
    unexploredFraming:
      'Ortak hedefler içeren küçük grup etkinlikleri aidiyet ve takım ruhunu keyifle yaşatabilir.',
    homeActivities: [
      'Evde herkesin farklı bir parçasını üstlendiği ortak bir akşam yemeği veya balkon düzenlemesi yapın.',
      'Okul dışı bir takım oyunu, koro ya da kulüp etkinliğini birlikte inceleyip denemek isteyip istemediğini sorun.',
    ],
    colorHex: '#10B981',
  },
];

// Toplam 107 madde: İlgi 36 (6x6), Beceri 36 (6x6), Değer 35 (7x5)
export const INVENTORY_ITEMS: InventoryItem[] = [
  // =========================================================
  // A) İLGİ ENVANTERİ (36 madde)
  // =========================================================
  // 1. Doğa ve Yaşam (6 madde)
  {
    id: 'ilgi_doga_1',
    section: 'ilgi',
    dimensionId: 'doga_yasam',
    emoji: '🌱',
    childText: 'Bir bitkinin filizlenmesini veya büyümesini gün gün takip etmek hoşuna gider mi?',
    parentText: 'Çocuğunuzun saksı bitkilerinin büyümesini veya doğadaki canlıların gelişimini merakla takip ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_doga_2',
    section: 'ilgi',
    dimensionId: 'doga_yasam',
    emoji: '🦋',
    childText: 'Dışarıda yürürken gördüğün böcekleri, kuşları veya ağaç yapraklarını yakından incelemek ilgini çeker mi?',
    parentText: 'Çocuğunuzun açık havada yürürken kuşları, böcekleri veya bitki çeşitlerini dikkatle incelediğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_doga_3',
    section: 'ilgi',
    dimensionId: 'doga_yasam',
    emoji: '🐾',
    childText: 'Hayvanların nasıl yaşadığını ve neyle beslendiğini anlatan belgesel veya kitaplara vakit ayırmayı sever misin?',
    parentText: 'Çocuğunuzun hayvanların yaşam biçimlerini anlatan kitaplara, videolara veya belgesellere ilgi gösterdiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_doga_4',
    section: 'ilgi',
    dimensionId: 'doga_yasam',
    emoji: '🌦️',
    childText: 'Yağmurun, rüzgârın veya mevsimlerin nasıl oluştuğunu öğrenmek seni heyecanlandırır mı?',
    parentText: 'Çocuğunuzun hava olayları, mevsim değişimleri veya doğa döngüleri hakkında sorular sorduğunu gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_doga_5',
    section: 'ilgi',
    dimensionId: 'doga_yasam',
    emoji: '🪨',
    childText: 'Parkta veya deniz kenarında ilginç taşlar, deniz kabukları ya da yapraklar toplayıp incelemek hoşuna gider mi?',
    parentText: 'Çocuğunuzun doğa gezilerinde taş, kozalak, yaprak gibi doğal nesneler toplayıp incelemeye yöneldiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_doga_6',
    section: 'ilgi',
    dimensionId: 'doga_yasam',
    emoji: '🌍',
    childText: 'Çevreyi, ormanları veya suları korumak için yapılan etkinliklere katılmak ister misin?',
    parentText: 'Çocuğunuzun doğayı ve çevreyi koruma temalı etkinliklere veya geri dönüşüm uygulamalarına gönüllü ilgi gösterdiğini gözlemliyor musunuz?',
  },

  // 2. Teknoloji ve Sistemler (6 madde)
  {
    id: 'ilgi_tek_1',
    section: 'ilgi',
    dimensionId: 'teknoloji_sistemler',
    emoji: '⚙️',
    childText: 'Saat, oyuncak araba veya elektronik bir eşyanın içinde nasıl bir düzenek olduğunu merak eder misin?',
    parentText: 'Çocuğunuzun oyuncakların veya evdeki basit cihazların iç yapısını ve çalışma düzenini merak ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tek_2',
    section: 'ilgi',
    dimensionId: 'teknoloji_sistemler',
    emoji: '💻',
    childText: 'Bilgisayar veya tablette sadece oyun oynamak yerine yeni bir şey üretmeyi (sunum, video, basit kodlama) sever misin?',
    parentText: 'Çocuğunuzun dijital cihazları yalnızca tüketim için değil; içerik, tasarım veya basit kodlama üretmek amacıyla kullanmaya yöneldiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tek_3',
    section: 'ilgi',
    dimensionId: 'teknoloji_sistemler',
    emoji: '🤖',
    childText: 'Hareket eden basit mekanik oyuncaklar, devreler veya robotik setlerle uğraşmak ilgini çeker mi?',
    parentText: 'Çocuğunuzun hareketli mekanizmalar, basit elektrik devreleri veya robotik yapım setleriyle uğraşmaktan hoşlandığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tek_4',
    section: 'ilgi',
    dimensionId: 'teknoloji_sistemler',
    emoji: '🧩',
    childText: 'Bir uygulamanın ya da oyunun kurallarının nasıl oluşturulduğunu düşünmek hoşuna gider mi?',
    parentText: 'Çocuğunuzun dijital oyunların veya uygulamaların arka plandaki kurallarını ve mantığını sorguladığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tek_5',
    section: 'ilgi',
    dimensionId: 'teknoloji_sistemler',
    emoji: '🔧',
    childText: 'Çalışmayan basit bir aletin neden durduğunu bulmaya çalışmak seni heyecanlandırır mı?',
    parentText: 'Çocuğunuzun çalışmayan basit bir eşyanın sorununu anlamaya ve çözüm üretmeye heveslendiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tek_6',
    section: 'ilgi',
    dimensionId: 'teknoloji_sistemler',
    emoji: '📡',
    childText: 'Yeni çıkan teknolojik araçların özelliklerini karşılaştırmak veya incelemek ilgini çeker mi?',
    parentText: 'Çocuğunuzun günlük yaşamda kullanılan teknolojik araçların nasıl çalıştığını ve özelliklerini incelemekten keyif aldığını gözlemliyor musunuz?',
  },

  // 3. Tasarım ve Üretim (6 madde)
  {
    id: 'ilgi_tas_1',
    section: 'ilgi',
    dimensionId: 'tasarim_uretim',
    emoji: '🎨',
    childText: 'Boş zamanlarında bir şeyler çizmek, boyamak veya yeni bir şey üretmek hoşuna gider mi?',
    parentText: 'Çocuğunuzun boş zamanlarında çizim, tasarım veya el becerisi gerektiren etkinliklere kendiliğinden yöneldiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tas_2',
    section: 'ilgi',
    dimensionId: 'tasarim_uretim',
    emoji: '📦',
    childText: 'Karton kutular, kâğıtlar veya farklı malzemelerle maketler ve modeller yapmayı sever misin?',
    parentText: 'Çocuğunuzun karton, kâğıt veya geri dönüşüm malzemeleriyle üç boyutlu modeller ve maketler yapmaktan hoşlandığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tas_3',
    section: 'ilgi',
    dimensionId: 'tasarim_uretim',
    emoji: '✂️',
    childText: 'Kendi odan ya da defterlerin için süslemeler, kapaklar veya afişler tasarlamak ilgini çeker mi?',
    parentText: 'Çocuğunuzun defterlerini, eşyalarını veya yaşam alanını kendi tasarladığı çizim ve süslemelerle kişiselleştirdiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tas_4',
    section: 'ilgi',
    dimensionId: 'tasarim_uretim',
    emoji: '🧱',
    childText: 'Yapı blokları veya ahşap parçalarla aklındaki özgün şekilleri inşa etmek hoşuna gider mi?',
    parentText: 'Çocuğunuzun yapı oyuncakları veya bloklarla yönergeye bağlı kalmadan kendi özgün yapılarını kurguladığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tas_5',
    section: 'ilgi',
    dimensionId: 'tasarim_uretim',
    emoji: '🧵',
    childText: 'Kil, hamur, boncuk veya ip gibi malzemelerle ellerini kullanarak yeni eşyalar üretmek ister misin?',
    parentText: 'Çocuğunuzun oyun hamuru, kil, ip veya boncuk gibi dokunsal malzemelerle yeni ürünler ortaya koymayı sevdiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_tas_6',
    section: 'ilgi',
    dimensionId: 'tasarim_uretim',
    emoji: '🖼️',
    childText: 'Günlük kullandığın bir eşyanın daha kullanışlı ya da daha güzel görünmesi için fikirler üretir misin?',
    parentText: 'Çocuğunuzun çevresindeki eşyaların görünümünü veya kullanışlılığını geliştirmeye yönelik fikirler paylaştığını gözlemliyor musunuz?',
  },

  // 4. İfade ve İletişim (6 madde)
  {
    id: 'ilgi_ifa_1',
    section: 'ilgi',
    dimensionId: 'ifade_iletisim',
    emoji: '📖',
    childText: 'Kendi hayal dünyandan kısa hikâyeler, şiirler veya günlük yazıları yazmak hoşuna gider mi?',
    parentText: 'Çocuğunuzun kendi kurguladığı hikâyeleri, kısa metinleri veya günlük gözlemlerini yazıya dökmekten keyif aldığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ifa_2',
    section: 'ilgi',
    dimensionId: 'ifade_iletisim',
    emoji: '📚',
    childText: 'Farklı türde kitaplar veya dergiler okuyup okudukların hakkında sohbet etmeyi sever misin?',
    parentText: 'Çocuğunuzun kitap veya dergi okuduktan sonra içeriği başkalarıyla konuşmaktan ve paylaşmaktan hoşlandığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ifa_3',
    section: 'ilgi',
    dimensionId: 'ifade_iletisim',
    emoji: '🎤',
    childText: 'Öğrendiğin ilginç bir konuyu sınıfta ya da evde başkalarına anlatmak seni heyecanlandırır mı?',
    parentText: 'Çocuğunuzun öğrendiği yeni bir konuyu evde veya arkadaş ortamında hevesle anlattığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ifa_4',
    section: 'ilgi',
    dimensionId: 'ifade_iletisim',
    emoji: '🎭',
    childText: 'Bir hikâyedeki karakterleri seslendirerek veya canlandırarak oynamak ilgini çeker mi?',
    parentText: 'Çocuğunuzun farklı ses tonları kullanarak canlandırma, taklit veya küçük sahne oyunları oynamaktan hoşlandığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ifa_5',
    section: 'ilgi',
    dimensionId: 'ifade_iletisim',
    emoji: '🗣️',
    childText: 'Yeni kelimeler öğrenmek, bilmeceler veya kelime oyunları oynamak hoşuna gider mi?',
    parentText: 'Çocuğunuzun kelime oyunlarına, deyimlere veya yeni sözcükler keşfetmeye ilgi duyduğunu gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ifa_6',
    section: 'ilgi',
    dimensionId: 'ifade_iletisim',
    emoji: '🎙️',
    childText: 'Bir konuyu araştırıp kısa bir sunum, poster veya ses kaydı hazırlamak ister misin?',
    parentText: 'Çocuğunuzun bir konuyu başkalarına aktarmak için sunum, pano veya anlatım materyali hazırlamaya istekli olduğunu gözlemliyor musunuz?',
  },

  // 5. Sosyal ve Yardım Odaklı Etkinlikler (6 madde)
  {
    id: 'ilgi_sos_1',
    section: 'ilgi',
    dimensionId: 'sosyal_yardim',
    emoji: '🤝',
    childText: 'Bir etkinliği tek başına yapmak yerine arkadaşlarınla grup hâlinde yapmayı daha çok sever misin?',
    parentText: 'Çocuğunuzun oyunları ve etkinlikleri tek başına yerine arkadaşlarıyla grup içinde yapmayı tercih ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_sos_2',
    section: 'ilgi',
    dimensionId: 'sosyal_yardim',
    emoji: '🎉',
    childText: 'Sınıf veya aile içinde oynanacak bir oyunu, geziyi ya da kutlamayı planlamak hoşuna gider mi?',
    parentText: 'Çocuğunuzun aile veya arkadaş buluşmalarında oyunları ve etkinlik akışını düzenlemeye hevesli olduğunu gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_sos_3',
    section: 'ilgi',
    dimensionId: 'sosyal_yardim',
    emoji: '💛',
    childText: 'Bir arkadaşın zorlandığında ya da üzgün göründüğünde onun yanında olup destek olmayı ister misin?',
    parentText: 'Çocuğunuzun bir arkadaşı veya kardeşi zorlandığında kendiliğinden destek olmaya yöneldiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_sos_4',
    section: 'ilgi',
    dimensionId: 'sosyal_yardim',
    emoji: '🧩',
    childText: 'Yeni tanıştığın kişilerin oyuna veya gruba katılmasına yardımcı olmak seni mutlu eder mi?',
    parentText: 'Çocuğunuzun yeni bir ortama giren arkadaşlarının gruba uyum sağlamasına yardımcı olmaya çalıştığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_sos_5',
    section: 'ilgi',
    dimensionId: 'sosyal_yardim',
    emoji: '📦',
    childText: 'İhtiyaç sahipleri veya sokak hayvanları için yapılan dayanışma çalışmalarına katılmak ilgini çeker mi?',
    parentText: 'Çocuğunuzun paylaşım, bağış veya sokak hayvanlarına destek gibi sosyal dayanışma etkinliklerine ilgi gösterdiğini gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_sos_6',
    section: 'ilgi',
    dimensionId: 'sosyal_yardim',
    emoji: '🧭',
    childText: 'Bir grup oyununda herkesin sırasını ve görevini hatırlatan kişi olmak hoşuna gider mi?',
    parentText: 'Çocuğunuzun grup etkinliklerinde görev paylaşımını ve koordinasyonu üstlenmekten keyif aldığını gözlemliyor musunuz?',
  },

  // 6. Araştırma ve Analiz (6 madde)
  {
    id: 'ilgi_ara_1',
    section: 'ilgi',
    dimensionId: 'arastirma_analiz',
    emoji: '🔍',
    childText: 'Günlük hayatta karşılaştığın olayların "neden" ve "nasıl" olduğunu araştırmak hoşuna gider mi?',
    parentText: 'Çocuğunuzun günlük hayattaki olayların nedenlerini ve işleyişini araştırıp öğrenmeye meraklı olduğunu gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ara_2',
    section: 'ilgi',
    dimensionId: 'arastirma_analiz',
    emoji: '🧪',
    childText: 'Evde veya okulda güvenli malzemelerle küçük denemeler ve gözlemler yapmak ilgini çeker mi?',
    parentText: 'Çocuğunuzun basit malzemelerle deneyler veya merak ettiği konularda gözlem çalışmaları yapmaktan hoşlandığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ara_3',
    section: 'ilgi',
    dimensionId: 'arastirma_analiz',
    emoji: '🧠',
    childText: 'Dedektiflik oyunları, şifre çözme etkinlikleri veya mantık bulmacalarıyla uğraşmayı sever misin?',
    parentText: 'Çocuğunuzun ipucu birleştirme, şifre çözme veya zekâ bulmacaları gibi etkinliklere zaman ayırdığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ara_4',
    section: 'ilgi',
    dimensionId: 'arastirma_analiz',
    emoji: '📊',
    childText: 'Bilgileri, nesneleri veya topladığın şeyleri özelliklerine göre gruplara ayırmak hoşuna gider mi?',
    parentText: 'Çocuğunuzun nesneleri, bilgileri veya koleksiyonlarını benzerlik ve farklarına göre sınıflandırmaktan hoşlandığını gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ara_5',
    section: 'ilgi',
    dimensionId: 'arastirma_analiz',
    emoji: '❓',
    childText: 'Merak ettiğin bir sorunun cevabını bulana kadar farklı kaynaklara bakmak seni heyecanlandırır mı?',
    parentText: 'Çocuğunuzun aklına takılan bir sorunun cevabını bulmak için kitaplara veya güvenilir kaynaklara başvurduğunu gözlemliyor musunuz?',
  },
  {
    id: 'ilgi_ara_6',
    section: 'ilgi',
    dimensionId: 'arastirma_analiz',
    emoji: '⚖️',
    childText: 'İki farklı bilginin veya yöntemin hangisinin daha iyi çalıştığını karşılaştırmak ilgini çeker mi?',
    parentText: 'Çocuğunuzun farklı seçenekleri veya yöntemleri karşılaştırarak hangisinin daha verimli olduğunu incelediğini gözlemliyor musunuz?',
  },

  // =========================================================
  // B) BECERİ ENVANTERİ (36 madde)
  // =========================================================
  // 7. Sözel ve Dil Becerisi (6 madde)
  {
    id: 'bec_soz_1',
    section: 'beceri',
    dimensionId: 'sozel_dil',
    emoji: '💬',
    childText: 'Aklındaki bir fikri veya yaşadığın bir olayı başkalarının kolayca anlayacağı şekilde anlatabiliyor musun?',
    parentText: 'Çocuğunuzun yaşadığı bir olayı veya düşüncesini başı sonu belli, anlaşılır cümlelerle aktarabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_soz_2',
    section: 'beceri',
    dimensionId: 'sozel_dil',
    emoji: '📘',
    childText: 'Okuduğun bir metnin veya hikâyenin ana fikrini kısa cümlelerle özetleyebiliyor musun?',
    parentText: 'Çocuğunuzun okuduğu bir metnin veya dinlediği bir anlatımın temel noktasını özetleyebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_soz_3',
    section: 'beceri',
    dimensionId: 'sozel_dil',
    emoji: '✍️',
    childText: 'Duygu ve düşüncelerini yazıya dökerken uygun kelimeleri seçmekte kendini rahat hissediyor musun?',
    parentText: 'Çocuğunuzun yazılı anlatımlarda düşüncelerini uygun sözcüklerle ve akıcı biçimde ifade edebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_soz_4',
    section: 'beceri',
    dimensionId: 'sozel_dil',
    emoji: '🎙️',
    childText: 'Bir arkadaş grubunun veya sınıfın önünde konuşurken söylemek istediklerini toparlayabiliyor musun?',
    parentText: 'Çocuğunuzun bir topluluk veya arkadaş grubu önünde konuşurken kendini net biçimde ifade edebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_soz_5',
    section: 'beceri',
    dimensionId: 'sozel_dil',
    emoji: '🔤',
    childText: 'Yeni duyduğun kelimelerin anlamını cümlenin gidişatından tahmin edebiliyor musun?',
    parentText: 'Çocuğunuzun metin içinde karşılaştığı yeni sözcüklerin anlamını bağlamdan çıkarabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_soz_6',
    section: 'beceri',
    dimensionId: 'sozel_dil',
    emoji: '📝',
    childText: 'Bir oyunun kurallarını hiç bilmeyen bir arkadaşına adım adım açıklayabiliyor musun?',
    parentText: 'Çocuğunuzun bir oyunun veya etkinliğin kurallarını karşısındaki kişiye açık ve anlaşılır şekilde tarif edebildiğini gözlemliyor musunuz?',
  },

  // 8. Mantıksal ve Sayısal Beceri (6 madde)
  {
    id: 'bec_man_1',
    section: 'beceri',
    dimensionId: 'mantiksal_sayisal',
    emoji: '🔢',
    childText: 'Günlük hayattaki küçük hesaplamaları (alışveriş tutarı, saat farkı gibi) zihninden yapabiliyor musun?',
    parentText: 'Çocuğunuzun günlük yaşamda süre, miktar veya alışveriş hesaplamalarını rahatlıkla yapabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_man_2',
    section: 'beceri',
    dimensionId: 'mantiksal_sayisal',
    emoji: '🔄',
    childText: 'Sayılar veya şekiller arasındaki tekrar eden düzeni (örüntüyü) hızlıca fark edebiliyor musun?',
    parentText: 'Çocuğunuzun sayılar, şekiller veya olaylar arasındaki düzenli örüntüleri kolayca yakalayabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_man_3',
    section: 'beceri',
    dimensionId: 'mantiksal_sayisal',
    emoji: '🧮',
    childText: 'Bir problemle karşılaştığında adım adım yol izleyerek çözüme ulaşabiliyor musun?',
    parentText: 'Çocuğunuzun bir soru veya problem karşısında rastgele denemek yerine mantıklı adımlar kurarak ilerlediğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_man_4',
    section: 'beceri',
    dimensionId: 'mantiksal_sayisal',
    emoji: '♟️',
    childText: 'Strateji oyunlarında birkaç hamle sonrasını düşünerek karar verebiliyor musun?',
    parentText: 'Çocuğunuzun zekâ ve strateji oyunlarında sonraki adımları öngörerek hamle yaptığını gözlemliyor musunuz?',
  },
  {
    id: 'bec_man_5',
    section: 'beceri',
    dimensionId: 'mantiksal_sayisal',
    emoji: '📈',
    childText: 'Tablo veya grafik şeklinde gösterilen basit bilgileri okuyup yorumlayabiliyor musun?',
    parentText: 'Çocuğunuzun basit tablo, liste veya grafiklerdeki sayısal bilgileri doğru okuyabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_man_6',
    section: 'beceri',
    dimensionId: 'mantiksal_sayisal',
    emoji: '💡',
    childText: 'Bir işin neden ters gittiğini inceleyip hatanın nerede olduğunu bulabiliyor musun?',
    parentText: 'Çocuğunuzun bir etkinlikte hata oluştuğunda mantık yürüterek sorunun kaynağını tespit edebildiğini gözlemliyor musunuz?',
  },

  // 9. Görsel ve Uzamsal Beceri (6 madde)
  {
    id: 'bec_gor_1',
    section: 'beceri',
    dimensionId: 'gorsel_uzamsal',
    emoji: '🗺️',
    childText: 'Daha önce bir kez gittiğin bir yolu veya mekânı aklında tutarak yönünü bulabiliyor musun?',
    parentText: 'Çocuğunuzun gittiği yerlerin yönünü ve mekânsal düzenini kolayca hatırladığını gözlemliyor musunuz?',
  },
  {
    id: 'bec_gor_2',
    section: 'beceri',
    dimensionId: 'gorsel_uzamsal',
    emoji: '🧩',
    childText: 'Parçalı yapbozları veya şekil eşleştirme oyunlarını zorlanmadan tamamlayabiliyor musun?',
    parentText: 'Çocuğunuzun yapboz, tangram veya şekil tamamlama etkinliklerinde parçaların yerini kolayca görebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_gor_3',
    section: 'beceri',
    dimensionId: 'gorsel_uzamsal',
    emoji: '📐',
    childText: 'Bir nesneyi kâğıda çizerken oranlarını ve şeklini benzetebiliyor musun?',
    parentText: 'Çocuğunuzun bir nesneyi veya sahneyi çizerken boyut ve oran ilişkilerini dengeli aktarabilmesini gözlemliyor musunuz?',
  },
  {
    id: 'bec_gor_4',
    section: 'beceri',
    dimensionId: 'gorsel_uzamsal',
    emoji: '🧊',
    childText: 'Açık hâlde verilen bir kutu veya kâğıt katlama şeklinin katlanınca nasıl görüneceğini hayal edebiliyor musun?',
    parentText: 'Çocuğunuzun üç boyutlu nesneleri veya kâğıt katlama adımlarını zihninde canlandırabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_gor_5',
    section: 'beceri',
    dimensionId: 'gorsel_uzamsal',
    emoji: '🎨',
    childText: 'Renklerin ve eşyaların bir arada nasıl daha uyumlu durduğunu fark edebiliyor musun?',
    parentText: 'Çocuğunuzun çizimlerinde, sunumlarında veya eşya yerleşiminde renk ve düzen uyumuna dikkat ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_gor_6',
    section: 'beceri',
    dimensionId: 'gorsel_uzamsal',
    emoji: '🔍',
    childText: 'İki resim arasındaki küçük görsel farkları hızlıca bulabiliyor musun?',
    parentText: 'Çocuğunuzun görsellerdeki ince ayrıntıları ve küçük farklılıkları çabuk fark ettiğini gözlemliyor musunuz?',
  },

  // 10. Uygulamalı ve El Becerisi (6 madde)
  {
    id: 'bec_el_1',
    section: 'beceri',
    dimensionId: 'uygulamali_el',
    emoji: '✂️',
    childText: 'Makas, cetvel veya yapıştırıcı kullanırken kâğıt ve kartonları düzgünce kesip birleştirebiliyor musun?',
    parentText: 'Çocuğunuzun makas, cetvel ve yapıştırıcı gibi gereçleri özenli ve kontrollü kullanabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_el_2',
    section: 'beceri',
    dimensionId: 'uygulamali_el',
    emoji: '🪛',
    childText: 'Parçaları sökülüp takılan eşyaları veya oyuncakları yönergeye bakarak birleştirebiliyor musun?',
    parentText: 'Çocuğunuzun kurulum veya montaj gerektiren parçaları el becerisiyle bir araya getirebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_el_3',
    section: 'beceri',
    dimensionId: 'uygulamali_el',
    emoji: '🥣',
    childText: 'Mutfakta basit yiyecekler hazırlarken malzemeleri dökmeden ölçüp karıştırabiliyor musun?',
    parentText: 'Çocuğunuzun mutfakta veya evde pratik hazırlık işlerinde el koordinasyonunu dengeli kullanabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_el_4',
    section: 'beceri',
    dimensionId: 'uygulamali_el',
    emoji: '🧶',
    childText: 'Düğüm atma, ip bağlama, katlama veya ince el işi hareketlerini rahatça yapabiliyor musun?',
    parentText: 'Çocuğunuzun ince motor beceri gerektiren bağlama, katlama veya küçük parça yerleştirme işlerini rahat yaptığını gözlemliyor musunuz?',
  },
  {
    id: 'bec_el_5',
    section: 'beceri',
    dimensionId: 'uygulamali_el',
    emoji: '🪴',
    childText: 'Bir bitkiyi saksıya dikmek veya küçük bir maketi sağlamlaştırmak gibi uygulamalı işleri becerebiliyor musun?',
    parentText: 'Çocuğunuzun bitki bakımı veya maket yapımı gibi uygulamalı işlerde pratik çözümler üretebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_el_6',
    section: 'beceri',
    dimensionId: 'uygulamali_el',
    emoji: '⚽',
    childText: 'Top yakalama, denge veya hızlı el-göz uyumu gerektiren etkinliklerde vücudunu rahat kontrol edebiliyor musun?',
    parentText: 'Çocuğunuzun el-göz ve hareket koordinasyonu gerektiren oyun ve etkinliklerde uyumlu hareket ettiğini gözlemliyor musunuz?',
  },

  // 11. Sosyal ve İş Birliği Becerisi (6 madde)
  {
    id: 'bec_sos_1',
    section: 'beceri',
    dimensionId: 'sosyal_isbirligi',
    emoji: '👂',
    childText: 'Bir arkadaşın konuşurken sözünü kesmeden onu sonuna kadar dinleyebiliyor musun?',
    parentText: 'Çocuğunuzun karşısındaki kişi konuşurken dikkatle ve sözünü kesmeden dinleyebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_sos_2',
    section: 'beceri',
    dimensionId: 'sosyal_isbirligi',
    emoji: '🤝',
    childText: 'Grup çalışmalarında kendi fikrini söylerken arkadaşlarının fikirlerine de yer verebiliyor musun?',
    parentText: 'Çocuğunuzun grup etkinliklerinde hem kendi düşüncesini paylaşıp hem başkalarının önerilerini dikkate aldığını gözlemliyor musunuz?',
  },
  {
    id: 'bec_sos_3',
    section: 'beceri',
    dimensionId: 'sosyal_isbirligi',
    emoji: '🕊️',
    childText: 'Arkadaşların arasında küçük bir tartışma çıktığında ortamı yumuşatıp orta yol bulabiliyor musun?',
    parentText: 'Çocuğunuzun arkadaşları arasındaki anlaşmazlıklarda uzlaştırıcı ve yapıcı bir tutum sergileyebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_sos_4',
    section: 'beceri',
    dimensionId: 'sosyal_isbirligi',
    emoji: '😊',
    childText: 'Karşındaki kişinin yüz ifadesinden veya ses tonundan ne hissettiğini anlayabiliyor musun?',
    parentText: 'Çocuğunuzun çevresindeki kişilerin duygularını ve ruh hâllerini fark edip buna uygun davrandığını gözlemliyor musunuz?',
  },
  {
    id: 'bec_sos_5',
    section: 'beceri',
    dimensionId: 'sosyal_isbirligi',
    emoji: '📋',
    childText: 'Grupça yapılan bir işin görevlerini aranızda kavgasız biçimde paylaşabiliyor musunuz?',
    parentText: 'Çocuğunuzun ortak etkinliklerde görev dağılımına uyum sağladığını ve üzerine düşeni yerine getirdiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_sos_6',
    section: 'beceri',
    dimensionId: 'sosyal_isbirligi',
    emoji: '🙌',
    childText: 'İhtiyacın olduğunda kibar bir dille yardım isteyebiliyor ve gerektiğinde başkalarına destek olabiliyor musun?',
    parentText: 'Çocuğunuzun gerektiğinde uygun dille yardım isteyebildiğini ve başkalarının yardımına açık olduğunu gözlemliyor musunuz?',
  },

  // 12. Öz Düzenleme ve Planlama Becerisi (6 madde)
  {
    id: 'bec_ozd_1',
    section: 'beceri',
    dimensionId: 'ozduzenleme_planlama',
    emoji: '🗓️',
    childText: 'Ödevlerin ve oyunların için zamanını ayırıp planına uymaya çalışabiliyor musun?',
    parentText: 'Çocuğunuzun günlük sorumlulukları ile oyun zamanını dengeli biçimde planlayabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_ozd_2',
    section: 'beceri',
    dimensionId: 'ozduzenleme_planlama',
    emoji: '🎒',
    childText: 'Ertesi gün için okul çantanı veya gereken malzemeleri önceden hazırlayabiliyor musun?',
    parentText: 'Çocuğunuzun ertesi güne veya bir etkinliğe hazırlık yaparken gereken malzemeleri önceden toparlayabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_ozd_3',
    section: 'beceri',
    dimensionId: 'ozduzenleme_planlama',
    emoji: '🎯',
    childText: 'Bir işe başladığında dikkatin dağılsa bile tekrar işine dönüp tamamlayabiliyor musun?',
    parentText: 'Çocuğunuzun bir etkinliğe odaklandığında dikkati dağılsa bile yeniden toparlanıp işi tamamlayabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_ozd_4',
    section: 'beceri',
    dimensionId: 'ozduzenleme_planlama',
    emoji: '🌬️',
    childText: 'Çok heyecanlandığında veya sinirlendiğinde durup derin bir nefes alarak sakinleşebiliyor musun?',
    parentText: 'Çocuğunuzun zorlayıcı veya öfkelendirici durumlarda kendini durdurup sakinleşmeye çalışabildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_ozd_5',
    section: 'beceri',
    dimensionId: 'ozduzenleme_planlama',
    emoji: '📌',
    childText: 'Büyük bir işi küçük adımlara bölerek sırayla yapabiliyor musun?',
    parentText: 'Çocuğunuzun kapsamlı bir görevi küçük parçalara ayırarak adım adım ilerletebildiğini gözlemliyor musunuz?',
  },
  {
    id: 'bec_ozd_6',
    section: 'beceri',
    dimensionId: 'ozduzenleme_planlama',
    emoji: '🧹',
    childText: 'Bir etkinliği bitirdikten sonra kullandığın malzemeleri yerli yerine kaldırabiliyor musun?',
    parentText: 'Çocuğunuzun bir oyun veya çalışma sonrasında kullandığı eşyaları toparlama alışkanlığı sergilediğini gözlemliyor musunuz?',
  },

  // =========================================================
  // C) DEĞER ENVANTERİ (35 madde)
  // =========================================================
  // 13. Merak ve Öğrenme (5 madde)
  {
    id: 'deg_mer_1',
    section: 'deger',
    dimensionId: 'merak_ogrenme',
    emoji: '💡',
    childText: 'Bilmediğin bir konuyla karşılaştığında onu öğrenmek senin için önemli midir?',
    parentText: 'Çocuğunuzun bilmediği yeni konuları öğrenmeye değer verdiğini ve bunun için çaba gösterdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_mer_2',
    section: 'deger',
    dimensionId: 'merak_ogrenme',
    emoji: '🙋',
    childText: 'Bir şeyi anlamadığında soru sormaktan çekinmemeyi doğru bulur musun?',
    parentText: 'Çocuğunuzun anlamadığı durumlarda çekinmeden soru sormayı doğal ve değerli gördüğünü gözlemliyor musunuz?',
  },
  {
    id: 'deg_mer_3',
    section: 'deger',
    dimensionId: 'merak_ogrenme',
    emoji: '🔭',
    childText: 'Her gün yeni bir bilgi ya da yeni bir beceri kazanmanın hayatı daha eğlenceli kıldığını düşünür müsün?',
    parentText: 'Çocuğunuzun yeni bilgiler öğrenmekten ve yeni beceriler denemekten heyecan duyduğunu gözlemliyor musunuz?',
  },
  {
    id: 'deg_mer_4',
    section: 'deger',
    dimensionId: 'merak_ogrenme',
    emoji: '📚',
    childText: 'Sadece sınav veya ödev için değil, kendi merakın için de bir şeyler araştırmayı sever misin?',
    parentText: 'Çocuğunuzun okul ödevi dışında yalnızca kendi merakı nedeniyle araştırmalar yaptığını gözlemliyor musunuz?',
  },
  {
    id: 'deg_mer_5',
    section: 'deger',
    dimensionId: 'merak_ogrenme',
    emoji: '🌱',
    childText: 'Hata yaptığında "Buradan ne öğrenebilirim?" diye bakmak senin için önemli midir?',
    parentText: 'Çocuğunuzun yaptığı hataları bir öğrenme fırsatı olarak görmeye açık olduğunu gözlemliyor musunuz?',
  },

  // 14. Yardımseverlik ve Paylaşım (5 madde)
  {
    id: 'deg_yar_1',
    section: 'deger',
    dimensionId: 'yardimseverlik_paylasim',
    emoji: '🤲',
    childText: 'İhtiyacı olan bir arkadaşına kalemini, notunu veya yiyeceğini paylaşmak senin için önemli midir?',
    parentText: 'Çocuğunuzun sahip olduğu eşyaları veya bilgilerini çevresindekilerle paylaşmaya özen gösterdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_yar_2',
    section: 'deger',
    dimensionId: 'yardimseverlik_paylasim',
    emoji: '🐶',
    childText: 'İnsanlara olduğu kadar hayvanlara ve doğadaki canlılara da özen göstermek senin için değerli midir?',
    parentText: 'Çocuğunuzun hayvanlara ve diğer canlılara karşı şefkatli ve koruyucu davrandığını gözlemliyor musunuz?',
  },
  {
    id: 'deg_yar_3',
    section: 'deger',
    dimensionId: 'yardimseverlik_paylasim',
    emoji: '💛',
    childText: 'Karşılık beklemeden birine iyilik yapmak seni mutlu eder mi?',
    parentText: 'Çocuğunuzun herhangi bir ödül veya karşılık beklemeden başkalarına yardım etmekten mutlu olduğunu gözlemliyor musunuz?',
  },
  {
    id: 'deg_yar_4',
    section: 'deger',
    dimensionId: 'yardimseverlik_paylasim',
    emoji: '🏠',
    childText: 'Evde veya sınıfta bir iş yapılırken kimse söylemeden yardım eli uzatmayı önemser misin?',
    parentText: 'Çocuğunuzun evde veya bulunduğu ortamlarda destek gerektiğinde gönüllü olarak yardım ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_yar_5',
    section: 'deger',
    dimensionId: 'yardimseverlik_paylasim',
    emoji: '🤗',
    childText: 'Çevrendeki insanların kendini iyi hissetmesi için nazik davranmaya dikkat eder misin?',
    parentText: 'Çocuğunuzun çevresindeki kişilerin duygularını incitmemek için nazik ve düşünceli davrandığını gözlemliyor musunuz?',
  },

  // 15. Sorumluluk ve Güvenilirlik (5 madde)
  {
    id: 'deg_sor_1',
    section: 'deger',
    dimensionId: 'sorumluluk_guvenilirlik',
    emoji: '🛡️',
    childText: 'Birine söz verdiğinde ne olursa olsun o sözü tutmaya çalışmak senin için çok önemli midir?',
    parentText: 'Çocuğunuzun verdiği sözleri tutmayı önemsediğini ve buna uygun davrandığını gözlemliyor musunuz?',
  },
  {
    id: 'deg_sor_2',
    section: 'deger',
    dimensionId: 'sorumluluk_guvenilirlik',
    emoji: '✅',
    childText: 'Üstlendiğin bir görevi başkası hatırlatmadan zamanında tamamlamaya değer verir misin?',
    parentText: 'Çocuğunuzun kendi sorumluluğundaki işleri hatırlatmaya gerek kalmadan sahiplendiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_sor_3',
    section: 'deger',
    dimensionId: 'sorumluluk_guvenilirlik',
    emoji: '💬',
    childText: 'Yanlış bir şey yaptığında bahane üretmek yerine dürüstçe söylemeyi doğru bulur musun?',
    parentText: 'Çocuğunuzun hata yaptığında sorumluluğu üstlenip dürüst davranmaya özen gösterdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_sor_4',
    section: 'deger',
    dimensionId: 'sorumluluk_guvenilirlik',
    emoji: '🔑',
    childText: 'Arkadaşlarının sana güvendiği bir sırrı veya emaneti özenle korumaya dikkat eder misin?',
    parentText: 'Çocuğunuzun kendisine emanet edilen eşyalara veya paylaşılan bilgilere güvenilir şekilde sahip çıktığını gözlemliyor musunuz?',
  },
  {
    id: 'deg_sor_5',
    section: 'deger',
    dimensionId: 'sorumluluk_guvenilirlik',
    emoji: '⏰',
    childText: 'Bir buluşmaya ya da grup çalışmasına söz verdiğin saatte hazır olmak senin için önemli midir?',
    parentText: 'Çocuğunuzun buluşma saatlerine ve ortak kurallara zamanında uymaya özen gösterdiğini gözlemliyor musunuz?',
  },

  // 16. Adalet ve Eşitlik (5 madde)
  {
    id: 'deg_ada_1',
    section: 'deger',
    dimensionId: 'adalet_esitlik',
    emoji: '⚖️',
    childText: 'Bir oyunda veya paylaşımda herkesin eşit hakka sahip olması senin için çok önemli midir?',
    parentText: 'Çocuğunuzun oyunlarda ve paylaşımlarda herkesin eşit hakka sahip olmasına dikkat ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_ada_2',
    section: 'deger',
    dimensionId: 'adalet_esitlik',
    emoji: '🚦',
    childText: 'Sıra beklerken veya oyun kurallarında kimseye ayrıcalık yapılmamasını savunur musun?',
    parentText: 'Çocuğunuzun sıra bekleme ve kurallara uyma konusunda herkes için adil davranılmasını önemsediğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_ada_3',
    section: 'deger',
    dimensionId: 'adalet_esitlik',
    emoji: '🗣️',
    childText: 'Bir arkadaşına haksızlık yapıldığını gördüğünde buna sessiz kalmamayı doğru bulur musun?',
    parentText: 'Çocuğunuzun bir başkasına haksızlık yapıldığını gördüğünde tepki verip adil olanı savunduğunu gözlemliyor musunuz?',
  },
  {
    id: 'deg_ada_4',
    section: 'deger',
    dimensionId: 'adalet_esitlik',
    emoji: '🤝',
    childText: 'Senden farklı düşünen veya farklı özellikleri olan arkadaşlarına da eşit davranmaya özen gösterir misin?',
    parentText: 'Çocuğunuzun farklı görüşlere veya özelliklere sahip akranlarına eşit ve saygılı yaklaştığını gözlemliyor musunuz?',
  },
  {
    id: 'deg_ada_5',
    section: 'deger',
    dimensionId: 'adalet_esitlik',
    emoji: '🏅',
    childText: 'Kazansan da kaybetsen de oyunun dürüst kurallarla oynanması senin için en önemli şey midir?',
    parentText: 'Çocuğunuzun yarışmalarda ve oyunlarda kazanmaktan önce dürüst ve adil oynanmasına değer verdiğini gözlemliyor musunuz?',
  },

  // 17. Özgürlük ve Özgünlük (5 madde)
  {
    id: 'deg_ozg_1',
    section: 'deger',
    dimensionId: 'ozgurluk_ozgunluk',
    emoji: '✨',
    childText: 'Bir işi herkesin yaptığı gibi değil, kendi bulduğun yeni bir yolla denemek senin için önemli midir?',
    parentText: 'Çocuğunuzun etkinliklerde kalıpların dışına çıkıp kendi özgün yöntemlerini denemeye değer verdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_ozg_2',
    section: 'deger',
    dimensionId: 'ozgurluk_ozgunluk',
    emoji: '🎨',
    childText: 'Kendi zevklerini, tarzını ve seçimlerini özgürce ifade edebilmek seni mutlu eder mi?',
    parentText: 'Çocuğunuzun ilgi ve tercihlerini başkalarını taklit etmeden kendi tarzıyla yansıtmaya önem verdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_ozg_3',
    section: 'deger',
    dimensionId: 'ozgurluk_ozgunluk',
    emoji: '💭',
    childText: 'Farklı bir fikrin olduğunda çoğunluk başka düşünse bile fikrini saygıyla söylemeyi önemser misin?',
    parentText: 'Çocuğunuzun gruptan farklı düşündüğünde bile kendi görüşünü çekinmeden ve saygıyla ifade ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_ozg_4',
    section: 'deger',
    dimensionId: 'ozgurluk_ozgunluk',
    emoji: '🧭',
    childText: 'Boş zamanlarında ne yapacağına kendin karar verebilmek senin için değerli midir?',
    parentText: 'Çocuğunuzun kendi etkinliklerini ve oyun zamanını özgürce seçip yönlendirebilmeye önem verdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_ozg_5',
    section: 'deger',
    dimensionId: 'ozgurluk_ozgunluk',
    emoji: '🌈',
    childText: 'Farklı olmanın ve değişik fikirler üretmenin güzel bir şey olduğuna inanır mısın?',
    parentText: 'Çocuğunuzun farklı düşüncelere ve özgün fikirlere değer verdiğini gözlemliyor musunuz?',
  },

  // 18. Emek ve Sebat (5 madde)
  {
    id: 'deg_eme_1',
    section: 'deger',
    dimensionId: 'emek_sebat',
    emoji: '🏔️',
    childText: 'İlk denemede başaramadığın bir şeyi hemen bırakmak yerine tekrar denemek senin için önemli midir?',
    parentText: 'Çocuğunuzun ilk seferde zorlandığı bir işte hemen vazgeçmeyip tekrar denemeye değer verdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_eme_2',
    section: 'deger',
    dimensionId: 'emek_sebat',
    emoji: '⏳',
    childText: 'Güzel bir sonuç ortaya çıkarmak için sabırla emek vermenin değerli olduğuna inanır mısın?',
    parentText: 'Çocuğunuzun iyi bir sonuca ulaşmak için zaman ve emek harcamanın kıymetini bildiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_eme_3',
    section: 'deger',
    dimensionId: 'emek_sebat',
    emoji: '💪',
    childText: 'Zor bir görevle karşılaştığında "Yapamıyorum" demek yerine çaba göstermeyi seçer misin?',
    parentText: 'Çocuğunuzun zorlayıcı durumlarda çaba göstermeyi sürdürerek çözüme yaklaşmaya çalıştığını gözlemliyor musunuz?',
  },
  {
    id: 'deg_eme_4',
    section: 'deger',
    dimensionId: 'emek_sebat',
    emoji: '🛠️',
    childText: 'Kendi emeğinle yaptığın bir şeyin hazır alınandan daha kıymetli olduğunu düşünür müsün?',
    parentText: 'Çocuğunuzun kendi emeğiyle ürettiği çalışmalara ayrı bir değer ve özen gösterdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_eme_5',
    section: 'deger',
    dimensionId: 'emek_sebat',
    emoji: '🏁',
    childText: 'Uzun süren bir çalışmada sıkılsan bile başladığın işi tamamlamaya özen gösterir misin?',
    parentText: 'Çocuğunuzun zaman alan bir çalışmayı sabırla sonuna kadar götürmeye önem verdiğini gözlemliyor musunuz?',
  },

  // 19. İş Birliği ve Aidiyet (5 madde)
  {
    id: 'deg_isb_1',
    section: 'deger',
    dimensionId: 'isbirligi_aidiyet',
    emoji: '🫂',
    childText: 'Ailenle, sınıfınla veya arkadaş grubunla birlikte bir şey başarmak senin için çok değerli midir?',
    parentText: 'Çocuğunuzun ailesi, sınıfı veya arkadaş grubuyla ortak başarılar elde etmeye değer verdiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_isb_2',
    section: 'deger',
    dimensionId: 'isbirligi_aidiyet',
    emoji: '🧩',
    childText: 'Bir takımın parçası olduğunda yalnızca kendini değil bütün grubu düşünmeye özen gösterir misin?',
    parentText: 'Çocuğunuzun bir grup etkinliğinde bireysel başarısından çok grubun ortak başarısını gözettiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_isb_3',
    section: 'deger',
    dimensionId: 'isbirligi_aidiyet',
    emoji: '🏡',
    childText: 'Bulunduğun grubun veya sınıfın kurallarına uyarak ortamın huzuruna katkı sağlamak ister misin?',
    parentText: 'Çocuğunuzun bulunduğu grubun ortak kurallarına uyum sağlayarak olumlu bir ortam oluşmasına katkı sunduğunu gözlemliyor musunuz?',
  },
  {
    id: 'deg_isb_4',
    section: 'deger',
    dimensionId: 'isbirligi_aidiyet',
    emoji: '🎈',
    childText: 'Arkadaşlarının başarılarına sevinip onları kutlamak senin için doğal bir davranış mıdır?',
    parentText: 'Çocuğunuzun arkadaşlarının elde ettiği başarılara içtenlikle sevindiğini ve onları takdir ettiğini gözlemliyor musunuz?',
  },
  {
    id: 'deg_isb_5',
    section: 'deger',
    dimensionId: 'isbirligi_aidiyet',
    emoji: '🌟',
    childText: 'Herkesin güçlü bir yanı olduğunu düşünüp birlikte daha iyi işler yapabileceğimize inanır mısın?',
    parentText: 'Çocuğunuzun farklı arkadaşlarının katkılarıyla ortaya daha iyi işler çıkabileceğine inandığını gözlemliyor musunuz?',
  },
];

export const CHILD_SCALE_OPTIONS: {
  value: 1 | 2 | 3 | 4 | 5;
  label: string;
  shortLabel: string;
  emoji: string;
}[] = [
  { value: 1, label: 'Hiç bana göre değil', shortLabel: 'Hiç', emoji: '😕' },
  { value: 2, label: 'Pek bana göre değil', shortLabel: 'Pek değil', emoji: '🙂' },
  { value: 3, label: 'Bazen / Kararsızım', shortLabel: 'Bazen', emoji: '🤔' },
  { value: 4, label: 'Bana oldukça uygun', shortLabel: 'Oldukça', emoji: '😊' },
  { value: 5, label: 'Tam bana göre', shortLabel: 'Tam ben!', emoji: '🌟' },
];

export const PARENT_SCALE_OPTIONS: {
  value: 1 | 2 | 3 | 4 | 5;
  label: string;
  shortLabel: string;
}[] = [
  { value: 1, label: 'Hiç gözlemlemedim', shortLabel: '1 · Hiç' },
  { value: 2, label: 'Nadiren', shortLabel: '2 · Nadiren' },
  { value: 3, label: 'Bazen', shortLabel: '3 · Bazen' },
  { value: 4, label: 'Sık sık', shortLabel: '4 · Sık sık' },
  { value: 5, label: 'Çok sık gözlemliyorum', shortLabel: '5 · Çok sık' },
];

export function getItemsBySection(sectionId: 'ilgi' | 'beceri' | 'deger'): InventoryItem[] {
  return INVENTORY_ITEMS.filter((item) => item.section === sectionId);
}

export function getDimensionsBySection(sectionId: 'ilgi' | 'beceri' | 'deger'): DimensionMeta[] {
  return DIMENSIONS.filter((dim) => dim.section === sectionId);
}

export function getItemsByDimension(dimensionId: string): InventoryItem[] {
  return INVENTORY_ITEMS.filter((item) => item.dimensionId === dimensionId);
}
