import en from "./en.json";

const ru = {
  ...en,
  common: {
    ...en.common,
    save: "Сохранить", cancel: "Отмена", close: "Закрыть", loading: "Загрузка…",
    confirm: "Подтвердить", back: "Назад", search: "Поиск", edit: "Изменить",
    delete: "Удалить", create: "Создать", restore: "Восстановить", retry: "Повторить",
    yes: "Да", no: "Нет", actions: "Действия", saveChanges: "Сохранить изменения",
    saved: "Сохранено.", savedWithBackup: "Сохранено. Резервная копия создана.",
    backToAccounts: "Назад к аккаунтам", steamNotDetected: "Steam не обнаружен",
    selectAccount: "Выберите аккаунт", accountFallback: "Аккаунт {{id}}"
  },
  shell: {
    tagline: "CS2 CONFIG TOOLKIT", language: "Язык", navigation: "Навигация", personalization: "Персонализация",
    nav: { overview: "Обзор", accounts: "Аккаунты", compare: "Сравнение", settings: "Оформление" },
    theme: { toggle: "Сменить тему", light: "Светлая", dark: "Тёмная" }
  },
  dashboard: {
    eyebrow: "ВАШЕ ПРОСТРАНСТВО CS2", welcome: "Добро пожаловать в GhostyVdom",
    subtitle: "Аккаунты Steam, настройки Counter-Strike 2 и инструменты конфигурации — в одном месте.",
    refresh: "Обновить", heroBadge: "ЦЕНТР УПРАВЛЕНИЯ КОНФИГАМИ", heroTitle: "Твои конфиги. Твои аккаунты. Твой контроль.",
    heroText: "Управляй профилями Steam, настраивай CS2 и переноси конфигурации между аккаунтами, сохраняя свои предпочтения.",
    openAccounts: "Управление аккаунтами", compare: "Сравнить конфиги", accounts: "Аккаунты Steam",
    accountsHint: "Профилей найдено на этом ПК", binds: "Бинды", bindsHint: "Всего найдено клавиш",
    settings: "Параметры", settingsHint: "ConVars во всех профилях", storage: "Папка CS2",
    storageHint: "Состояние папки конфигураций Steam", connected: "Подключена", notConnected: "Не найдена",
    profileTitle: "Обзор аккаунта", profileSubtitle: "Последний активный профиль Steam на этом устройстве",
    steamAccount: "Аккаунт Steam", openProfile: "Открыть профиль",
    noAccounts: "Профили CS2 не найдены. Проверь папку Steam во вкладке «Аккаунты».",
    lastUpdated: "Обновлено", quickActions: "Быстрые действия", manageAccounts: "Управление Steam-аккаунтами",
    compareConfigs: "Сравнение конфигов", personalize: "Настроить лаунчер",
    community: "БОНУС СООБЩЕСТВА", reviewTitle: "Оставь честный отзыв",
    reviewText: "Расскажи другим игрокам, что понравилось, а что можно улучшить. После покупки за настоящий отзыв может быть доступен небольшой бонус.",
    reviewNote: "Бонус не зависит от оценки в 5 звёзд или положительного отзыва — честное мнение приветствуется.",
    store: "ОФИЦИАЛЬНЫЙ МАГАЗИН", storeText: "Перейди в официальный магазин GhostyVdom на FunPay, чтобы посмотреть предложения и связаться с продавцом.",
    visitStore: "Открыть магазин GhostyVdom"
  },
  settings: {
    eyebrow: "НАСТРОЙ ПОД СЕБЯ", title: "Внешний вид и настройки",
    subtitle: "Выбери оформление и анимации. Настройки сохраняются на этом устройстве.",
    colorTheme: "Полные темы интерфейса", colorThemeHint: "Меняется вся цветовая палитра приложения, а не только цвет акцента.",
    appearance: "Режим отображения и анимации", appearanceHint: "Настрой базовую тему и плавность интерфейса.",
    dark: "Тёмная тема", light: "Светлая тема", motionOn: "Анимации: включены", motionOff: "Анимации: выключены"
  },
  accounts: {
    ...en.accounts,
    title: "Аккаунты Steam",
    description: "Управляйте конфигурациями CS2, сравнивайте и переносите настройки между аккаунтами",
    compareButton: "Сравнить аккаунты",
    configureSteamPath: "Выбрать папку Steam",
    empty: { title: "Аккаунты CS2 не найдены", description: "В этой установке Steam не найдена папка конфигураций CS2 (userdata/<id>/730)." },
    displayMode: { fullscreen: "Полный экран", borderless: "Окно без рамок", windowed: "Оконный режим" },
    badges: { recentLogin: "Недавний вход", autoLogin: "Автовход", noLocalProfile: "Нет локального профиля" },
    card: { actions: "Действия аккаунта", open: "Открыть", openFolder: "Открыть папку конфигов", binds_one: "{{count}} биндинг", binds_other: "{{count}} биндингов", convars_one: "{{count}} параметр", convars_other: "{{count}} параметров" }
  },
  compare: {
    ...en.compare,
    title: "Сравнение аккаунтов", description: "Посмотрите различия конфигураций между двумя аккаунтами",
    accountA: "Аккаунт A", accountB: "Аккаунт B", submit: "Сравнить",
    onlyDiffs: "Показывать только различия", transferAB: "Перенести из A → B…",
    identical: "Конфигурации идентичны.", convar: "Параметр", status: "Статус",
    statusDifferent: "Отличается", statusOnlyA: "Только в A", statusOnlyB: "Только в B",
    groups: { video: "Видео", crosshair: "Прицел", viewmodel: "Viewmodel", mouse: "Мышь", radarHud: "Радар/HUD", binds: "Бинды", others: "Прочее" }
  },
  detail: {
    ...en.detail,
    tabs: { overview: "Обзор", edit: "Редактор", binds: "Бинды", convars: "Параметры", files: "Файлы", backups: "Резервные копии", screenshots: "Скриншоты" },
    runningWarning: { title: "Steam/CS2 запущен", description: "Закройте CS2 и Steam перед редактированием — Steam Cloud может перезаписать изменения." }
  },
  crosshair: { ...en.crosshair, title: "Прицел", style: "Стиль", color: "Цвет", size: "Размер", gap: "Зазор", thickness: "Толщина", dot: "Точка в центре", outline: "Обводка", alpha: "Прозрачность", opaque: "Непрозрачный", previewAria: "Предпросмотр прицела" },
  binds: { ...en.binds, searchPlaceholder: "Поиск по клавише или команде…", discard: "Отменить", key: "Клавиша", command: "Команда", commandPlaceholder: "Команда (например, \"+jump\")", empty: "Для этого аккаунта бинды не найдены.", emptySearch: "Совпадений не найдено.", duplicateKey: "Для этой клавиши уже есть бинд — измените существующую строку", editBind: "Изменить бинд", removeBind: "Удалить бинд", undoRemove: "Отменить удаление", addBind: "Добавить бинд" },
  convars: { ...en.convars, searchPlaceholder: "Поиск параметра…", edited: "изменён", machineReadonly: "Системные параметры (только чтение)", empty: "Пользовательские параметры не найдены.", emptySearch: "Параметры не найдены." },
  files: { ...en.files, fileLabel: "Файл", save: "Сохранить файл", saved: "Файл сохранён.", savedWithBackup: "Файл сохранён. Резервная копия создана.", contentAria: "Содержимое файла" },
  backups: { ...en.backups, create: "Создать копию", createNow: "Создать резервную копию", created: "Резервная копия создана", restored: "Резервная копия восстановлена", date: "Дата", files: "Файлы", empty: { title: "Резервных копий пока нет", description: "Копии автоматически создаются перед изменениями или вручную кнопкой выше." } },
  transfer: { ...en.transfer, title: "Перенос конфигураций", description: "Копирует выбранные разделы из исходного аккаунта в целевой.", action: "Перенести конфиги…", actionTo: "Перенести конфиги в…", from: "Источник", to: "Назначение", sections: "Разделы", submit: "Перенести", selectBoth: "Выберите исходный и целевой аккаунты", sameAccount: "Исходный и целевой аккаунты должны различаться", selectSection: "Выберите хотя бы один раздел" }
};

export default ru;
