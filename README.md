# Nederlandse TV voor LG webOS

Gratis zendergids voor LG Smart TV's met webOS.

## Wat werkt
- 20 Nederlandse landelijke en regionale zenders in één catalogus.
- Filters voor landelijk en regionaal, plus zoeken op zendernaam.
- Afstandsbedieningsvriendelijke navigatie met duidelijke focus en voorspelbare D-pad-beweging.
- Opent de officiële website van de geselecteerde omroep via de tv-browser.
- Geen account, advertenties, tracking, backend of abonnement.

## Installatiepakket
Bij iedere push naar `main` en bij iedere pull request controleert GitHub Actions de bronbestanden, appmetadata, iconen en zendercatalogus. De workflow bouwt daarna een webOS-installatiepakket (.ipk) met de officiële LG webOS CLI. Het pakket verschijnt als workflow-artifact met de naam `nederlandse-tv-webos-ipk`.

Handmatig bouwen:
1. Installeer Node.js en npm.
2. Installeer de officiële CLI: `npm install -g @webos-tools/cli`.
3. Voer in de projectmap uit: `ares-package . -o dist`.

Installeren op een eigen tv:
1. Activeer Developer Mode op de tv.
2. Registreer de tv met `ares-setup-device`.
3. Installeer met `ares-install --device <device-name> <package.ipk>`.
4. Start met `ares-launch --device <device-name> com.nielsscholtes.nederlandsetv`.

## Belangrijke beperking
Dit is een zendergids, nog geen geïntegreerde livestreamspeler. De catalogus bevat officiële websites, geen directe HLS-streams. Rechtstreeks afspelen wordt pas toegevoegd als de omroep de stream voor embedding/distributie toestaat en de stream op de betreffende webOS-versies technisch is getest. Een publiek vindbare stream-URL is op zichzelf geen toestemming.

De LG-documentatie bevestigt dat HLS op webOS TV wordt ondersteund, maar noemt ook beperkingen voor bepaalde HLS-tags en mediastreams: https://webostv.developer.lge.com/develop/specifications/streaming-protocol-drm

## Bronnen
- [LG webOS CLI-installatie](https://webostv.developer.lge.com/develop/tools/cli-installation)
- [LG appinfo.json-referentie](https://webostv.developer.lge.com/develop/references/appinfo-json)
- [LG app-resources en iconen](https://webostv.developer.lge.com/develop/getting-started/app-resources)
- [Free-TV/IPTV Nederland](https://github.com/Free-TV/IPTV/blob/master/lists/netherlands.md) — uitsluitend als ontdek-/onderzoeksbron.
- [NPO online voorwaarden](https://npo.nl/overnpo/algemene-voorwaarden/algemene-voorwaarden-online)
