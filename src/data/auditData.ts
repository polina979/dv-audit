import type { AuditSection } from '@/types/audit';

export const initialAuditData: AuditSection[] = [
  {
    id: 'client-product',
    number: 1,
    title: 'Клиент, продукт и воронка',
    description: 'Анализ продукта, рынка и маркетинговой воронки клиента',
    icon: 'Building2',
    items: [
      {
        id: '1.1.1',
        title: 'Продукт клиента',
        description: 'Четкое понимание продукта/услуги клиента',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.1.2',
        title: 'Изучить клиента, определить вертикаль',
        description: 'Определение отрасли и специфики бизнеса',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.1.3',
        title: 'Проверка сайта/приложения и UX',
        description: 'Базовая проверка пользовательского опыта и воронки конверсии',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.1.4',
        title: 'Этап развития клиента',
        description: 'Новый бренд / запуск / рост / зрелость',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '1.1.5',
        title: 'Конкурентное преимущество',
        description: 'Определение УТП и позиционирования',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '1.1.6',
        title: 'Кейсы и best practices по вертикали',
        description: 'Наличие референсов и успешных практик для отрасли',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '1.2.1',
        title: 'Воронка клиента: кампании и подход',
        description: 'Структура кампаний соответствует воронке продаж',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.2.2',
        title: 'Цели кампаний и бриф',
        description: 'Разбор кампаний по целям и соответствие брифу',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.2.3',
        title: 'Соответствие целей кампаний и IO',
        description: 'Цели кампаний совпадают с целями Insertion Order',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.2.4',
        title: 'Настройки IO: bidding, goal, KPI',
        description: 'Проверка настроек ставок, целей и KPI на уровне IO',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.2.5',
        title: 'Настройки line item: bidding, goal, KPI, Floodlight',
        description: 'Проверка настроек на уровне line item',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '1.2.6',
        title: 'Форматы и соответствие целям',
        description: 'Используемые форматы соответствуют целям кампании',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '1.2.7',
        title: 'Тест брендформ при бюджете 30-50k+/мес',
        description: 'Рекомендация тестирования brandformance подхода',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '1.2.8',
        title: 'Стандартный флоу оптимизаций',
        description: 'Предложение стандартного флоу оптимизаций по типу кампании',
        status: 'pending',
        priority: 'medium'
      }
    ]
  },
  {
    id: 'technical',
    number: 2,
    title: 'Техника: аккаунт, линковки, CM360',
    description: 'Проверка технических настроек DV360 и Campaign Manager',
    icon: 'Settings',
    items: [
      {
        id: '2.1.1',
        title: 'DV360 не слинкован с CM: Partner level checks',
        description: 'Общий targeting, разрешение YT, Enhanced automation settings',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.1.2',
        title: 'DV360 не слинкован с CM: Advertiser level',
        description: 'Версия SDF, YouTube tracking, общие таргетинги, линковки',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.1.3',
        title: 'DV360 слинкован с CM: Partner level checks',
        description: 'Общий targeting, YT permission, Enhanced automation',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.1.4',
        title: 'DV360 слинкован с CM: Advertiser level',
        description: 'SDF версия, связка с CM, YT tracking, линковки с GA/GAds',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.1',
        title: 'CM360 для аналитики: Floodlight config',
        description: 'Окна атрибуции 90 дней, Path to conversion, Enhanced attribution',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.2',
        title: 'CM360: Tags и интеграции',
        description: 'Связка с Ads Data Hub, GTM, GA, линковка с DV360',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.3',
        title: 'CM360: MMP и Custom Floodlight variables',
        description: 'Интеграции с MMP, веб и мобильные ивенты, аудитории 540/30 дней',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '2.2.4',
        title: 'CM360 для адсервинга: Campaign dates',
        description: 'Проверка дат окончания кампаний, landing pages, Event tags',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.5',
        title: 'CM360: Attribution windows',
        description: 'Окна атрибуции на уровне кампании корректны',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.6',
        title: 'CM360: Site ID корректность',
        description: 'Site ID в DV360 соответствует настройкам CM',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.7',
        title: 'CM360: Статус сущностей Active',
        description: 'Landing pages назначены, даты placements корректны',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '2.2.8',
        title: 'CM360: Структура по девайсам/ОС',
        description: 'Разделение по ОС/этапам воронки, исключение невалидных ОС',
        status: 'pending',
        priority: 'medium'
      }
    ]
  },
  {
    id: 'conversions',
    number: 3,
    title: 'Конверсии и измерение',
    description: 'Настройка конверсий, Floodlight и атрибуции',
    icon: 'Target',
    items: [
      {
        id: '3.1.1',
        title: 'Конверсионная цепочка',
        description: 'Изучение количества Floodlight/событий в цепочке',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.1.2',
        title: 'Цели оптимизации соответствуют брифу',
        description: 'Проверка используемых целей для оптимизации',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.2.1',
        title: 'DV360 без CM: MMP интеграции',
        description: 'Интеграции с MMP в Floodlight group',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.2.2',
        title: 'DV360 без CM: Conversion window',
        description: 'Настройка окна конверсии корректна',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.2.3',
        title: 'DV360 без CM: Линковка с GTM',
        description: 'Корректная интеграция с Google Tag Manager',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.2.4',
        title: 'DV360 без CM: Активные Floodlight',
        description: 'Веб и мобильные Floodlight активны и передают данные',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.2.5',
        title: 'DV360 без CM: Custom variables',
        description: 'Использование Custom Floodlight variables',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '3.2.6',
        title: 'DV360 без CM: Аудитории по пикселям',
        description: 'По 2 аудитории на пиксель: 540д и 30д',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '3.3.1',
        title: 'DV360 с CM: MMP интеграции',
        description: 'Firebase, app attribution настроены',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.3.2',
        title: 'DV360 с CM: Custom variables naming',
        description: 'Корректный нейминг Custom Floodlight variables',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '3.3.3',
        title: 'DV360 с CM: Мобильные ивенты',
        description: 'Мобильные ивенты по всей воронке настроены',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.3.4',
        title: 'DV360 с CM: Веб-ивенты',
        description: 'Веб-ивенты по всей воронке настроены',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.3.5',
        title: 'DV360 с CM: Данные по пикселям',
        description: 'Наличие данных по всем активным пикселям',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '3.3.6',
        title: 'DV360 с CM: Аудитории 540/30 дней',
        description: 'Аудитории по пикселям созданы с правильными окнами',
        status: 'pending',
        priority: 'medium'
      }
    ]
  },
  {
    id: 'structure',
    number: 4,
    title: 'Структура кампаний, таргетинг и санитарные настройки',
    description: 'Проверка структуры, таргетинга и brand safety',
    icon: 'LayoutGrid',
    items: [
      {
        id: '4.1.1',
        title: 'Логика построения кампаний и IO/LI',
        description: 'Структура по целям, аудиториям, гео',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.1.2',
        title: 'Корректность иерархии и сегментации',
        description: 'Правильная вложенность и логика разделения',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.1.3',
        title: 'Нейминг и соответствие содержимому',
        description: 'Названия отражают содержание кампаний',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.1.4',
        title: 'Периоды активности на всех уровнях',
        description: 'Даты флайта корректны на всех уровнях',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.1.5',
        title: 'Бюджеты, дневные спенды и ставки',
        description: 'Бюджетные настройки корректны',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.1.6',
        title: 'Тесты форматов/креативов/стратегий',
        description: 'Наличие тестовых кампаний и экспериментов',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.1.7',
        title: 'Оптимизационные модели и Custom Bidding',
        description: 'Модели соответствуют целям, Custom Bidding используется',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.1.8',
        title: 'Уровень кампании: даты и frequency cap',
        description: 'Даты флайта и частотные ограничения',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.1.9',
        title: 'Уровень IO: тип, бюджет, KPI',
        description: 'Тип IO vs цели, бюджеты, модель оптимизации',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.1',
        title: 'LI: Deals and Packages',
        description: 'Настройка сделок и пакетов',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.2.2',
        title: 'LI: Device/OS, язык, гео',
        description: 'Таргетинг по устройствам, языку, географии',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.3',
        title: 'LI: Аудитории таргетинга и исключения',
        description: 'Настройка аудиторий и негативного таргетинга',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.4',
        title: 'LI: Environment и Optimized targeting',
        description: 'Настройки окружения и оптимизированного таргетинга',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.2.5',
        title: 'LI: Frequency и даты флайта',
        description: 'Частотные ограничения и периоды',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.6',
        title: 'LI: Budget, pacing, Bid strategy',
        description: 'Бюджет, pacing и стратегия ставок',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.7',
        title: 'LI: Пиксели и окна атрибуции',
        description: 'Пиксели по воронке в Conversion tracking',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.8',
        title: 'YT Ad group: аудитории и placements',
        description: 'Аудитории, placements, keywords, categories',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.2.9',
        title: 'YT Ads: наличие креативов под все форматы',
        description: 'Креативы для всех используемых форматов',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.3.1',
        title: 'Quality инвентаря: Authorized sellers',
        description: 'Уровни Authorized sellers соответствуют объему',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.3.2',
        title: 'Brand safety и тематика',
        description: 'Настройки brand safety соответствуют тематике',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '4.3.3',
        title: 'Viewability на уровне LI',
        description: 'Настройки видимости настроены',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.3.4',
        title: 'Исключения нерелевантного контента',
        description: 'Apps & URLs, Keywords, Categories исключены',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.3.5',
        title: 'Black lists',
        description: 'Черные списки площадок настроены',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '4.3.6',
        title: 'Day & time settings',
        description: 'Настройки дня и времени показа',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '4.3.7',
        title: 'User-rewarded content',
        description: 'Настройка вознаграждаемого контента по вертикали',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '4.3.8',
        title: 'Позиция в контенте',
        description: 'Настройки позиции при необходимости',
        status: 'pending',
        priority: 'low'
      }
    ]
  },
  {
    id: 'creatives',
    number: 5,
    title: 'Креативы и контентная стратегия',
    description: 'Проверка креативов, форматов и контентной стратегии',
    icon: 'Image',
    items: [
      {
        id: '5.1.1',
        title: 'YT: Статус модерации',
        description: 'Все креативы прошли модерацию',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.1.2',
        title: 'YT: Наличие креативов под все форматы',
        description: 'Креативы для всех используемых YT форматов',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.1.3',
        title: 'YT: Количество CTA',
        description: 'Достаточное количество призывов к действию',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.1.4',
        title: 'YT: Посадки и UTM',
        description: 'Корректность landing pages и UTM-меток',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.1.5',
        title: 'YT: Трекер CM',
        description: 'Наличие трекера Campaign Manager при использовании',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.1.6',
        title: 'YT: Different landing page for mobile',
        description: 'Отдельные посадочные для мобильных устройств',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.1.7',
        title: 'Non-YT: Статус модерации',
        description: 'Все креативы прошли модерацию',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.1.8',
        title: 'Non-YT: Ресайзы и длительности видео',
        description: 'Достаточное количество ресайзов и вариантов длительности',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.1.9',
        title: 'Non-YT: Тексты для Native formats',
        description: 'Все необходимые тексты для нативных форматов',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.1.10',
        title: 'Non-YT: Корректность посадок, UTM',
        description: 'Landing pages и UTM-метки корректны',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.1.11',
        title: 'Общее: Количество креативов vs бюджет',
        description: 'Адекватное количество креативов для бюджета',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.1',
        title: 'Мобильные и десктопные форматы',
        description: 'Наличие форматов для всех устройств',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.2.2',
        title: 'Динамические креативы',
        description: 'Использование динамических креативов где уместно',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.3',
        title: 'Различия по стадиям воронки',
        description: 'Креативы адаптированы под awareness/consideration/action',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.2.4',
        title: 'Видео-креативы',
        description: 'Наличие видео-креативов в миксе',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.5',
        title: 'Адаптация под аудитории/сегменты',
        description: 'Креативы адаптированы под разные сегменты',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.6',
        title: 'Ключевые размеры дисплейных баннеров',
        description: 'Наличие всех необходимых размеров баннеров',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.2.7',
        title: 'Четкий брендинг и логотип',
        description: 'Логотип виден, брендинг четкий',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.2.8',
        title: 'Ясный оффер и CTA',
        description: 'Предложение понятно, CTA четкий',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.2.9',
        title: 'Соответствие креативов посадочным',
        description: 'Креативы соответствуют содержанию landing pages',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '5.2.10',
        title: 'YT: Несколько хронометражей',
        description: 'Варианты длительности видео для тестов',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.11',
        title: 'YT: Варианты заголовков/описаний',
        description: 'Несколько вариантов текстов для тестирования',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.12',
        title: 'YT: Ресайзы под Shorts',
        description: 'Вертикальные форматы для Shorts',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.13',
        title: 'YT: Логотип в первые 5 секунд',
        description: 'Брендинг в начале ролика',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '5.2.14',
        title: 'Яркость и привлечение внимания',
        description: 'Креативы способны зацепить внимание',
        status: 'pending',
        priority: 'medium'
      }
    ]
  },
  {
    id: 'audiences',
    number: 6,
    title: 'Аудитории и data-стратегия',
    description: 'Анализ аудиторий и data-driven подхода',
    icon: 'Users',
    items: [
      {
        id: '6.1',
        title: 'Изучение вертикали и сетапа',
        description: 'Анализ использования аудиторий в кампаниях/IO/LI',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '6.2',
        title: 'Audience insights',
        description: 'Использование audience insights и рекомендованных аудиторий',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '6.3',
        title: 'Google аудитории (Affinity, In-market)',
        description: 'Корректность применения Google аудиторий',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '6.4',
        title: 'YouTube-аудитории',
        description: 'Правильное использование YT-аудиторий',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '6.5',
        title: 'Комбинированные аудитории',
        description: 'Логика сборки combined аудиторий',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '6.6',
        title: 'Custom affinity/intent',
        description: 'Количество и наполненность кастомных аудиторий',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '6.7',
        title: '3P аудитории',
        description: 'Наличие и использование сторонних аудиторий',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '6.8',
        title: 'Floodlight аудитории (ретаргетинг)',
        description: 'Избыточность списка, LAL аудитории',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '6.9',
        title: 'Рекомендации по аудиториям под вертикаль',
        description: 'Отдельный лист рекомендаций Google/Custom/3P/Combined',
        status: 'pending',
        priority: 'medium'
      }
    ]
  },
  {
    id: 'deals',
    number: 7,
    title: 'Deals, инвентарь, доп. продукты',
    description: 'Анализ сделок, инвентаря и дополнительных продуктов',
    icon: 'Handshake',
    items: [
      {
        id: '7.1.1',
        title: 'Объемы и соотношение с рынком',
        description: 'Бюджеты клиента в контексте рынка',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.1.2',
        title: 'Доля non-YT инвентаря',
        description: 'Баланс между YT и другими инвентарями',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.1.3',
        title: 'Наличие лайнов с whitelist',
        description: 'Использование белых списков площадок',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.1.4',
        title: 'Топ-перформ площадки в отчетах',
        description: 'Анализ лучших площадок по результатам',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.1.5',
        title: 'Instant deals для display и OLV',
        description: 'Сбор instant deals по вертикали',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '7.1.6',
        title: 'Релевантные паблишеры в marketplace',
        description: 'Список подходящих издателей',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.1.7',
        title: 'Модель реализации placements',
        description: 'Понимание как паблишеры реализуют размещения',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.1.8',
        title: 'Рекомендации по PG и PMP',
        description: 'Рекомендации programmatic guaranteed и private marketplace',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '7.1.9',
        title: 'Тренинг по работе со сделками',
        description: 'Необходимость обучения работе с deals',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '7.2.1',
        title: 'BLS (Brand Lift Study)',
        description: 'Запуск BLS при достаточных объемах',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.2.2',
        title: 'Search Lift',
        description: 'Возможность запуска Search Lift',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.2.3',
        title: 'Результаты прошлых BLS/Search Lift',
        description: 'Просмотр и анализ предыдущих исследований',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.2.4',
        title: 'A/B тесты',
        description: 'Использование A/B тестирования',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '7.2.5',
        title: 'Аудио-реклама',
        description: 'Рекомендация аудио при сильном awareness',
        status: 'pending',
        priority: 'low'
      }
    ]
  },
  {
    id: 'budget',
    number: 8,
    title: 'Бюджет, стратегия, комиссии',
    description: 'Анализ бюджета, стратегии и скрытых комиссий',
    icon: 'DollarSign',
    items: [
      {
        id: '8.1.1',
        title: 'Новые возможности DV360',
        description: 'Lead gen, masthead, сделки, 3P, CTV, BLS - что не используется',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '8.1.2',
        title: 'Актуальные кейсы по вертикали',
        description: 'Приложить релевантные кейсы',
        status: 'pending',
        priority: 'medium'
      },
      {
        id: '8.1.3',
        title: 'Собственные решения',
        description: 'Дашборды, финтехометр, YT perf shorts и т.п.',
        status: 'pending',
        priority: 'low'
      },
      {
        id: '8.2.1',
        title: 'Partner costs',
        description: 'Проверка Partner costs на уровне партнера',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '8.2.2',
        title: 'Default partner revenue model',
        description: 'Модель дохода партнера по умолчанию',
        status: 'pending',
        priority: 'high'
      },
      {
        id: '8.2.3',
        title: 'Revenue model / markup на уровне LI',
        description: 'Проверка маркапа на уровне line item',
        status: 'pending',
        priority: 'high'
      }
    ]
  }
];
