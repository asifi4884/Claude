import type { AssessmentInput, Lang, MaturityCategory } from './types';

interface InsightStrings {
  strengths: string[];
  growth: string[];
  quickWins: string[];
  roadmap: { label: string; items: string[] }[];
}

type Bag = Record<Lang, Record<string, string>>;

const STRENGTHS: Record<string, Bag> = {
  systems: {
    az: { CRM: 'CRM artıq mövcuddur — müştəri datası strukturlaşdırılıb.', ERP: 'ERP komandanın əməliyyatlarını birləşdirir.', BI: 'BI/analitika qərarları dataya bağlayır.' },
    ru: { CRM: 'CRM уже внедрена — клиентские данные структурированы.', ERP: 'ERP связывает операционные процессы.', BI: 'BI / аналитика подкрепляет решения данными.' },
    en: { CRM: 'A CRM is already in place — customer data is structured.', ERP: 'ERP ties operational processes together.', BI: 'BI / analytics anchors decisions in data.' },
  },
  ai: {
    az: { pilots: 'AI pilotları var — komanda artıq sınaqdan keçirir.', partial: 'AI bir neçə prosesə inteqrasiya olunub.', systemic: 'AI sistemli inteqrasiya olunub — möhkəm təməl.' },
    ru: { pilots: 'У вас есть AI-пилоты — команда уже экспериментирует.', partial: 'AI интегрирован в несколько процессов.', systemic: 'AI системно встроен — сильная база.' },
    en: { pilots: 'You have AI pilots — your team is already experimenting.', partial: 'AI is integrated into several processes.', systemic: 'AI is deeply embedded — a strong foundation.' },
  },
  data: {
    az: { structured: 'Daxili data strukturlaşdırılıb — model öyrətmək üçün hazırdır.', 'data-lake': 'Data lake var — miqyaslandırma üçün hazır.', 'data-driven': 'Şirkət data-driven — qərarlar verilənlərə əsaslanır.' },
    ru: { structured: 'Внутренние данные структурированы — годятся для обучения моделей.', 'data-lake': 'Есть data lake — основа для масштабирования.', 'data-driven': 'Компания data-driven — решения основаны на данных.' },
    en: { structured: 'Internal data is structured — ready to train models.', 'data-lake': 'A data lake is in place — ready to scale.', 'data-driven': 'The company is data-driven — decisions are grounded in data.' },
  },
  team: {
    az: { high: 'Komanda dəyişikliyə yüksək hazırdır — bu çox vacibdir.' },
    ru: { high: 'Команда высоко готова к изменениям — это огромное преимущество.' },
    en: { high: 'The team is highly ready for change — this is a major advantage.' },
  },
};

const GROWTH: Record<string, Bag> = {
  ai: {
    az: { none: 'AI heç bir yerdə istifadə olunmur — ilk pilotdan başlayın.', pilots: 'AI pilot mərhələdədir — sistemli tətbiqə keçin.' },
    ru: { none: 'AI пока нигде не используется — нужен первый пилот.', pilots: 'AI на стадии пилотов — пора перевести в системные процессы.' },
    en: { none: 'AI is not yet in use — start with a first pilot.', pilots: 'AI is still at pilot stage — graduate to systemic adoption.' },
  },
  data: {
    az: { none: 'Daxili data yoxdur — toplama və saxlama qurulmalıdır.', unstructured: 'Data var, lakin strukturlaşdırılmayıb — modellər üçün etibarsızdır.' },
    ru: { none: 'Внутренних данных нет — нужно настроить сбор и хранение.', unstructured: 'Данные есть, но не структурированы — модели не смогут на них учиться.' },
    en: { none: 'No internal data — set up collection and storage.', unstructured: 'Data exists but is unstructured — models will struggle.' },
  },
  routine: {
    az: { high: 'Çox rutin iş var — avtomatlaşdırma potensialı yüksəkdir.', critical: 'Rutin kritik səviyyədədir — bu prioritet №1-dir.' },
    ru: { high: 'Много рутинной работы — потенциал автоматизации высок.', critical: 'Рутина критически высока — это приоритет №1.' },
    en: { high: 'A lot of routine work — automation upside is significant.', critical: 'Routine work is critical — this is priority #1.' },
  },
  team: {
    az: { low: 'Komanda dəyişikliyə hazır deyil — change management lazımdır.' },
    ru: { low: 'Команда не готова к изменениям — нужен change management.' },
    en: { low: 'Team readiness is low — invest in change management.' },
  },
  systems: {
    az: { none: 'Əsas sistemlər (CRM/ERP) yoxdur — bunlar başlamaq üçün təməldir.' },
    ru: { none: 'Базовые системы (CRM/ERP) отсутствуют — это фундамент.' },
    en: { none: 'Core systems (CRM / ERP) are missing — they are the foundation.' },
  },
};

const QUICK_WINS_BY_AREA: Bag = {
  az: {
    documents: 'AI sənəd analizatoru: müqavilələrdə əsas bəndlərin avtomatik çıxarılması.',
    support: 'FAQ chatbot 2 həftədə: aktiv saytda + WhatsApp/Telegram-da.',
    reporting: 'AI-da həftəlik hesabat: 1 saatı 5 dəqiqəyə salır.',
    sales: 'Lead skorlama: hot leadləri sürətli aşkarlamaq.',
    hr: 'Rezümə avtomatik filterləmə + müsahibə skripti generatoru.',
    operations: 'RPA bir təkrarlanan zəncir üçün — 2 həftə + ROI.',
    analytics: 'Dashboard avtomatlaşdırılmış data refreshlə.',
  },
  ru: {
    documents: 'AI-анализатор документов: автоматический разбор ключевых пунктов договоров.',
    support: 'FAQ-чатбот за 2 недели: на сайт и в WhatsApp/Telegram.',
    reporting: 'AI-генерация еженедельных отчётов: 1 час превращается в 5 минут.',
    sales: 'Скоринг лидов: моментально подсвечивает «горячих».',
    hr: 'Автофильтр резюме + генератор скриптов для интервью.',
    operations: 'RPA на одну повторяющуюся цепочку — 2 недели и видимый ROI.',
    analytics: 'Дашборд с автообновлением и алертами.',
  },
  en: {
    documents: 'AI document analyzer: extract key contract clauses automatically.',
    support: 'FAQ chatbot in 2 weeks: on-site + WhatsApp/Telegram.',
    reporting: 'AI-generated weekly reports: 1 hour drops to 5 minutes.',
    sales: 'Lead scoring: surface hot leads instantly.',
    hr: 'Resume pre-filtering + interview script generator.',
    operations: 'RPA on one repetitive chain — 2 weeks to visible ROI.',
    analytics: 'Auto-refreshing dashboards with alerts.',
  },
};

const ROADMAP_LABELS: Record<Lang, { m3: string; m6: string; m12: string }> = {
  az: { m3: '3 ay', m6: '6 ay', m12: '12 ay' },
  ru: { m3: '3 месяца', m6: '6 месяцев', m12: '12 месяцев' },
  en: { m3: '3 months', m6: '6 months', m12: '12 months' },
};

const ROADMAP_BY_CATEGORY: Record<MaturityCategory, Record<Lang, { m3: string[]; m6: string[]; m12: string[] }>> = {
  Starter: {
    az: {
      m3: ['CRM/ERP-i tətbiq edin və ya təmizləyin', 'Datanın toplanması və saxlanması'],
      m6: ['İlk AI pilotu (FAQ bot və ya hesabat)', 'Komandaya AI savadlılığı təlimi'],
      m12: ['Bir neçə prosesin avtomatlaşdırılması', 'Sektorda data-yığını'],
    },
    ru: {
      m3: ['Внедрить или навести порядок в CRM/ERP', 'Настроить сбор и хранение данных'],
      m6: ['Первый AI-пилот (FAQ-бот или отчёты)', 'Обучить команду AI-грамотности'],
      m12: ['Автоматизировать несколько процессов', 'Собрать датасет в своей нише'],
    },
    en: {
      m3: ['Adopt or clean up CRM / ERP', 'Set up data collection and storage'],
      m6: ['First AI pilot (FAQ bot or reporting)', 'AI literacy training for the team'],
      m12: ['Automate several processes', 'Build a domain dataset'],
    },
  },
  Explorer: {
    az: {
      m3: ['2 AI pilotunu (sənəd və ya hesabat) işə salın', 'Datanı strukturlaşdırın'],
      m6: ['Pilotlardan ən uğurlusunu miqyaslandırın', 'Predictive analytics-ə keçid hazırlığı'],
      m12: ['AI 3+ prosesdə işləyir', 'KPI-larda görünən təsir'],
    },
    ru: {
      m3: ['Запустить 2 пилота (документы или отчётность)', 'Структурировать данные'],
      m6: ['Масштабировать наиболее успешный пилот', 'Подготовиться к predictive-аналитике'],
      m12: ['AI работает в 3+ процессах', 'Видимый эффект на KPI'],
    },
    en: {
      m3: ['Launch 2 pilots (documents or reporting)', 'Structure the data'],
      m6: ['Scale the most successful pilot', 'Prepare for predictive analytics'],
      m12: ['AI live in 3+ processes', 'Visible KPI impact'],
    },
  },
  Adopter: {
    az: {
      m3: ['Mövcud AI həllərini optimallaşdırın', 'Predictive analytics-i pilot olaraq tətbiq edin'],
      m6: ['AI ən az 5 prosesdə', 'AI-driven qərar dəstəyi'],
      m12: ['Sektor üçün xüsusi modellərin hazırlanması', 'AI ROI üzrə hesabatlılıq'],
    },
    ru: {
      m3: ['Оптимизировать существующие AI-решения', 'Запустить predictive analytics пилотом'],
      m6: ['AI как минимум в 5 процессах', 'AI-driven поддержка решений'],
      m12: ['Кастомные модели под отрасль', 'Отчётность по ROI от AI'],
    },
    en: {
      m3: ['Optimize current AI solutions', 'Pilot predictive analytics'],
      m6: ['AI in at least 5 processes', 'AI-driven decision support'],
      m12: ['Industry-specific custom models', 'ROI reporting on AI'],
    },
  },
  Leader: {
    az: {
      m3: ['Mövcud modelləri yeniləyin və monitorlaşdırın', 'GenAI ilə yeni təcrübələrə cəhd edin'],
      m6: ['Şirkətdaxili AI platforma və ya copilot', 'Müştəri üçün AI məhsulu'],
      m12: ['AI rəqabət üstünlüyü kimi market-də', 'AI-fueled yeni biznes modeli'],
    },
    ru: {
      m3: ['Обновить и мониторить существующие модели', 'Эксперименты с GenAI'],
      m6: ['Внутренняя AI-платформа или копайлот', 'AI-продукт для клиентов'],
      m12: ['AI как конкурентное преимущество на рынке', 'AI-fueled новая бизнес-модель'],
    },
    en: {
      m3: ['Upgrade and monitor existing models', 'Experiment with GenAI'],
      m6: ['Internal AI platform or copilot', 'A customer-facing AI product'],
      m12: ['AI as a market-level competitive edge', 'AI-fueled new business model'],
    },
  },
};

export function buildInsights(input: AssessmentInput, category: MaturityCategory): InsightStrings {
  const lang = input.lang;
  const strengths: string[] = [];
  const growth: string[] = [];
  const quickWins: string[] = [];

  for (const s of input.answers.q3_systems) {
    const v = STRENGTHS.systems[lang]?.[s];
    if (v) strengths.push(v);
  }
  const aiStrength = STRENGTHS.ai[lang]?.[input.answers.q4_ai];
  if (aiStrength) strengths.push(aiStrength);
  const dataStrength = STRENGTHS.data[lang]?.[input.answers.q9_data];
  if (dataStrength) strengths.push(dataStrength);
  if (input.answers.q8_team === 'high') strengths.push(STRENGTHS.team[lang].high);

  const aiGrowth = GROWTH.ai[lang]?.[input.answers.q4_ai];
  if (aiGrowth) growth.push(aiGrowth);
  const dataGrowth = GROWTH.data[lang]?.[input.answers.q9_data];
  if (dataGrowth) growth.push(dataGrowth);
  const routineGrowth = GROWTH.routine[lang]?.[input.answers.q2_routine];
  if (routineGrowth) growth.push(routineGrowth);
  if (input.answers.q8_team === 'low') growth.push(GROWTH.team[lang].low);
  if (input.answers.q3_systems.includes('none')) growth.push(GROWTH.systems[lang].none);

  for (const area of input.answers.q5_time_loss) {
    const v = QUICK_WINS_BY_AREA[lang][area];
    if (v) quickWins.push(v);
  }
  if (quickWins.length === 0) {
    quickWins.push(QUICK_WINS_BY_AREA[lang].reporting);
  }

  const labels = ROADMAP_LABELS[lang];
  const roadmapData = ROADMAP_BY_CATEGORY[category][lang];
  const roadmap = [
    { label: labels.m3, items: roadmapData.m3 },
    { label: labels.m6, items: roadmapData.m6 },
    { label: labels.m12, items: roadmapData.m12 },
  ];

  return {
    strengths: strengths.slice(0, 5),
    growth: growth.slice(0, 5),
    quickWins: quickWins.slice(0, 5),
    roadmap,
  };
}
