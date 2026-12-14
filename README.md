# Nederlandse TV voor LG webOS

Gratis, eenvoudige tv-app voor LG Smart TV's met webOS.

## Projectstatus

Eerste technische basis. De app bevat een afstandsbedieningsvriendelijke zenderlijst en een player-shell. Er zijn nog geen livestream-URL's opgenomen: voeg alleen officiële of aantoonbaar toegestane streams toe.

## Ontwikkeling

Deze app gebruikt vanilla HTML, CSS en JavaScript om compatibiliteit met webOS te behouden.

1. Installeer de officiële LG webOS TV CLI volgens de [LG webOS TV documentatie](https://webostv.developer.lge.com/develop/tools/cli-installation).
2. Package de projectmap met `ares-package .`.
3. Installeer het gegenereerde IPK op een test-tv met Developer Mode en `ares-install`.

Controleer voor publicatie de actuele LG Seller Lounge-eisen, SDK-versie, ondersteunde codecs en resoluties.

## Streambronnen

Zendermetadata staat in `src/data/channels.js`. De lijst is bewust leeg totdat officiële/toegestane streambronnen en afspeelvoorwaarden zijn gecontroleerd.

## Principes

- Gratis voor gebruikers; geen advertenties of abonnementen.
- Geen accounts of tracking.
- Geen DRM-, regiobeperkings- of toegangscontrole-omzeiling.
- Afspelen alleen via toegestane streambronnen of officiële diensten.
- UI volledig bedienbaar met de LG-afstandsbediening.
