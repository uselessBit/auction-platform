# SeconDrive.by - Frontend Architecture (`Angular`)

Клиентское приложение электронной торговой площадки **SeconDrive.by** (онлайн-аукционы аварийных и лизинговых авто в РБ).
- **Frontend Lead & UI/UX:** [@usagi-dead](https://github.com/usagi-dead)
- Обзор продукта, тестовые учетные записи, команда и статус монорепозитория находятся в корневом [README.md](../README.md).

---

## Технические стандарты проекта

1. **Компонентная модель и рендеринг:**
   - Строго `standalone: true` и `ChangeDetectionStrategy.OnPush` для всех компонентов.
   - Привязка параметров маршрута напрямую во входные сигналы компонентов через `withComponentInputBinding()` (`input.required<string>()`).
   - Прокрутка к якорям и восстановление позиции скролла через `withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })`.
2. **Паттерны реактивности:**
   - Синхронный стейт и производные данные строятся на `signal()`, `computed()` и `toSignal()`.
   - Асинхронные операции и потоки событий строятся на `RxJS` с безопасным завершением подписок через `AsyncPipe` или `DestroyRef` / `takeUntilDestroyed()`.
3. **Строгая типизация и иммутабельность:**
   - TypeScript `strict: true`, внедрение зависимостей через функцию `inject()`.
   - Реактивные формы на базе `NonNullableFormBuilder` и строго типизированных `FormControl`.
   - Конфигурационные словари типизируются через `Readonly<Record<UnionKey, ItemInterface>>`, неизменяемые списки - через `readonly ItemInterface[]`, отслеживание в `@for` ведется строго по уникальным примитивным ключам.
4. **SSR и гидратация (`@angular/ssr`):**
   - Серверный рендеринг на Express (`server.ts`) с `provideClientHydration()`.
   - Изоляция браузерных API (`localStorage`, `IntersectionObserver`, `requestAnimationFrame`) через `PLATFORM_ID` / `isPlatformBrowser()` и `afterNextRender()`.

---

## Карта модулей `src/app/`

```text
src/app/
├── core/
│   ├── api/               # InjectionToken<ApiConfig> для конфигурации окружения
│   ├── guards/            # Функциональные гарды маршрутов (authGuard)
│   ├── interceptors/      # Функциональный authInterceptor (Bearer + очередь 401 refresh)
│   ├── mock/              # Реактивные моки лотов, ставок, пользователей и банковских холдов
│   ├── models/            # Доменные контракты (Lot, LotDetails, LotStatus, User, KycStatus, HoldStatus)
│   └── services/          # AuthService, LotsService, FinanceService, FavoritesService, LotTimerService
├── features/
│   ├── catalog/           # Активные торги (/catalog) и архив завершенных лотов (/catalog/ended)
│   ├── auction/           # Страница лота (/lots/:id): галерея, ТТХ, сводка лидера, допуск и форма ставок
│   ├── about/             # О компании (/about): кейс выгоды лота, поставщики, инспекция, SVG-карта терминалов, B2B
│   ├── rules/             # Правила (/rules): sticky Scroll-Spy сайдбар, матрица KYC, цикл статусов, калькулятор 10% холда, FAQ
│   ├── profile/           # Личный кабинет (/profile): данные профиля и избранное (в разработке)
│   ├── admin/             # Панель создания лота (/admin/create) (в разработке)
│   └── not-found/         # Wildcard-страница 404 (**)
├── layout/
│   └── header/            # Шапка приложения с навигацией и синхронизацией профиля
└── shared/
    ├── components/        # LotCard, LotStatusBadge, BidStatusBadge, Currency, PillTabs, AuthModal, ConfirmDialog
    ├── config/            # Единые визуальные словари статусов лотов
    ├── pipes/             # Кастомные чистые пайпы (MaskPipe)
    └── validators/        # Кастомные валидаторы реактивных форм
```

---

## Основные команды (`frontend/`)

| Команда | Назначение |
| :--- | :--- |
| `npm start` | Запуск dev-сервера (`http://localhost:4200/`) |
| `npm run build` | Production-сборка клиентского и серверного бандлов + пререндер маршрутов в `dist/auction-web` |
| `npm run serve:ssr:auction-web` | Запуск собранного Express SSR-сервера |
| `npm test` | Запуск Unit-тестов (`Karma` + `Jasmine`) |
| `npm run format` | Автоформатирование кода (`Prettier` + `prettier-plugin-tailwindcss`) |
