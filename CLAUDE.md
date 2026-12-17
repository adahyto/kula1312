# kula.doner.cloud

Fakty o repo dla sesji Claude Code (z notatki w pamięci serwera; stan i decyzje zostają w pamięci).

## Gdzie

- Repo `adahyto/kula1312` → `~/projekty/kula1312`, `main`. Obraz `node:22-alpine` dwuetapowy, proces jako `node`, bez `X-Powered-By`.
- `https://kula.doner.cloud` → Cloudflare → Apache (`kula.doner.cloud-ssl.conf`, źródła `apache-staging/kula-doner-*.conf`;
  bez CSP, bez logu odwiedzin) → nginx `127.0.0.1:91` (node `127.0.0.1:3009`). Limity: node 512m/256, nginx 128m/64.
- Wdrożenie: `git pull && sudo docker compose up -d --build` w `~/projekty/kula1312` (aplikacja startuje kilka sekund — sprawdzaj pętlą).
- Bez danych trwałych.
- Zdrowie: `GET /health` (JSON, nie liczy się jako odwiedziny); healthcheck w compose sprawdza go wewnątrz
  kontenera (`wget` na `127.0.0.1:3009`), nginx przez siebie. Docker sam nie restartuje „unhealthy”; wdrożenie `up -d --wait`.

## Pułapki

- (w notatce nie ma jeszcze pułapek)
