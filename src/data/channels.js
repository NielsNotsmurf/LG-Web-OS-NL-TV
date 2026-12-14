/*
 * Zendercatalogus. Alleen officiële bestemmingspagina's zijn geconfigureerd.
 * Directe HLS-playback blijft uitgeschakeld totdat distributie-/embedrechten
 * en compatibiliteit met LG webOS voor de specifieke stream zijn bevestigd.
 */
window.TV_CHANNELS = [
  {
    id: "npo-1",
    name: "NPO 1",
    group: "Landelijk",
    description: "Publieke omroep · officiële gratis kijkdienst",
    access: "external",
    url: "https://npo.nl/start",
    provider: "NPO Start",
    availability: "Gratis aanbod; bekijk via de officiële NPO-dienst."
  },
  {
    id: "npo-2",
    name: "NPO 2",
    group: "Landelijk",
    description: "Publieke omroep · officiële gratis kijkdienst",
    access: "external",
    url: "https://npo.nl/start",
    provider: "NPO Start",
    availability: "Gratis aanbod; bekijk via de officiële NPO-dienst."
  },
  {
    id: "npo-3",
    name: "NPO 3",
    group: "Landelijk",
    description: "Publieke omroep · officiële gratis kijkdienst",
    access: "external",
    url: "https://npo.nl/start",
    provider: "NPO Start",
    availability: "Gratis aanbod; bekijk via de officiële NPO-dienst."
  },
  {
    id: "sbs6",
    name: "SBS6",
    group: "Landelijk",
    description: "Talpa-zender · gratis aanbod via KIJK",
    access: "external",
    url: "https://www.kijk.nl/",
    provider: "KIJK",
    availability: "Bekijk live- en on-demandmogelijkheden in de officiële KIJK-dienst."
  },
  {
    id: "net5",
    name: "Net5",
    group: "Landelijk",
    description: "Talpa-zender · gratis aanbod via KIJK",
    access: "external",
    url: "https://www.kijk.nl/",
    provider: "KIJK",
    availability: "Bekijk live- en on-demandmogelijkheden in de officiële KIJK-dienst."
  },
  {
    id: "veronica",
    name: "Veronica",
    group: "Landelijk",
    description: "Talpa-zender · gratis aanbod via KIJK",
    access: "external",
    url: "https://www.kijk.nl/",
    provider: "KIJK",
    availability: "Bekijk live- en on-demandmogelijkheden in de officiële KIJK-dienst."
  },
  {
    id: "sbs9",
    name: "SBS9",
    group: "Landelijk",
    description: "Talpa-zender · gratis aanbod via KIJK",
    access: "external",
    url: "https://www.kijk.nl/",
    provider: "KIJK",
    availability: "Bekijk live- en on-demandmogelijkheden in de officiële KIJK-dienst."
  },
  ...[
    ["omrop-fryslan", "Omrop Fryslân", "https://www.omropfryslan.nl/"],
    ["rtv-noord", "RTV Noord", "https://www.rtvnoord.nl/"],
    ["rtv-drenthe", "RTV Drenthe", "https://www.rtvdrenthe.nl/"],
    ["rtv-oost", "RTV Oost", "https://www.rtvoost.nl/"],
    ["omroep-gelderland", "Omroep Gelderland", "https://www.gld.nl/"],
    ["rtv-utrecht", "RTV Utrecht", "https://www.rtvutrecht.nl/"],
    ["omroep-flevoland", "Omroep Flevoland", "https://www.omroepflevoland.nl/"],
    ["nh-nieuws", "NH Nieuws", "https://www.nhnieuws.nl/"],
    ["rtv-rijnmond", "RTV Rijnmond", "https://www.rijnmond.nl/"],
    ["omroep-west", "Omroep West", "https://www.omroepwest.nl/"],
    ["omroep-zeeland", "Omroep Zeeland", "https://www.omroepzeeland.nl/"],
    ["omroep-brabant", "Omroep Brabant", "https://www.omroepbrabant.nl/"],
    ["l1", "L1", "https://www.l1.nl/"]
  ].map(([id, name, url]) => ({
    id, name, group: "Regionaal",
    description: "Regionale publieke omroep",
    access: "external", url, provider: name,
    availability: "Officiële omroeppagina; rechtstreekse streamintegratie nog niet geverifieerd."
  }))
];
