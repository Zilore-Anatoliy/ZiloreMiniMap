<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="website/img/winter-banner-ru-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="website/img/winter-banner-ru-light.svg">
  <img alt="ZiloreMiniMap v0.0.18 — С Наступающим Новым Годом 2027!" src="website/img/winter-banner-ru-dark.svg" width="100%">
</picture>

<img src="website/img/newyear-garland-2027.svg" alt="Новогодняя гирлянда 2027" width="100%" height="26">

### 🎄 С Наступающим Новым Годом 2027! · ZiloreMiniMap v0.0.18 (Winter Edition)

<p>
  <a href="https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest"><img src="website/img/badges/badge-version-v0.0.18.svg" alt="Версия v0.0.18"></a>
  <img src="website/img/badges/badge-windows-x64.svg" alt="Windows 10/11 x64">
  <img src="website/img/badges/badge-9-languages.svg" alt="9 языков">
  <img src="website/img/badges/badge-EAC--Safe.svg" alt="100% EAC-Safe">
  <a href="https://minimap.zilore.app/"><img src="website/img/badges/badge-website.svg" alt="minimap.zilore.app"></a>
</p>

<p>
  <a href="README_EN.md"><strong>English README</strong></a> ·
  <a href="https://minimap.zilore.app/"><strong>Официальный сайт</strong></a> ·
  <a href="https://minimap.zilore.app/squad/"><strong>Портал отряда /squad/</strong></a> ·
  <a href="https://minimap.zilore.app/guide/"><strong>Руководство</strong></a> ·
  <a href="https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest"><strong>Скачать v0.0.18</strong></a>
</p>

</div>

---

# ZiloreMiniMap — Тактическая миникарта, навигатор и отряд для SCUM

**ZiloreMiniMap** — лёгкий внешний оверлей для **SCUM** (Windows 10/11 x64) с плавностью до **144 Гц**, офлайн-маршрутизацией по дорогам острова, живым радаром отряда для Discord / Telegram и 100% безопасностью для **Easy Anti-Cheat** (без чтения памяти игры и внедрения DLL).

---

## Что нового

<!-- RELEASE_NOTES_START -->
### ZiloreMiniMap v0.0.18 (Зимнее обновление · Постквантовая защита · 2026-12-13)
- **Студийное качество женского и мужского нейроголоса (DSP v16):** перекалиброваны модели `ru_RU-irina-medium` и `ru_RU-dmitri-medium` (устранены песок, дрожание формант и проглатывание окончаний), добавлен студийный EQ, естественная теплота и мягкий де-эссер.
- **Постквантовое шифрование отряда (ML-KEM-768):** гибридный обмен ключами FIPS 203 `ML-KEM-768` + `AES-256` с отображением статуса в Командном центре и мягкой совместимостью со старыми ОС.
- **100% локализация интерфейса (9 языков · 1 421 ключ):** все экраны, панели, Командный центр отряда, мастер `Alt+M` и голосовой помощник полностью переведены на 9 языков с мгновенным переключением.
- **Оптимизация RAM, ресурса SSD и защита:** активный бюджет кэша тайлов (`160` тайлов + очистка за 12 с), в 20–50× меньше записей в `automatic.log`, усиленная криптозащита целостности и лицензий и 100% неблокирующий UI.
- **Командный центр отряда:** единый Windows 11 Fluent центр, верхняя панель статуса сервера с кнопкой **«Переподключить»** в 1 клик, умный бэкофф до 90 с и чистый парсинг `IP:порт`.
- **GDPR и конфиденциальность (Zero Telemetry):** официальный документ GDPR добавлен рядом с EULA в установщике и приложении — ноль сбора данных, все журналы и отчёты строго локально.
<!-- RELEASE_NOTES_END -->

---

## Визуальный обзор v0.0.18

| 144 Гц, -95% SSD и режим поверх окон | Часы SCUM, транспорт и GPS |
| :---: | :---: |
| <img src="website/img/preview-v16-perf-topmost.svg" alt="Производительность и режим поверх окон v0.0.18" width="440"> | <img src="website/img/preview-v16-routing-gps.svg" alt="Часы SCUM, транспорт и GPS v0.0.18" width="440"> |
| **Встроенный 3-полевой мастер отряда (`Alt+M`)** | **Очистка меток смерти в 1 клик и по пунктам** |
| <img src="website/img/preview-v15-squad-wizard.svg" alt="3-полевой мастер отряда" width="440"> | <img src="website/img/preview-v15-death-cleanup.svg" alt="Очистка меток смерти" width="440"> |

---

## Основные возможности

* **HUD-миникарта и независимая карта `Alt+M`:** круглая или квадратная миникарта 60–144 Гц, GPU-ускорение, автозум по скорости, автоскрытие над окнами Windows и автостарт без прав администратора.
* **Отряд для Discord и Telegram ([minimap.zilore.app/squad/](https://minimap.zilore.app/squad/)):** 3-полевой мастер прямо в `Alt+M`, 60 FPS шифрованный радар, ссылки `zilore://`, устойчивая связь с `relay.zilore.app` и прямой режим **P2P / LAN**.
* **Офлайн-навигатор и голосовой штурман:** 3× кэш маршрутов, до 32 точек с отменой `Ctrl+Z`, обмен `ZLR-ROUTE`, авиационный режим, офлайн-нейроголоса (RU/EN).
* **Телеметрия, часы и транспорт `!инфо`:** 2-кадровые часы SCUM без дрейфа, независимые стрелки транспорта, климат, Zilore AI, 9 языков интерфейса и 4 темы (Системная, Тёмная, OLED, Светлая).

---

## Скриншоты интерфейса

| HUD-миникарта | Трей Windows 11 | Внешний вид и темы |
| :---: | :---: | :---: |
| <img src="website/img/screenshots/01-hud-minimap.webp" alt="HUD-миникарта" width="220"> | <img src="website/img/screenshots/02-tray-flyout.webp" alt="Меню трея" width="220"> | <img src="website/img/screenshots/07-settings-appearance.webp" alt="Внешний вид" width="260"> |

<details>
<summary><strong>📸 Показать все 18 реальных скриншотов настроек (удобно на ПК и смартфоне)</strong></summary>
<br>

| GPS и авиация | Голос и транспорт | Отряд и группы |
| :---: | :---: | :---: |
| <img src="website/img/screenshots/08-settings-gps.webp" alt="GPS" width="260"> | <img src="website/img/screenshots/11-settings-transport-voice.webp" alt="Озвучка транспорта" width="260"> | <img src="website/img/screenshots/13-settings-squad-groups.webp" alt="Отряд" width="260"> |
| **Мастер запуска (шаг 1)** | **Мастер запуска (шаг 2)** | **Политика EAC-Safe** |
| <img src="website/img/screenshots/03-onboarding-step1.webp" alt="Старт 1" width="260"> | <img src="website/img/screenshots/04-onboarding-step2.webp" alt="Старт 2" width="260"> | <img src="website/img/screenshots/05-eula-security.webp" alt="EULA" width="260"> |
| **Общие настройки** | **Нейро-TTS** | **Голосовые пакеты** |
| <img src="website/img/screenshots/06-settings-general.webp" alt="Общие" width="260"> | <img src="website/img/screenshots/09-settings-audio-tts.webp" alt="TTS" width="260"> | <img src="website/img/screenshots/10-settings-audio-packs.webp" alt="Пакеты" width="260"> |
| **Горячие клавиши** | **Сеть отряда** | **Облако и бэкап** |
| <img src="website/img/screenshots/12-settings-hotkeys.webp" alt="Клавиши" width="260"> | <img src="website/img/screenshots/14-settings-squad-relay.webp" alt="Сеть" width="260"> | <img src="website/img/screenshots/15-settings-tools-cloud.webp" alt="Облако" width="260"> |
| **Инструменты админа** | **Диагностика и логи** | **Встроенное руководство** |
| <img src="website/img/screenshots/16-settings-tools-admin.webp" alt="Админ" width="260"> | <img src="website/img/screenshots/17-settings-logs-security.webp" alt="Логи" width="260"> | <img src="website/img/screenshots/18-settings-user-guide.webp" alt="Руководство" width="260"> |

</details>

---

## Установка и быстрый старт

1. Скачайте **ZiloreMiniMap Setup** (поддерживает 1-клик ссылки `zilore://`) или **Portable ZIP** со страницы [Releases](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest).
2. В SCUM выберите режим экрана **«Окно без рамки» (Borderless)**.
3. Рекомендуем назначить на *Copy Location* клавишу **`F11`** в SCUM и в **ZiloreMiniMap → Настройки → Клавиши**.

<details>
<summary><strong>⌨️ Основные горячие клавиши (нажмите, чтобы развернуть)</strong></summary>
<br>

- `Alt+M` — независимая полная карта SCUM · `F1` — 9-язычный справочник клавиш
- `Ctrl+F` — мгновенный поиск локаций, бункеров и секторов
- `K` — линейка расстояний и азимута · `F` — авиационный режим · `V` — голосовой штурман
- `Ctrl+Z` / `Ctrl+Y` — отмена / повтор правки маршрута · `Alt+1…5` — слои зон

</details>

---

## Сервер-партнёр · SCUM GRAND LIGHT (Проект GRAND)

<p>
  <a href="https://minimap.zilore.app/grand/"><img src="website/img/partner-grand-logo.svg" alt="SCUM GRAND LIGHT" height="36"></a>
</p>

Оригинальный PvE-сервер SCUM: **`195.18.27.162:7009`** · [Магазин сервера](https://wargm.ru/server/79269/shop) · [Страница партнёра](https://minimap.zilore.app/grand/).

---

## Поддержка и сообщество

* 🌐 Сайт: [minimap.zilore.app](https://minimap.zilore.app/) · Портал отряда: [minimap.zilore.app/squad/](https://minimap.zilore.app/squad/)
* 💬 Discord: [discord.gg/xbWXKahvS](https://discord.gg/xbWXKahvS) · ✉️ Почта: `support@zilore.app`
* © 2026–2027 Zilore · С Наступающим Новым Годом 2027!
