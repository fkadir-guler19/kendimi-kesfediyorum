import { DIMENSIONS, getItemsByDimension, INVENTORY_ITEMS } from '../data/inventory';
import {
  AnswerMap,
  ComparisonStatus,
  DimensionComparison,
  DimensionMeta,
  DimensionScore,
  ProfileSummary,
  ScoreBand,
  SectionId,
} from '../types/inventory';

export function getBandForScore(score: number | null): { band: ScoreBand; label: string } {
  if (score === null) {
    return { band: 'yetersiz_veri', label: 'Yeterli veri yok' };
  }
  if (score >= 70) {
    return { band: 'yuksek', label: 'Yüksek' };
  }
  if (score >= 40) {
    return { band: 'orta', label: 'Orta' };
  }
  return { band: 'yuksek_degil', label: 'Henüz yüksek değil' };
}

export function calculateDimensionScore(
  dimension: DimensionMeta,
  answers: AnswerMap
): DimensionScore {
  const items = getItemsByDimension(dimension.id);
  const totalItems = items.length;

  let validSum = 0;
  let validCount = 0;
  let skippedCount = 0;

  for (const item of items) {
    const val = answers[item.id];
    if (val === 'skipped') {
      skippedCount += 1;
    } else if (typeof val === 'number' && val >= 1 && val <= 5) {
      validSum += val;
      validCount += 1;
    }
  }

  const answeredCount = validCount + skippedCount;
  // Alt boyutta yeterli sayıda geçerli cevap yoksa (en az yarısı kadar, yani 5-6 maddelik boyutta en az 3 geçerli cevap)
  const minRequired = Math.ceil(totalItems / 2);

  if (validCount < minRequired) {
    return {
      dimension,
      totalItems,
      answeredCount,
      validCount,
      skippedCount,
      average: null,
      score: null,
      band: 'yetersiz_veri',
      bandLabel: 'Yeterli veri yok',
    };
  }

  const average = validSum / validCount;
  const rawScore = ((average - 1) / 4) * 100;
  const score = Math.round(rawScore);
  const { band, label } = getBandForScore(score);

  return {
    dimension,
    totalItems,
    answeredCount,
    validCount,
    skippedCount,
    average: Number(average.toFixed(2)),
    score,
    band,
    bandLabel: label,
  };
}

export function calculateAllScores(answers: AnswerMap): DimensionScore[] {
  return DIMENSIONS.map((dim) => calculateDimensionScore(dim, answers));
}

export function getSectionCompletionStats(
  answers: AnswerMap,
  sectionId: SectionId
): { answered: number; total: number; percentage: number; isComplete: boolean } {
  const items = INVENTORY_ITEMS.filter((i) => i.section === sectionId);
  const total = items.length;
  const answered = items.filter((i) => answers[i.id] !== undefined).length;
  const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;
  return {
    answered,
    total,
    percentage,
    isComplete: total > 0 && answered === total,
  };
}

export function getOverallCompletionStats(answers: AnswerMap): {
  answered: number;
  total: number;
  percentage: number;
} {
  const total = INVENTORY_ITEMS.length;
  const answered = INVENTORY_ITEMS.filter((i) => answers[i.id] !== undefined).length;
  const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;
  return { answered, total, percentage };
}

function buildComparisonCommentary(
  dimension: DimensionMeta,
  child: DimensionScore,
  parent: DimensionScore
): {
  status: ComparisonStatus;
  statusLabel: string;
  insightText: string;
  actionTip: string;
} {
  if (child.score === null || parent.score === null) {
    if (child.score === null && parent.score === null) {
      return {
        status: 'eksik_veri',
        statusLabel: 'Yeterli veri yok',
        insightText: `${dimension.name} alanında henüz her iki taraftan da yeterli değerlendirme verisi oluşmadı. Birlikte bu alandan küçük bir etkinlik deneyerek gözlem biriktirebilirsiniz.`,
        actionTip: dimension.homeActivities[0],
      };
    }
    const missingSide = child.score === null ? 'Çocuğunuz' : 'Veli gözlemi';
    const availableSide = child.score === null ? 'siz' : 'çocuğunuz';
    return {
      status: 'eksik_veri',
      statusLabel: 'Keşfe açık alan',
      insightText: `${dimension.name} alanında ${missingSide} "henüz denemedim / gözlemleme fırsatım olmadı" ya da eksik yanıt nedeniyle henüz net bir puan oluşmadı. ${availableSide === 'siz' ? 'Sizin gözlemleriniz bu alanda bir ipucu sunarken çocuğunuzla' : 'Çocuğunuzun yanıtları ışığında birlikte'} bu alanı konuşmak güzel bir başlangıç olabilir.`,
      actionTip: dimension.homeActivities[0],
    };
  }

  const diff = child.score - parent.score;
  const absDiff = Math.abs(diff);
  const nameLower = dimension.name.toLocaleLowerCase('tr-TR');

  if (absDiff <= 15) {
    if (child.score >= 70 && parent.score >= 70) {
      return {
        status: 'uyumlu',
        statusLabel: 'Güçlü ortak farkındalık',
        insightText: `Hem çocuğunuz (${child.score}) hem de siz (${parent.score}) ${nameLower} boyutunu yüksek düzeyde görüyorsunuz. Bu ortak farkındalık, birlikte keyifli deneyimler planlamak için güçlü bir zemin sunuyor.`,
        actionTip: dimension.homeActivities[0],
      };
    }
    if (child.score >= 40) {
      return {
        status: 'uyumlu',
        statusLabel: 'Dengeli ortak görüş',
        insightText: `Çocuğunuz (${child.score}) ve siz (${parent.score}) ${nameLower} alanında birbirine oldukça yakın değerlendirmeler paylaştınız. Bu dengeli algı, ilgi ve merakın nasıl beslenebileceğini konuşmak için iyi bir fırsat.`,
        actionTip: dimension.homeActivities[1] ?? dimension.homeActivities[0],
      };
    }
    return {
      status: 'uyumlu',
      statusLabel: 'Henüz az deneyimlenen ortak alan',
      insightText: `Her iki değerlendirmede de ${nameLower} alanı şu an daha sakin görünüyor (Çocuk: ${child.score}, Veli: ${parent.score}). Bu bir eksiklik değil; henüz yeterince denenmemiş, birlikte keşfedilebilecek yeni bir alan olabilir.`,
      actionTip: dimension.homeActivities[0],
    };
  }

  if (diff > 15) {
    return {
      status: 'cocuk_daha_yuksek',
      statusLabel: 'Konuşulmaya değer keşif fırsatı',
      insightText: `Çocuğunuz ${nameLower} alanını kendi gözünden daha yüksek (${child.score}) değerlendirirken, siz günlük gözlemlerinizde daha sakin (${parent.score}) görüyorsunuz. Çocuğunuzun içinde taşıdığı ama evde henüz görünür olmamış bir merakı keşfetmek için harika bir sohbet konusu.`,
      actionTip: `Çocuğunuza "${dimension.name} ile ilgili en çok neyi denemek isterdin?" diye sorup birlikte şu etkinliği yapabilirsiniz: ${dimension.homeActivities[0]}`,
    };
  }

  return {
    status: 'veli_daha_yuksek',
    statusLabel: 'Konuşulmaya değer keşif fırsatı',
    insightText: `Çocuğunuz ${nameLower} alanını daha mütevazı (${child.score}) ifade ederken, siz bu alanda daha fazla yönelim ve potansiyel (${parent.score}) gözlemliyorsunuz. Gözlemlediğiniz güçlü anları çocuğunuzla paylaşmanız kendi farkındalığını artırabilir.`,
    actionTip: `Ona günlük hayatta fark ettiğiniz olumlu bir anı örnek gösterip birlikte şu adımı deneyebilirsiniz: ${dimension.homeActivities[0]}`,
  };
}

export function buildComparisonReport(
  childAnswers: AnswerMap,
  parentAnswers: AnswerMap
): DimensionComparison[] {
  return DIMENSIONS.map((dimension) => {
    const child = calculateDimensionScore(dimension, childAnswers);
    const parent = calculateDimensionScore(dimension, parentAnswers);

    const difference =
      child.score !== null && parent.score !== null ? child.score - parent.score : null;
    const absDifference = difference !== null ? Math.abs(difference) : null;

    const commentary = buildComparisonCommentary(dimension, child, parent);

    return {
      dimension,
      child,
      parent,
      difference,
      absDifference,
      ...commentary,
    };
  });
}

const PROFILE_TITLE_BY_INTEREST: Record<string, { title: string; noun: string }> = {
  doga_yasam: { title: 'Meraklı Doğa Kaşifi', noun: 'doğanın izini süren' },
  teknoloji_sistemler: { title: 'Sistem ve Teknoloji Meraklısı', noun: 'düzeneklerin sırrını çözen' },
  tasarim_uretim: { title: 'Yaratıcı Tasarım Yolcusu', noun: 'hayallerini elleriyle şekillendiren' },
  ifade_iletisim: { title: 'İlham Veren Anlatıcı', noun: 'kelimelerle köprüler kuran' },
  sosyal_yardim: { title: 'Duyarlı Paylaşım Dostu', noun: 'birlikte üretmekten güç alan' },
  arastirma_analiz: { title: 'Sorgulayan Bilim Meraklısı', noun: 'nedenlerin peşine düşen' },
};

const VALUE_ADJECTIVE: Record<string, string> = {
  merak_ogrenme: 'Meraklı',
  yardimseverlik_paylasim: 'Paylaşımcı',
  sorumluluk_guvenilirlik: 'Güvenilir',
  adalet_esitlik: 'Hakkaniyetli',
  ozgurluk_ozgunluk: 'Özgün',
  emek_sebat: 'Azimli',
  isbirligi_aidiyet: 'Dayanışmacı',
};

const STORY_SCENES_BY_INTEREST: Record<
  string,
  { title: string; setting: string; spark: string }
> = {
  doga_yasam: {
    title: 'Gizemli Bahçenin Küçük Kaşifi',
    setting: 'okul bahçesinin hemen arkasındaki güneşli ağaçlıkta rengârenk yaprakları ve minik uğur böceklerini incelediği bir öğleden sonra',
    spark: 'kurumaya yüz tutmuş küçük bir fidanın toprağını havalandırıp yaprakların neden sarardığını araştırmaya karar verdiği',
  },
  teknoloji_sistemler: {
    title: 'Atölyedeki Çalışkan Düzenek',
    setting: 'eski saat dişlilerinin, renkli kabloların ve küçük karton kutuların durduğu aydınlık çalışma masasının başında',
    spark: 'çalışmayan rüzgâr pervanesinin parçalarını sırayla inceleyip onu yeniden hareket ettirecek akıllı bir yol aradığı',
  },
  tasarim_uretim: {
    title: 'Renkli Maketlerin Hikâye Atölyesi',
    setting: 'kartonların, boyaların, iplerin ve küçük ahşap parçaların bir araya geldiği neşeli bir hafta sonu masasında',
    spark: 'sıradan bir ayakkabı kutusundan herkesin hayran kaldığı ışıklı bir ağaç ev maketi tasarlamaya koyulduğu',
  },
  ifade_iletisim: {
    title: 'Kelimelerin Büyülü Pusulası',
    setting: 'pencereden süzülen ikindi güneşi altında açık duran defterinin ve sevdiği kitapların arasında',
    spark: 'mahalledeki eski kütüphane köşesi için arkadaşlarının dinlemeye doyamayacağı bir hikâye dizisi kurguladığı',
  },
  sosyal_yardim: {
    title: 'Birlikte Kurulan Neşe Meydanı',
    setting: 'sınıftaki herkesin katılacağı büyük oyun günü hazırlıklarının heyecanla sürdüğü bir bahar sabahında',
    spark: 'kimsenin dışarıda kalmadığı, herkesin kendine uygun bir görev üstlendiği yepyeni bir grup oyunu planladığı',
  },
  arastirma_analiz: {
    title: 'Büyüteçli Defterin Büyük Sırrı',
    setting: 'merak ettiği soruları ve çizdiği küçük gözlem tablolarını sakladığı özel keşif defterinin başında',
    spark: 'bahçedeki güneş saatinin gölgesinin gün boyu neden yer değiştirdiğini küçük deneylerle adım adım test ettiği',
  },
};

const SKILL_STORY_PHRASE: Record<string, string> = {
  sozel_dil: 'düşüncelerini özenli ve anlaşılır cümlelerle paylaşabilmesi',
  mantiksal_sayisal: 'adımları sıraya koyup mantıklı bağlantılar kurabilmesi',
  gorsel_uzamsal: 'şekilleri ve yönleri zihninde kolayca canlandırabilmesi',
  uygulamali_el: 'ellerini sabırla ve özenle kullanarak parçaları birleştirebilmesi',
  sosyal_isbirligi: 'arkadaşlarını dikkatle dinleyip ortak çözümler üretebilmesi',
  ozduzenleme_planlama: 'yapacaklarını sakin biçimde planlayıp adım adım takip edebilmesi',
};

const VALUE_STORY_PHRASE: Record<string, string> = {
  merak_ogrenme: 'yeni sorular sormaktan hiç vazgeçmemesi',
  yardimseverlik_paylasim: 'bildiklerini ve elindekileri çevresiyle paylaşmayı sevmesi',
  sorumluluk_guvenilirlik: 'üstlendiği küçük görevleri içtenlikle sahiplenmesi',
  adalet_esitlik: 'herkesin eşit söz hakkına sahip olmasına özen göstermesi',
  ozgurluk_ozgunluk: 'kendi özgün yolunu denemekten çekinmemesi',
  emek_sebat: 'ilk denemede zorlansa bile sabırla yeniden denemesi',
  isbirligi_aidiyet: 'birlikte başarmanın verdiği mutluluğa inanması',
};

export function generatePersonalizedStory(
  topInterests: DimensionScore[],
  topSkills: DimensionScore[],
  topValues: DimensionScore[],
  childFirstName?: string
): { storyTitle: string; storyParagraphs: string[] } {
  const cleanName = childFirstName?.trim();
  const protagonist = cleanName && cleanName.length > 0 ? cleanName : 'Genç Kaşif';

  const mainInterest = topInterests[0]?.dimension ?? DIMENSIONS[0];
  const mainSkill = topSkills[0]?.dimension ?? DIMENSIONS[6];
  const mainValue = topValues[0]?.dimension ?? DIMENSIONS[12];

  const scene =
    STORY_SCENES_BY_INTEREST[mainInterest.id] ?? STORY_SCENES_BY_INTEREST.arastirma_analiz;
  const skillPhrase =
    SKILL_STORY_PHRASE[mainSkill.id] ?? 'dikkatli gözlemleriyle çözüm adımlarını sıraya koyabilmesi';
  const valuePhrase =
    VALUE_STORY_PHRASE[mainValue.id] ?? 'merakını ve çabasını hiç kaybetmemesi';

  const secondaryInterest = topInterests[1]?.dimension;
  const secondaryText = secondaryInterest
    ? ` Yolculuğu sırasında ${secondaryInterest.name.toLocaleLowerCase('tr-TR')} alanına duyduğu ilgi de ona beklenmedik yeni fikirler fısıldadı.`
    : '';

  const p1 = `${protagonist}, her gün çevresindeki küçük ayrıntılarda yeni bir macera yakalayabilen meraklı biriydi. Özellikle ${scene.setting} kendini zamanın nasıl geçtiğini unutuvermiş bulurdu. O gün ${scene.spark} unutulmaz bir keşif başladı.`;
  const p2 = `İlk denemede işler tam istediği gibi gitmediğinde bile durup gülümsedi; çünkü onun için ${valuePhrase} her sonuçtan daha kıymetliydi. Bu sırada ${skillPhrase} sayesinde karmaşık görünen adımlar birdenbire anlaşılır hâle geliverdi.${secondaryText}`;
  const p3 = `Yanındaki arkadaşları ve ailesi de ${protagonist}'in kendi tarzıyla ürettiği bu çözümü heyecanla izledi. O akşam günlüğüne şunu yazdı: "Her yeni gün, henüz denemediğim bir fikri keşfetmek için yeni bir başlangıç!" Bugün attığı bu küçük adım, yarın başka merakların da kapısını aralamaya hazırdı.`;

  return {
    storyTitle: cleanName ? `${cleanName} ve ${scene.title}` : scene.title,
    storyParagraphs: [p1, p2, p3],
  };
}

export function buildProfileSummary(
  childAnswers: AnswerMap,
  childFirstName?: string
): ProfileSummary {
  const allScores = calculateAllScores(childAnswers);

  const sortValidDesc = (section: SectionId) =>
    allScores
      .filter((s) => s.dimension.section === section && s.score !== null)
      .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

  const validInterests = sortValidDesc('ilgi');
  const validSkills = sortValidDesc('beceri');
  const validValues = sortValidDesc('deger');

  const topInterests = validInterests.slice(0, 3);
  const topSkills = validSkills.slice(0, 3);
  const topValues = validValues.slice(0, 3);

  const growthCandidates = allScores
    .filter((s) => s.score === null || s.score < 55)
    .sort((a, b) => (a.score ?? -1) - (b.score ?? -1))
    .slice(0, 4);

  let profileTitle = 'Meraklı Keşif Yolcusu';
  let profileSubtitle =
    'Henüz keşfetmeye açık pek çok alanın var; her yeni deneyim sana kendini daha yakından tanıma fırsatı sunar.';

  if (topInterests.length > 0 && topValues.length > 0) {
    const interestConf = PROFILE_TITLE_BY_INTEREST[topInterests[0].dimension.id];
    const valueAdj = VALUE_ADJECTIVE[topValues[0].dimension.id] ?? 'Meraklı';
    if (interestConf) {
      profileTitle = `${valueAdj} ${interestConf.title.replace(/^Meraklı\s+/, '')}`;
      profileSubtitle = `Şu sıralar ${interestConf.noun} ve kendi yolunda yeni şeyler denemekten keyif alan bir keşif profili çiziyor olabilirsin.`;
    }
  } else if (topInterests.length > 0) {
    const interestConf = PROFILE_TITLE_BY_INTEREST[topInterests[0].dimension.id];
    if (interestConf) {
      profileTitle = interestConf.title;
      profileSubtitle = `Özellikle ${topInterests[0].dimension.name.toLocaleLowerCase('tr-TR')} alanında yeni şeyler denemek hoşuna gidiyor olabilir.`;
    }
  }

  const { storyTitle, storyParagraphs } = generatePersonalizedStory(
    topInterests,
    topSkills,
    topValues,
    childFirstName
  );

  return {
    profileTitle,
    profileSubtitle,
    topInterests,
    topSkills,
    topValues,
    growthCandidates,
    storyTitle,
    storyParagraphs,
  };
}
