# Cloudflare WAF & Bot Defense Rules (`minimap.zilore.app`)

Включите Cloudflare Proxy (Orange Cloud) перед VPS CLO.ru, чтобы скрыть реальный IP сервера и отсекать 99% сканеров и DDoS на Edge:

1. **Block Vulnerability Scanners & Probe Paths (Action: Block):**
   ```
   (http.request.uri.path contains "/.env") or
   (http.request.uri.path contains "/.git") or
   (http.request.uri.path contains "/wp-") or
   (http.request.uri.path ends_with ".php") or
   (http.request.uri.path contains "/deploy/") or
   (http.request.method ne "GET" and http.request.method ne "HEAD")
   ```
2. **Block AI Scrapers & Site Cloners (Action: Block):**
   ```
   (lower(http.user_agent) contains "gptbot") or
   (lower(http.user_agent) contains "ccbot") or
   (lower(http.user_agent) contains "claudebot") or
   (lower(http.user_agent) contains "bytespider") or
   (lower(http.user_agent) contains "httrack") or
   (lower(http.user_agent) contains "sqlmap") or
   (lower(http.user_agent) contains "nuclei") or
   (lower(http.user_agent) contains "nikto")
   ```
3. **Cloudflare Security Settings:**
   - **SSL/TLS:** `Full (Strict)` + `Always Use HTTPS` + `Minimum TLS 1.2` + `TLS 1.3` + `HSTS Preload`.
   - **Bots:** `Bot Fight Mode = ON` + `Block AI Scrapers and Crawlers = ON`.
   - **Scrape Shield:** `Email Address Obfuscation = ON` + `Hotlink Protection = ON`.
   - **VPS Firewall (UFW):** разрешить порт `443` **только** с официальных IP-диапазонов Cloudflare (исключает прямой обход WAF по IP сервера CLO.ru).

4. **VPS Fail2Ban (CLO.ru — автоматический бан сканеров по 444-логам Nginx):**
   - Создать фильтр `/etc/fail2ban/filter.d/zilore-nginx-444.conf` с шаблоном `failregex = ^<HOST> - .* "(?:GET|POST|HEAD|PUT|DELETE|OPTIONS).*" 444 `
   - Включить jail `[zilore-nginx-444]` (`maxretry = 15`, `findtime = 60`, `bantime = 86400`).
