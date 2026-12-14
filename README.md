# Nederlandse TV voor LG webOS

Gratis zenderhub voor LG Smart TV's met webOS.

## Status

MVP in ontwikkeling. Deze app is een gids naar gratis Nederlandse tv-diensten. Rechtstreeks afspelen wordt alleen ingeschakeld voor streambronnen waarvan de omroep toestemming heeft gegeven of waarvan distributie/embedding aantoonbaar is toegestaan.

## Ontwikkeling

Vanilla HTML, CSS en JavaScript. Geen backend of hosting nodig voor de app zelf.

1. Installeer de officiële LG webOS TV CLI: https://webostv.developer.lge.com/develop/tools/cli-installation
2. Package: `ares-package .`
3. Installeer op een test-tv met Developer Mode en `ares-install`.

Controleer voor publicatie de actuele Seller Lounge-eisen, SDK-versie, ondersteunde codecs en resoluties.

## Catalogus

`src/data/channels.js` bevat zenders en officiële bestemmingspagina's. De Free-TV/IPTV-lijst wordt uitsluitend als onderzoeksbron gebruikt; de stream-URL's zijn niet automatisch geautoriseerd voor integratie.

## Principes

- Gratis voor gebruikers; geen advertenties, abonnementen, accounts of tracking.
- Geen DRM-, regiobeperkings- of toegangscontrole-omzeiling.
- Geen streamproxy of eigen herdistributie.
- Bij ontbrekende toestemming: open de officiële dienst of omroeppagina.
- Volledig bedienbaar met de LG-afstandsbediening.

## Onderzoeksbronnen

- Free-TV/IPTV Nederland: https://github.com/Free-TV/IPTV/blob/master/lists/netherlands.md
- NPO online voorwaarden: https://npo.nl/overnpo/algemene-voorwaarden/algemene-voorwaarden-online
- LG webOS Developer: https://webostv.developer.lge.com/
