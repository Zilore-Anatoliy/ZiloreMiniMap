# Changelog — ZiloreMiniMap

Все значимые изменения проекта фиксируются в этом файле (формат SemVer 2.0.0).

## [v0.0.22] — 2026-12-14 (GA)

### Упрощение настроек и подключение к отряду в 1 клик
- **Единый код отряда (`ZSQ2`, `SquadUniversalInviteCodec.cs`):** компактный самодостаточный код с проверкой целостности (SHA-256 тег), который объединяет ключ комнаты (`MM1`), название отряда и параметры сервера. Полная обратная совместимость с `MM1-...` и ссылками Discord/Telegram.
- **Сервер `relay.zilore.app:443` по умолчанию:** работает сразу после установки без ручного ввода хоста/порта (в режиме «Эксперт» сохранена полная поддержка собственного VPS и Direct P2P).
- **Единая панель `SquadQuickConnectPanel`:** позывной, выбор цвета, умная плашка буфера обмена («Войти в 1 клик») и единая строка ввода (Omni-Input) с живым превью теперь на самом верху вкладки `Настройки → Отряд`, а инженерные опции (`Relay`, `TLS Pin`, `Anti-DPI`, `DoH/DoT`, `Ping Probe`) убраны в свёрнутый спойлер «Эксперт».
- **Глобальный режим `Обычный | Эксперт` и 3 пресета:** переключатель в шапке Настроек (по умолчанию — «Обычный», сохраняется в `settings.ini`) и 3 профиля в 1 клик («Стандарт», «Командная игра», «Максимум FPS»).
- **Полный диплинк `zilore://`:** `SquadDeepLinkOpen` и `HandleSquadDeepLinkInvite` передают полный `ZSQ2`, автоматически включают модуль отряда и подключают сервер.
- **Локализация и верификация:** `1 494` ключа на 9 языках, **166 защитных гейтов**, **908+ xUnit-тестов**, `466/466` zero-alloc бенчмарков.

## [v0.0.21] — 2026-12-14 (Build 22018 · GA)

### Архитектура и модульность
- Из `WpfFieldConsoleRuntime` выделены независимые сервисы с интерфейсами в `AppCompositionRoot`: `DisplayViewportService` (`IDisplayViewportService`), `SquadMarkerFilterService` (`ISquadMarkerFilterService`), `HardwareAccelPreferenceStore` (`IHardwareAccelPreferenceStore`).
- Из монолита `infra/relay/src/dns-policy.ts` выделен модуль `infra/relay/src/dns-policy-storage.ts` (атомарный I/O и санитизация конфигурации).
- Из `ZiloreMiniMapKeys/FluentTheme.cs` выделен модуль `FluentTheme.DataGridAndConsole.cs`.
- Расширена политика `EnterpriseArchitecturePolicy` метрикой модульности `EvaluateModularityHealth(...)`.
- Добавлена условная проверка `Condition="Exists('packaging\detect_zones.py')"` в `ZiloreMiniMap.csproj`.

### Сайт, Бот и Холодный старт (r5 Final Polish)
- Сайт (`website/css/style.css`, `index.html`, `en/index.html`, `404.html`): добавлены все 15 недостающих CSS-правил (лайтбоксы `.lightbox-box`/`.lightbox-close`, страница `.error-page`/`.error-card`, `.support-grid`, `.btn-group`, `.steps-row`, `.footer-col`), экранированы 146 `&amp;` в EN-разметке и обновлён кэш-бастер `?v=0021r5`.
- Telegram-бот (`infra/license-bot/`): авто-довыдача `no_stock` заказов при пополнении пула (`fulfillPendingNoStockOrders`), отдельный лимит `600 req/min` для вебхуков, запись удаления просроченных заказов (`order_delete`) и погашения `claim` (`claim_consumed`) в WAL, восстановление `paid` claim-токенов после рестарта, проверка `Content-Type: application/json` (`415`) и `notification_type`.
- Быстрый старт и горячий путь клиента: кэш верификации `InstallationAssets` (убрано повторное SHA-256 хеширование `map-tiles.bin`/`roads.bin`), пропуск холостых записей реестра и `SHChangeNotify` при неизменном пути EXE, асинхронный `VerifyAuthenticodeSignature`, переиспользуемые `peerServerMapScratch`/`seenPeerIdsScratch` и актуальный баннер `v0.0.21 GA` в `Build-ZiloreMiniMap.ps1`.

### Интерфейс и UX
- Компактное перетаскиваемое меню трея Windows 11 (`~465 px`), пристыкованное под мини-картой без наложения, с сохранением позиции (`tray-flyout.ini`, включено в бэкап профиля) и возвратом двойным кликом.
- Адаптивная правая панель `Alt+M`: прозрачная нижняя зона без лишней плашки, чёткий счётчик POI и полная русская локализация «Ближайших ориентиров» с правым бейджем дистанции (`м` / `км`).
- Тихий старт голосовой навигации: полностью исключены ложные фразы о маршруте при отсутствии цели.

### Безопасность и надёжность (165 защитных гейтов · 902+ xUnit)
- Устранены все `RangeError` DoS в `timingSafeEqual` (SHA-256 постоянное время сравнения во всех сервисах Relay / Web-SSH / AWG / HA / PoW / Telemetry).
- Исправлен протокол авто-активации ключей в Telegram-боте (`awaiting_order`, атомарная ротация `.wal.compacting`, 30-минутный TTL и очистка истёкших `pending`-заказов).
- Добавлена DNS-пиннинг защита от SSRF-ребиндинга в `alerts.ts` и `syncSmartDnsToSwissAsync`, обязательная проверка `WebAuthn origin`, PoW на Passkey и защита от утечки TCP/TLS/HTTP-сокетов.
- Усилен `PeerPacketCrypto`: постоянное байтовое сравнение ключа без `ReferenceEquals` и `ClearAllCachedKeys()` по всем потокам.

## [v0.0.18] — 2026-12-13
- Постквантовый отряд (ML-KEM-768 / TLS 1.3), 9 языков локализации (`1 468` ключей), изоляция серверов SCUM и 3-режимная клавиша для 60%/TKL клавиатур.

## [v0.0.17] — 2026-12-13
- Нейроголос DSP v16 (Piper VITS ONNX), снижение SSD-записей на 95% и 160-тайловый кэш карты.
