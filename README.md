# Nederlandse TV voor LG webOS

Privé te installeren zenderapp voor LG webOS.

## Functionaliteit
- 20 landelijke en regionale zenders.
- Zoeken en filteren.
- Bediening met de LG-afstandsbediening.
- Ingebouwde HTML5-videospeler met HLS-ondersteuning.
- Pauzeren, dempen en terugkeren naar de zendergids.

## Zelf de zenderlijst aanpassen

Je hoeft alleen dit bestand te bewerken: **[src/data/channels.js](src/data/channels.js)**.

1. Open het bestand via de link hierboven.
2. Klik op het potloodje (Edit this file).
3. Pas bij de gewenste zender `name`, `group`, `description` of `streamUrl` aan.
4. Gebruik bij `streamUrl` de directe streamlink die eindigt op bijvoorbeeld `.m3u8`. Geen stream? Vul `null` in.
5. Klik rechtsboven op **Commit changes**. De wijziging wordt opgeslagen in GitHub.

Een zender toevoegen? Kopieer een volledig zenderblok in het bestand, plak het erbij en geef het een unieke `id`. Verwijderen kan door het hele blok weg te halen. Gebruik bij `group` exact `Landelijk` of `Regionaal`.

**Let op:** laat de komma's en accolades staan; die horen bij de opmaak. Na een wijziging moet de app opnieuw worden gebouwd en geïnstalleerd voordat je die op de tv ziet.

## Streamstatus
De 13 regionale zenders zijn voorzien van directe HLS-kandidaten uit de publiek beschikbare, community-onderhouden [IPTV-Global Netherlands-playlist](https://github.com/Televison/IPTV-Global/blob/master/playlists/playlist_netherlands.m3u8). Dit is geen door de omroepen bevestigde bronlijst: streams kunnen offline gaan, technisch incompatibel zijn of beperkingen hebben. Ze moeten nog op de beoogde LG-tv worden afgespeeld en gecontroleerd.

De zeven landelijke zenders hebben nog geen streambron. NPO geeft expliciet aan dat NPO Start-livestreams niet in externe apps mogen worden ingebed; daarom zijn die streams niet opgenomen. Voor SBS6, Net5, Veronica en SBS9 is nog geen betrouwbare, toegestane directe feed bevestigd.

## Techniek
De zenderlijst staat volledig in `src/data/channels.js`. De speler gebruikt de native HTML5-videospeler van webOS.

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
