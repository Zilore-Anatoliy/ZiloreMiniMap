<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="website/img/winter-banner-ru-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="website/img/winter-banner-ru-light.svg">
  <img alt="ZiloreMiniMap v0.0.15 — С Наступающим Новым Годом 2027!" src="website/img/winter-banner-ru-dark.svg" width="100%">
</picture>

<br>

### 🎄 С Наступающим Новым Годом 2027! · ZiloreMiniMap v0.0.15 (Winter Edition)

<p>
  <a href="https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest"><img src="website/img/badges/badge-version-v0.0.15.svg" alt="Версия v0.0.15"></a>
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
  <a href="https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest"><strong>Скачать v0.0.15</strong></a>
</p>

</div>

---

# ZiloreMiniMap — Тактическая миникарта, навигатор и отряд для SCUM

**ZiloreMiniMap** — лёгкий внешний оверлей для **SCUM** (Windows 10/11 x64) с плавностью до **144 Гц**, офлайн-маршрутизацией по дорогам острова, живым радаром отряда для Discord / Telegram и 100% безопасностью для **Easy Anti-Cheat** (без чтения памяти игры и внедрения DLL).

---

## Что нового

<!-- RELEASE_NOTES_START -->
### ZiloreMiniMap v0.0.15 (Зимнее обновление · 2026-12-12)
- **Очистка меток смерти в 1 клик прямо на карте `Alt+M`:** заметная кнопка **«Смерти (N)»** с живым счётчиком на нижней панели карты, в боковом меню, по правому клику (ПКМ) и в Настройках — старые метки уходят одним кликом, новые продолжают копиться.
- **Выборочная очистка меток по пунктам и автоочистка:** чекбоксы для отдельного удаления меток смерти, своих точек, зон, маршрутов или транспорта + автоудаление старых меток смерти по лимиту (`3 / 5 / 10`) или возрасту (`2 / 6 / 24 ч`).
- **Встроенный 3-полевой мастер отряда в `Alt+M`:** кнопка **«Отряд»** открывает компактную панель поверх карты — позывной, ссылка/код из Discord или Telegram («Вставить»), сервер (или пусто для Direct P2P) и кнопка «Подключиться».
- **Автостарт с игрой без прав администратора:** работает на чистой Windows 10/11 без ошибок доступа и без запросов UAC.
- **Защита чата от `/`, точные часы и `!инфо`:** усилена защита чата и переименования объектов от `/`, добавлено 2-кадровое считывание часов SCUM со скрытием перекрывающих окон, улучшен парсинг `!инфо`, честное скрытие HUD над «Пуск»/«Проводником» и расширенная карточка цели.
<!-- RELEASE_NOTES_END -->

---

## Новые возможности v0.0.15 (визуальный обзор)

| Встроенный 3-полевой мастер отряда (`Alt+M`) | Очистка меток смерти в 1 клик и по пунктам |
| :---: | :---: |
| <img src="website/img/preview-v15-squad-wizard.svg" alt="3-полевой мастер отряда" width="440"> | <img src="website/img/preview-v15-death-cleanup.svg" alt="Очистка меток смерти" width="440"> |
| **Карточка цели, `!инфо` и 2-кадровые часы SCUM** | **Автостарт без UAC и режим «Только SCUM»** |
| <img src="website/img/preview-v15-target-vehicles.svg" alt="Карточка цели и телеметрия" width="440"> | <img src="website/img/preview-v15-autolaunch.svg" alt="Автостарт без UAC" width="440"> |

---

## Основные возможности

* **HUD-миникарта и независимая карта `Alt+M`:** круглая или квадратная миникарта 60–144 Гц, автозум по скорости, GPU-ускорение, автоскрытие в режиме «Только SCUM» над системными окнами Windows.
* **Отряд для Discord и Telegram ([minimap.zilore.app/squad/](https://minimap.zilore.app/squad/)):** встроенный 3-полевой мастер в `Alt+M`, сквозное шифрование, 60 FPS радар, общие пинги, ссылки `zilore://` и прямой режим **P2P / LAN**.
* **Офлайн-навигатор и голосовой штурман:** маршруты по дорогам до 32 точек с отменой `Ctrl+Z`, обмен маршрутами `ZLR-ROUTE`, авиационный режим, офлайн-нейроголоса (RU/EN).
* **Телеметрия, часы и транспорт `!инфо`:** 2-кадровое считывание часов SCUM, парсинг машин с быстрой сменой иконки, климат, Zilore AI, 9 языков интерфейса и 4 темы (Системная, Тёмная, OLED, Светлая).

---

## Скриншоты интерфейса

| HUD-миникарта | Трей Windows 11 | Внешний вид и темы |
| :---: | :---: | :---: |
| <img src="website/img/screenshots/01-hud-minimap.webp" alt="HUD-миникарта" width="220"> | <img src="website/img/screenshots/02-tray-flyout.webp" alt="Меню трея" width="220"> | <img src="website/img/screenshots/07-settings-appearance.webp" alt="Внешний вид" width="260"> |

<details>
<summary><strong>📸 Показать все 18 скриншотов настроек и модулей (удобно на ПК и смартфоне)</strong></summary>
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

1. Скачайте **ZiloreMiniMap Setup** (установщик с поддержкой ссылок `zilore://`) или **Portable ZIP** со страницы [Releases](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest).
2. В SCUM выберите режим экрана **«Окно без рамки» (Borderless)**.
3. Для стабильной работы без печати `/` в чате рекомендуем назначить на *Copy Location* клавишу **`F11`** в SCUM и в **ZiloreMiniMap → Настройки → Клавиши**.

<details>
<summary><strong>⌨️ Основные горячие клавиши (нажмите, чтобы развернуть)</strong></summary>
<br>

- `Alt+M` — открыть / закрыть независимую полную карту SCUM
- `F1` — 9-язычный справочник клавиш (`Shift+F1` — полное руководство)
- `Ctrl+F` — мгновенный поиск локаций, бункеров и секторов
- `K` — линейка расстояний и азимута · `F` — авиационный режим · `V` — голосовой штурман
- `Ctrl+Z` / `Ctrl+Y` — отмена / повтор правки маршрута · `Alt+1…5` — слои зон

</details>

---

## Сервер-партнёр · SCUM GRAND LIGHT (Проект GRAND)

<p>
  <a href="https://minimap.zilore.app/grand/"><img src="website/img/partner-grand-logo.svg" alt="SCUM GRAND LIGHT" height="36"></a>
</p>

Оригинальный PvE-сервер SCUM с дружелюбным сообществом: адрес **`195.18.27.162:7009`** · [Магазин сервера](https://wargm.ru/server/79269/shop) · [Страница партнёра](https://minimap.zilore.app/grand/).

---

## Поддержка и обратная связь

* 🌐 Сайт: [minimap.zilore.app](https://minimap.zilore.app/) · Портал отряда: [minimap.zilore.app/squad/](https://minimap.zilore.app/squad/)
* 💬 Discord-сообщество: [discord.gg/xbWXKahvS](https://discord.gg/xbWXKahvS) · ✉️ Почта: `support@zilore.app`
* © 2026–2027 Zilore · С Наступающим Новым Годом 2027!
