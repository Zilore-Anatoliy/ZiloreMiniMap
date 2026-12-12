<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/img/winter-banner-ru-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="website/img/winter-banner-ru-light.svg">
    <img alt="ZiloreMiniMap v0.0.15 Winter Edition" src="website/img/winter-banner-ru-dark.svg" width="100%">
  </picture>
</p>

# ZiloreMiniMap — Тактическая миникарта, навигатор и отряд для SCUM

[![Версия](https://img.shields.io/badge/версия-v0.0.15-0ea5e9?style=flat-square)](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases)
[![Платформа](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-10b981?style=flat-square)](https://minimap.zilore.app)
[![Языки](https://img.shields.io/badge/языки-9%20языков-f59e0b?style=flat-square)](https://minimap.zilore.app/en/)
[![Безопасность](https://img.shields.io/badge/100%25-EAC--Safe-22c55e?style=flat-square)](https://minimap.zilore.app/#security)
[![Сайт](https://img.shields.io/badge/сайт-minimap.zilore.app-3b82f6?style=flat-square)](https://minimap.zilore.app)

> 🎄 **С Наступающим Новым Годом 2027!** · **Русский** | [English](README_EN.md) | [Официальный сайт](https://minimap.zilore.app) | [Руководство пользователя](https://minimap.zilore.app/guide/) | [Приглашения отряда (/squad/)](https://minimap.zilore.app/squad/) | [Discord-сообщество](https://discord.gg/xbWXKahvS)

**ZiloreMiniMap** — внешняя миникарта, тактическая карта острова, голосовой навигатор и система координации отряда для **SCUM**. Программа работает поверх игры без вмешательства в файлы и память SCUM.

---

## Основные возможности

- **Миникарта и полная тактическая карта (`M`)** — круглая или квадратная миникарта с вращением по курсу, плавным зумом, умными подписями, пользовательскими зонами, метками (`Insert`) и историей перемещений.
- **Навигация по дорогам и прямой курс** — автоматическое построение маршрутов с учётом транспорта (пешком, автомобиль, мотоцикл, велосипед, лодка, самолёт), пересчёт при отклонении от дороги и объезд опасных зон.
- **Объекты острова (POI) и свой транспорт** — удобные фильтры бункеров, торговцев, баз и водоёмов, таймеры респавна и автоматическое отображение личного транспорта по команде `!инфо`.
- **Игровое время, погода и ветер** — калибровка игровых часов по наручным часам, отображение светлого/тёмного времени суток, погоды, температуры и ветра.
- **Отряд и приватные группы** — зашифрованный обмен позициями, тактическими пингами, метками и общими маршрутами с друзьями через приватные группы или прямое P2P/LAN-подключение.
- **Голосовой помощник и озвучка маршрута (`F4`, `V`)** — голосовые подсказки поворотов, предупреждения о зонах и интерактивный помощник по механикам SCUM.
- **Оформление и 9 языков** — светлая, тёмная, OLED и системная темы Windows 10/11, аккуратное масштабирование на экранах от 1366×768 до 4K, полная локализация на 9 языков (`RU`, `EN`, `DE`, `ES`, `FR`, `IT`, `JA`, `KO`, `ZH`).

---

## Скриншоты интерфейса

Актуальные скриншоты **ZiloreMiniMap v0.0.15** (Windows 11 Fluent UI, 9 языков). Нажмите на любой кадр, чтобы открыть в полном разрешении:

<table>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/01-hud-minimap.webp"><img src="website/img/screenshots/01-hud-minimap.webp" alt="Круглая HUD-миникарта поверх SCUM" width="420"/></a><br/><sub><b>Круглая HUD-миникарта поверх SCUM</b> · HUD 60–144+ Гц</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/02-tray-flyout.webp"><img src="website/img/screenshots/02-tray-flyout.webp" alt="Fluent-меню системного трея" width="420"/></a><br/><sub><b>Fluent-меню системного трея</b> · Windows 11 Tray</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/07-settings-appearance.webp"><img src="website/img/screenshots/07-settings-appearance.webp" alt="Внешний вид, темы и живое превью HUD" width="420"/></a><br/><sub><b>Внешний вид, темы и живое превью HUD</b> · Настройки · 2/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/08-settings-gps.webp"><img src="website/img/screenshots/08-settings-gps.webp" alt="Точный GPS, авиация и анализ ветра" width="420"/></a><br/><sub><b>Точный GPS, авиация и анализ ветра</b> · Настройки · 3/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/11-settings-transport-voice.webp"><img src="website/img/screenshots/11-settings-transport-voice.webp" alt="Студия озвучки транспорта v2" width="420"/></a><br/><sub><b>Студия озвучки транспорта v2</b> · Настройки · 5/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/13-settings-squad-groups.webp"><img src="website/img/screenshots/13-settings-squad-groups.webp" alt="Отряд — Группы и Discord-инвайты" width="420"/></a><br/><sub><b>Отряд — Группы и Discord-инвайты</b> · Настройки · 7/10</sub></td>
  </tr>
</table>

<details>
<summary><b>Смотреть все 18 скриншотов программы (мастер настройки, EULA, все 10 разделов настроек)</b></summary>

<table>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/03-onboarding-step1.webp"><img src="website/img/screenshots/03-onboarding-step1.webp" alt="Мастер первичной настройки — Старт" width="420"/></a><br/><sub><b>Мастер первичной настройки — Старт</b> · Быстрый старт</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/04-onboarding-step2.webp"><img src="website/img/screenshots/04-onboarding-step2.webp" alt="Мастер настройки — Клавиши и проверка" width="420"/></a><br/><sub><b>Мастер настройки — Клавиши и проверка</b> · Быстрый старт</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/05-eula-security.webp"><img src="website/img/screenshots/05-eula-security.webp" alt="Соглашение и политика EAC-Safe" width="420"/></a><br/><sub><b>Соглашение и политика EAC-Safe</b> · Безопасность</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/06-settings-general.webp"><img src="website/img/screenshots/06-settings-general.webp" alt="Общие настройки и профиль" width="420"/></a><br/><sub><b>Общие настройки и профиль</b> · Настройки · 1/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/12-settings-hotkeys.webp"><img src="website/img/screenshots/12-settings-hotkeys.webp" alt="Горячие клавиши и слои Alt+1..5" width="420"/></a><br/><sub><b>Горячие клавиши и слои Alt+1..5</b> · Настройки · 6/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/09-settings-audio-tts.webp"><img src="website/img/screenshots/09-settings-audio-tts.webp" alt="Аудио навигация и нейро-TTS" width="420"/></a><br/><sub><b>Аудио навигация и нейро-TTS</b> · Настройки · 4/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/10-settings-audio-packs.webp"><img src="website/img/screenshots/10-settings-audio-packs.webp" alt="Голосовые пакеты и студийный DSP" width="420"/></a><br/><sub><b>Голосовые пакеты и студийный DSP</b> · Настройки · 4/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/14-settings-squad-relay.webp"><img src="website/img/screenshots/14-settings-squad-relay.webp" alt="Отряд — NAT, P2P и свой Relay-сервер" width="420"/></a><br/><sub><b>Отряд — NAT, P2P и свой Relay-сервер</b> · Настройки · 7/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/15-settings-tools-cloud.webp"><img src="website/img/screenshots/15-settings-tools-cloud.webp" alt="Инструменты — Обновления и Облачный бэкап" width="420"/></a><br/><sub><b>Инструменты — Обновления и Облачный бэкап</b> · Настройки · 8/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/16-settings-tools-admin.webp"><img src="website/img/screenshots/16-settings-tools-admin.webp" alt="Инструменты — Режим админа и кэши" width="420"/></a><br/><sub><b>Инструменты — Режим админа и кэши</b> · Настройки · 8/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/17-settings-logs-security.webp"><img src="website/img/screenshots/17-settings-logs-security.webp" alt="Журнал диагностики и целостность" width="420"/></a><br/><sub><b>Журнал диагностики и целостность</b> · Настройки · 9/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/18-settings-user-guide.webp"><img src="website/img/screenshots/18-settings-user-guide.webp" alt="Встроенное руководство пользователя" width="420"/></a><br/><sub><b>Встроенное руководство пользователя</b> · Настройки · 10/10</sub></td>
  </tr>
</table>

</details>

<details>
<summary><b>Новые модули v0.0.15 (Отряд Live · Карта Alt+M · Клавиши F1 · ShareHub)</b></summary>

| Командный центр отряда (Live) | Полная карта Alt+M (144 Гц) |
| :---: | :---: |
| ![Отряд Live](website/img/preview-squad-live.svg) | ![Полная карта Alt+M](website/img/preview-fullmap-altm.svg) |

| Справочник клавиш F1 (9 языков) | ShareHub (Discord · Telegram · PNG) |
| :---: | :---: |
| ![Клавиши F1](website/img/preview-hotkeys-f1.svg) | ![ShareHub](website/img/preview-sharehub.svg) |

</details>

## Что нового

<!-- RELEASE_NOTES_START -->
### ZiloreMiniMap v0.0.15 (Зимнее обновление · 2026-12-12)
- **Очистка меток смерти в 1 клик прямо на карте `Alt+M`:** на нижней панели карты, в боковом меню, по правому клику (ПКМ) и в Настройках добавлена заметная кнопка **«Смерти (N)»** с живым счётчиком — открыл карту, нажал один раз, старые метки ушли, новые спокойно копятся дальше.
- **Выборочная очистка меток по пунктам и автоочистка:** новое окно с чекбоксами позволяет отдельно удалить метки смерти, свои точки, зоны, маршруты или транспорт, а также включить автоудаление старых меток смерти по лимиту количества или возрасту.
- **Встроенный мастер отряда из 3 полей на карте `Alt+M`:** кнопка **«Отряд»** открывает компактную панель прямо поверх карты — достаточно заполнить 3 поля (позывной, ссылка/код из Discord или Telegram с кнопкой «Вставить», сервер) и подключиться к группе.
- **Защита чата, точные часы и честный режим «Только SCUM»:** включены все улучшения защиты чата от `/`, 2-кадрового считывания часов, `!инфо` и скрытия мини-карты поверх окон Windows.
<!-- RELEASE_NOTES_END -->

---

## Установка и быстрый старт

1. Скачайте установщик **`ZiloreMiniMap-Setup-v0.0.15.exe`** (или портативный архив **`ZiloreMiniMap.zip`**) со страницы [Релизов](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases) или сайта [minimap.zilore.app](https://minimap.zilore.app).
2. Запустите `ZiloreMiniMap` и пройдите короткий мастер первого запуска (выбор темы, языка и клавиши копирования координат).
3. В настройках управления **SCUM** оставьте стандартную клавишу копирования координат (`Ctrl+C`) или укажите удобную вам — программа синхронизируется автоматически.

### Основные горячие клавиши

| Действие | Клавиша по умолчанию |
|---|---|
| Открыть / скрыть полную карту | `M` |
| Показать / скрыть миникарту | `Ctrl + Shift + M` |
| Поставить быструю метку | `Insert` |
| Поиск по карте и объектам | `Delete` |
| Открыть настройки | `Home` |
| Голосовой помощник SCUM | `F4` |
| Включить / выключить голосовые подсказки | `V` |

---

## Сервер-партнёр · SCUM GRAND LIGHT (Проект GRAND)

<table>
  <tr>
    <td width="96" align="center"><a href="https://wargm.ru/server/79269/shop"><img src="website/img/partner-grand-logo.svg" alt="GRAND LIGHT" width="76"/></a></td>
    <td>
      <b>GRAND LIGHT [PVE, Custom Loot x5, Skills x10, Mods, Роботы B2/Z1]</b> · <code>195.18.27.162:7009</code><br/>
      100% PVE без PvP-зон, 400+ кастомных квестов, кастомный огород, отключённый урон по транспорту и рестарты каждые 3 часа МСК.<br/>
      <a href="https://wargm.ru/server/79269/shop"><b>Магазин WARGM (автовыдача)</b></a> · <a href="https://minimap.zilore.app/grand/"><b>Страница сервера</b></a> · <a href="https://discord.gg/6DK8uQuMVc"><b>Discord GRAND</b></a>
    </td>
  </tr>
</table>

---

## Поддержка и обратная связь

- **Сайт и документация:** [minimap.zilore.app](https://minimap.zilore.app) · [Руководство пользователя](https://minimap.zilore.app/guide/)
- **Discord:** [Присоединиться к серверу](https://discord.gg/xbWXKahvS)
- **Почта:** support@zilore.app
