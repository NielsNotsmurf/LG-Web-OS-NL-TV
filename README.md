# Nederlandse TV voor LG webOS

Privé te installeren zenderapp voor LG webOS.

## Functionaliteit
- 20 landelijke en regionale zenders.
- Zoeken en filteren.
- Bediening met de LG-afstandsbediening.
- Ingebouwde HTML5-videospeler met HLS-ondersteuning.
- Pauzeren, dempen en terugkeren naar de zendergids.

## Streamstatus
De 13 regionale zenders zijn alvast voorzien van directe HLS-kandidaten uit de publiek beschikbare, community-onderhouden [IPTV-Global Netherlands-playlist](https://github.com/Televison/IPTV-Global/blob/master/playlists/playlist_netherlands.m3u8). Dit is geen door de omroepen bevestigde bronlijst: streams kunnen offline gaan, technisch incompatibel zijn of beperkingen hebben. Ze moeten nog op de beoogde LG-tv worden afgespeeld en gecontroleerd.

De zeven landelijke zenders hebben nog geen streambron. NPO geeft expliciet aan dat NPO Start-livestreams niet in externe apps mogen worden ingebed; daarom zijn die streams niet opgenomen. Voor SBS6, Net5, Veronica en SBS9 is nog geen betrouwbare, toegestane directe feed bevestigd.

## Techniek
Elke zender gebruikt `streamUrl` in `src/data/channels.js`. De speler gebruikt de native HTML5-videospeler van webOS. LG documenteert HLS als ondersteund protocol; exacte codec-, playlist- en modelcompatibiliteit blijft afhankelijk van de tv.

## Installatiepakket
GitHub Actions valideert de app en bouwt een webOS-installatiepakket (.ipk). Het artifact heet `nederlandse-tv-webos-ipk`.

Handmatig bouwen:
1. Installeer Node.js en npm.
2. Installeer de officiële CLI: `npm install -g @webos-tools/cli`.
3. Voer uit: `ares-package -o dist .`.

Installeren:
1. Activeer Developer Mode op de tv.
2. Registreer de tv met `ares-setup-device`.
3. Installeer met `ares-install --device <device-name> <package.ipk>`.
4. Start met `ares-launch --device <device-name> com.nielsscholtes.nederlandsetv`.

## Documentatie
- [LG streaming-protocolondersteuning](https://webostv.developer.lge.com/develop/specifications/streaming-protocol-drm)
- [LG HLS troubleshooting](https://webostv.developer.lge.com/faq/streaming-http-live-streaming-hls-troubleshooting)
- [NPO Start servicevoorwaarden en embedinformatie](https://npo.nl/service/npo-start)
