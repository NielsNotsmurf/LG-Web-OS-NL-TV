# Nederlandse TV voor LG webOS

Privé te installeren zenderapp voor LG webOS.

## Functionaliteit
- 20 landelijke en regionale zenders.
- Zoeken en filteren.
- Volledig bedienbare zendergids met de LG-afstandsbediening.
- Ingebouwde HTML5-videospeler voor rechtstreekse streams.
- Terugkeren naar de zendergids, pauzeren en dempen.
- Geen externe omroepwebsites meer openen.

## Streams toevoegen
Elke zender heeft een `streamUrl` in `src/data/channels.js`. Vul daar een directe stream-URL in die op de betreffende webOS-tv afspeelbaar is (bij voorkeur HLS `.m3u8`). De speler gebruikt de ingebouwde webOS-browservideospeler. Een zender blijft niet-afspeelbaar zolang er geen stream-URL is geconfigureerd.

De huidige catalogus bevat nog geen geverifieerde stream-URL's. De speler en bediening zijn ingebouwd; het koppelen en testen van echte zenderfeeds is de resterende stap. Een publiek vindbare URL is niet automatisch een toegestane of stabiele bron.

## Installatiepakket
Bij iedere push naar `main` en bij iedere pull request controleert GitHub Actions de bronbestanden, appmetadata, iconen en zendercatalogus. Daarna bouwt de workflow een webOS-installatiepakket (.ipk) met de officiële LG webOS CLI. Het pakket verschijnt als workflow-artifact met de naam `nederlandse-tv-webos-ipk`.

Handmatig bouwen:
1. Installeer Node.js en npm.
2. Installeer de officiële CLI: `npm install -g @webos-tools/cli`.
3. Voer uit: `ares-package -o dist .`.

Installeren op je eigen tv:
1. Activeer Developer Mode op de tv.
2. Registreer de tv met `ares-setup-device`.
3. Installeer met `ares-install --device <device-name> <package.ipk>`.
4. Start met `ares-launch --device <device-name> com.nielsscholtes.nederlandsetv`.

## LG-documentatie
- [webOS CLI-installatie](https://webostv.developer.lge.com/develop/tools/cli-installation)
- [Streaming-protocolondersteuning](https://webostv.developer.lge.com/develop/specifications/streaming-protocol-drm)
