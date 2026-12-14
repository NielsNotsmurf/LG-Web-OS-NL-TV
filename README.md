# Nederlandse TV voor LG webOS

Gratis zendergids voor LG Smart TV's met webOS.

## Wat werkt
- 20 Nederlandse landelijke en regionale zenders in één catalogus.
- Filters voor landelijk en regionaal, plus zoeken op zendernaam.
- Navigatie met de LG-afstandsbediening (pijltjes en OK).
- Opent de officiële website van de geselecteerde omroep via de tv-browser.
- Geen account, advertenties, tracking, backend of abonnement.

## Belangrijke beperking
Dit is een zendergids, nog geen geïntegreerde livestreamspeler. De catalogus bevat officiële websites, geen directe HLS-streams. Rechtstreeks afspelen wordt pas toegevoegd als de omroep de stream voor embedding/distributie toestaat en de stream op de betreffende webOS-versies technisch is getest. Een publiek vindbare stream-URL is op zichzelf geen toestemming.

De LG-documentatie bevestigt dat HLS op webOS TV wordt ondersteund, maar noemt ook beperkingen voor bepaalde HLS-tags en mediastreams: https://webostv.developer.lge.com/develop/specifications/streaming-protocol-drm

## Bouwen en installeren
1. Installeer de officiële LG webOS TV CLI: https://webostv.developer.lge.com/develop/tools/cli-installation
2. Package vanuit de projectmap: `ares-package .`
3. Activeer Developer Mode op de tv.
4. Registreer de tv met `ares-setup-device`.
5. Installeer het IPK met `ares-install --device <device-name> <package.ipk>`.

## Bronnen
- Free-TV/IPTV Nederland (alleen als ontdek-/onderzoeksbron): https://github.com/Free-TV/IPTV/blob/master/lists/netherlands.md
- LG webOS TV Developer: https://webostv.developer.lge.com/
- NPO online voorwaarden: https://npo.nl/overnpo/algemene-voorwaarden/algemene-voorwaarden-online
