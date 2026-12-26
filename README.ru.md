<div align="center">

# SeconDrive.by (Auction Platform)

[English](./README.md) · **Русский**

<br />

[![Angular](https://img.shields.io/badge/Angular_21-18181B?style=for-the-badge&logo=angular&logoColor=DD0031)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5.9-18181B?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Angular SSR](https://img.shields.io/badge/Angular_SSR-18181B?style=for-the-badge&logo=angular&logoColor=00BC7D)](https://angular.dev/guide/ssr)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3.4-18181B?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Taiga UI](https://img.shields.io/badge/Taiga_UI_v5-18181B?style=for-the-badge&logoColor=FF7043)](https://taiga-ui.dev/)
[![RxJS](https://img.shields.io/badge/RxJS_7.8-18181B?style=for-the-badge&logo=reactivex&logoColor=B7178C)](https://rxjs.dev/)
[![Go](https://img.shields.io/badge/Go_Backend-18181B?style=for-the-badge&logo=go&logoColor=00ADD8)](https://go.dev/)

</div>

---

Веб-платформа онлайн-аукционов (B2B / B2C) аварийных, страховых и лизинговых автомобилей в Беларуси (расчёты в `BYN`).

> **Статус монорепозитория:** Клиентское приложение (`frontend/`) активно разрабатывается и полностью работает на реактивном RxJS mock-слое (имитация сетевых задержек, очередь обновления токенов и банковские холды). Папки `backend/` (Go), `api/` (OpenAPI) и `deployments/` (Docker Compose) подготовлены под серверную часть.

---

## Скриншоты

<p align="center">
  <img src="frontend/docs/screenshots/lot-active-bidding.png" alt="Карточка активного лота и живые ставки" width="100%" />
</p>

| Каталог активных торгов (`/catalog`) | 4-шаговый контроль допуска (`/lots/:id`) |
| :---: | :---: |
| ![Каталог активных лотов](frontend/docs/screenshots/catalog.png) | ![Контроль допуска и маскирование VIN](frontend/docs/screenshots/lot-access-control.png) |

| О платформе и кейс сделки (`/about`) | Регламент, KYC и калькулятор холда (`/rules`) |
| :---: | :---: |
| ![О платформе SeconDrive.by](frontend/docs/screenshots/about.png) | ![Правила и статусы торгов](frontend/docs/screenshots/rules.png) |

---

## Реализованный функционал

### 1. Аукционный движок и карточка лота (`/lots/:id`)
- **5 состояний лота (`LotStatus`):** `upcoming`, `active`, `finished`, `sold` и `cancelled`.
- **4-шаговый контроль допуска к ставкам (`LotBidBlockedComponent`):** ведёт участника по цепочке Авторизация -> Верификация SMS/Email -> Паспортный KYC -> Заморозка 10% депозита (`pre_auth`), с маскированием VIN-кода для гостей.
- **Панель ставок (`LotBidFormComponent`):** быстрые кнопки повышения (`+1`, `+2`, `+5`, `+10` шагов), ручной ввод с валидацией минимального шага, модальное подтверждение и реактивный таймер.
- **HD-галерея:** переключение ракурсов и полноэкранный просмотр с зумом и перетаскиванием.

### 2. Многошаговая авторизация, KYC и безопасность
- **Модальное окно авторизации (`AuthModalComponent`):** вход, регистрация с проверкой пароля и маской `+375`, двухканальное подтверждение (`SMS` + `Email` с таймером повторной отправки) и анкета верификации документов РБ (паспорт, ID-карта, ВНЖ).
- **`authInterceptor` с защитой от Race Condition:** автоматически добавляет `Bearer`-токен, перехватывает `401 Unauthorized` и ставит параллельные запросы в очередь через `BehaviorSubject` (`filter` + `take(1)` + `switchMap`) до завершения `refreshToken()`.

### 3. Каталог, информационные страницы и UI-кит
- **Активные (`/catalog`) и завершённые (`/catalog/ended`) торги** с отдельным таймером на каждую карточку (`providers: [LotTimerService]`).
- **Страница «О компании» (`/about`):** расчёт выгоды по лоту из `LotsService`, чек-лист осмотра и интерактивная карта терминалов (Минск, Гродно, Брест).
- **Страница «Правила торгов» (`/rules`):** SSR-безопасное оглавление (`Scroll-Spy` на `IntersectionObserver` + `afterNextRender`), скачиваемые PDF-документы, интерактивная схема жизненного цикла лота, калькулятор 10% холда (`TuiSlider` + `toSignal()` + `computed()`) и FAQ-аккордеон.
- **Компонент `PillTabsComponent`:** переиспользуемые табы (`contentChildren` + `PillTabDirective`) с плавным 2D-индикатором и защитой от скачка при гидратации.

---

## Ключевые инженерные решения

- **Standalone + `OnPush` везде:** без `NgModule`, обновления DOM идут через Angular Signals (`signal`, `computed`, `effect`, `input`, `output`) и `AsyncPipe`.
- **Разделение Signals и RxJS:** Signals отвечают за синхронное состояние UI и вычисляемые поля, RxJS за асинхронные потоки, таймеры и координацию запросов в интерсепторе.
- **SSR-безопасность (`@angular/ssr`):** все обращения к `localStorage`, `window`, `IntersectionObserver` и `requestAnimationFrame` защищены через `isPlatformBrowser` и `afterNextRender`.

---

## Тестовые аккаунты (Demo)

Единые данные для всех демо-аккаунтов в mock-слое:
- **Пароль:** `12345678`
- **Код SMS / Email:** `1234`

| Сценарий / Роль | Email | Состояние профиля | Что проверить |
| :--- | :--- | :--- | :--- |
| **Гость** | *Без входа* | Не авторизован | Скрытый VIN (`8 из 17` символов), шаг `1 из 4` на `/lots/19345` |
| **Верифицированный участник** | `alex.novik@yandex.by` | KYC `approved` + 10% холд на лот `19345` | Полный доступ к ставкам на `/lots/19345` |
| **Участник без депозита** | `no.deposit@yandex.by` | KYC `approved`, нет холда | Модалка заморозки 10% депозита (шаг `4 из 4`) |
| **Требуется KYC** | `no.kyc@yandex.by` | Контакты подтверждены, KYC `none` | Блокировка на шаге `3 из 4`, анкета документов РБ |
| **Документы на проверке** | `novice@mail.ru` | KYC `pending` | Статус ожидания модерации (`15 - 30 минут`) |
| **Не подтверждены контакты** | `unverified@mail.ru` | Телефон не подтверждён | Подтверждение контактов кодом `1234` |
| **B2B-дилер** | `dealer@autobid.by` | Роль `b2b`, KYC `approved` | Корпоративный профиль |
| **Заблокированный аккаунт** | `blocked@mail.ru` | `isBlocked: true` | Ошибка отказа в доступе при входе |

---

## Структура монорепозитория

```text
auction-platform/
├── frontend/                  # Основное Angular 21 SSR приложение
│   └── src/app/
│       ├── core/              # Модели, сервисы, DI-токены, гарды, JWT-интерсептор, моки
│       ├── features/          # Ленивые фичи: catalog, auction, about, rules, profile, admin, not-found
│       ├── layout/            # Каркас приложения (Header с навигацией на PillTabs)
│       └── shared/            # UI-кит (LotCard, Currency, LotStatusBadge, PillTabs, AuthModal)
├── api/                       # Спецификация OpenAPI
├── backend/                   # Заготовка бэкенда на Go
└── deployments/               # Конфигурации Docker Compose
```

Подробности по фронтенду описаны в [frontend/README.md](frontend/README.md).

---

## Локальный запуск

Потребуются **Node.js 18.19+ / 20+** и **npm 9+**.

### Режим разработки
```bash
cd frontend
npm install
npm start
```
Приложение откроется на `http://localhost:4200/`.

### Production-сборка и SSR
```bash
cd frontend
npm run build
npm run serve:ssr:auction-web
```

---

## План развития (Roadmap)

- [x] Маршрутизация, ленивая загрузка фич, `withComponentInputBinding()` и функциональные гарды
- [x] Иерархический DI, локальные таймеры лотов и декомпозиция карточек каталога
- [x] Многошаговая авторизация, верификация контактов/KYC и `authInterceptor` с очередью `401`
- [x] Карточка торгов (`/lots/:id`), страница «О компании» (`/about`) и правила с калькулятором холда (`/rules`)
- [ ] Реактивный поиск и мульти-фильтры каталога (`debounceTime`, `switchMap`, `shareReplay`)
- [ ] Живой поток ставок (WebSocket mock), защита кнопки через `exhaustMap` и «Анти-снайпер»
- [ ] Кабинет участника (`/profile`) и форма создания лота с `ControlValueAccessor` (`/admin/create`)
- [ ] Unit-тесты ключевых пайпов, сервисов и компонентов (`Jasmine` / `Karma`)

---

## Команда

| Направление | Разработчик | Зона ответственности |
| :--- | :--- | :--- |
| **Frontend & UI/UX** | **[@usagi-dead](https://github.com/usagi-dead)** | Архитектура Angular SSR, Signals/RxJS, дизайн-система, интерфейсы |
| **Backend & Infra** | **[@shailuishai](https://github.com/shailuishai)** | Бэкенд на Go, проектирование API (OpenAPI), БД, деплой |
