<div align="center">

# SeconDrive.by (Auction Platform)

**English** · [Русский](./README.ru.md)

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

B2B/B2C online car auction platform for salvage, insurance, and leasing vehicles in Belarus (settlements in `BYN`).

> **Monorepo status:** The Angular SSR frontend (`frontend/`) is in active development and works end-to-end on top of a reactive RxJS mock layer (simulated network latency, auth token refresh queue, and deposit holds). `backend/` (Go), `api/` (OpenAPI), and `deployments/` (Docker Compose) are prepared for the server layer.

---

## Screenshots

<p align="center">
  <img src="frontend/docs/screenshots/lot-active-bidding.png" alt="Active lot and live bidding" width="100%" />
</p>

| Active Catalog (`/catalog`) | 4-Step Bid Access Control (`/lots/:id`) |
| :---: | :---: |
| ![Active catalog](frontend/docs/screenshots/catalog.png) | ![Bid access control and VIN masking](frontend/docs/screenshots/lot-access-control.png) |

| About & Deal Breakdown (`/about`) | Rules, KYC & Hold Calculator (`/rules`) |
| :---: | :---: |
| ![About SeconDrive.by](frontend/docs/screenshots/about.png) | ![Auction rules and lot lifecycle](frontend/docs/screenshots/rules.png) |

---

## Implemented Features

### 1. Auction Engine & Lot Page (`/lots/:id`)
- **5 lot states (`LotStatus`):** `upcoming`, `active`, `finished`, `sold`, and `cancelled`.
- **4-step bid access control (`LotBidBlockedComponent`):** guides users through Auth -> SMS/Email verification -> Passport KYC -> 10% security deposit hold (`pre_auth`), with VIN masking for guests.
- **Bidding panel (`LotBidFormComponent`):** quick increment buttons (`+1`, `+2`, `+5`, `+10` steps), custom bid input with minimum step validation, confirmation modal, and reactive countdown timer.
- **HD gallery:** angle navigation and fullscreen viewer with zoom and pan.

### 2. Multi-Step Auth, KYC & Security
- **Auth modal (`AuthModalComponent`):** sign-in, sign-up with password strength check and `+375` phone formatting, two-channel contact verification (`SMS` + `Email` codes with resend timer), and Belarus ID/passport KYC form.
- **Race-condition-safe `authInterceptor`:** attaches `Bearer` tokens, intercepts `401 Unauthorized`, and queues parallel requests via `BehaviorSubject` (`filter` + `take(1)` + `switchMap`) while `refreshToken()` completes.

### 3. Catalog, Info Pages & UI Kit
- **Active (`/catalog`) and ended (`/catalog/ended`) auctions** with per-card isolated countdown timers (`providers: [LotTimerService]`).
- **About page (`/about`):** deal profit breakdown powered by `LotsService`, inspection checklist, and interactive terminal map (Minsk, Grodno, Brest).
- **Rules page (`/rules`):** SSR-safe sticky `Scroll-Spy` TOC (`IntersectionObserver` + `afterNextRender`), downloadable PDF docs, interactive lot lifecycle diagram, non-linear 10% deposit hold calculator (`TuiSlider` + `toSignal()` + `computed()`), and FAQ accordion.
- **Reusable `PillTabsComponent`:** 2D animated pill indicator (`contentChildren` + `PillTabDirective`) with hydration-safe initial positioning.

---

## Architecture Highlights

- **Standalone + `OnPush` everywhere:** no `NgModule`s; UI updates are driven by Angular Signals (`signal`, `computed`, `effect`, `input`, `output`) and `AsyncPipe`.
- **Signals vs RxJS:** Signals handle synchronous UI state and derived values; RxJS handles async HTTP streams, mock latency, timers, and interceptor request queuing.
- **SSR-safe (`@angular/ssr`):** browser-only APIs (`localStorage`, `window`, `IntersectionObserver`, `requestAnimationFrame`) are guarded with `isPlatformBrowser` and `afterNextRender`.

---

## Demo Accounts

All mock accounts share the same credentials:
- **Password:** `12345678`
- **SMS / Email code:** `1234`

| Role / Scenario | Email | Profile State | What to Check |
| :--- | :--- | :--- | :--- |
| **Guest** | *Not signed in* | Anonymous | Masked VIN (`8 of 17` chars), step `1 of 4` on `/lots/19345` |
| **Verified bidder** | `alex.novik@yandex.by` | KYC `approved` + 10% hold on lot `19345` | Full access to quick and custom bids on `/lots/19345` |
| **No deposit** | `no.deposit@yandex.by` | KYC `approved`, no hold | 10% security deposit modal (step `4 of 4`) |
| **KYC required** | `no.kyc@yandex.by` | Contacts verified, KYC `none` | Blocked at step `3 of 4`, passport/ID verification form |
| **KYC pending** | `novice@mail.ru` | KYC `pending` | Moderation waiting state (`15 - 30 min`) |
| **Unverified contacts** | `unverified@mail.ru` | Phone not confirmed | Contact verification flow with code `1234` |
| **B2B dealer** | `dealer@autobid.by` | Role `b2b`, KYC `approved` | Corporate account profile |
| **Blocked account** | `blocked@mail.ru` | `isBlocked: true` | Access denied error handling on login |

---

## Monorepo Structure

```text
auction-platform/
├── frontend/                  # Angular 21 SSR application
│   └── src/app/
│       ├── core/              # Domain models, services, DI tokens, guards, JWT interceptor, mocks
│       ├── features/          # Lazy features: catalog, auction, about, rules, profile, admin, not-found
│       ├── layout/            # App shell (Header with PillTabs navigation)
│       └── shared/            # UI kit (LotCard, Currency, LotStatusBadge, PillTabs, AuthModal)
├── api/                       # OpenAPI contract specs
├── backend/                   # Go backend scaffold
└── deployments/               # Docker Compose infrastructure
```

More frontend details are in [frontend/README.md](frontend/README.md).

---

## Local Setup

Requires **Node.js 18.19+ / 20+** and **npm 9+**.

### Development server
```bash
cd frontend
npm install
npm start
```
Runs at `http://localhost:4200/`.

### Production build & SSR preview
```bash
cd frontend
npm run build
npm run serve:ssr:auction-web
```

---

## Roadmap

- [x] Routing shell, lazy-loaded features, `withComponentInputBinding()`, and functional guards
- [x] Hierarchical DI, per-card lot timers, and catalog card decomposition
- [x] Multi-step auth, contact/KYC verification, and `authInterceptor` with `401` request queue
- [x] Lot page (`/lots/:id`), About page (`/about`), and Rules page with hold calculator (`/rules`)
- [ ] Reactive catalog search and multi-filters (`debounceTime`, `switchMap`, `shareReplay`)
- [ ] Live bid stream (WebSocket mock), `exhaustMap` bid protection, and anti-sniping timer
- [ ] User profile (`/profile`) and lot creation form with custom `ControlValueAccessor` (`/admin/create`)
- [ ] Unit tests for pipes, services, and components (`Jasmine` / `Karma`)

---

## Team

| Area | Developer | Responsibilities |
| :--- | :--- | :--- |
| **Frontend & UI/UX** | **[@usagi-dead](https://github.com/usagi-dead)** | Angular SSR architecture, Signals/RxJS state, design system, UI |
| **Backend & Infra** | **[@shailuishai](https://github.com/shailuishai)** | Go backend, OpenAPI design, database, deployment |
